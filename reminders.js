import admin from "firebase-admin";
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (!process.env.CRON_SECRET || req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`)
    return res.status(401).end();

  if (!admin.apps.length) admin.initializeApp({
    credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))
  });

  const day = n => new Date(Date.now() + n * 86400000)
    .toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const snap = await admin.firestore().collection("deadlines")
    .where("date", ">=", day(1)).where("date", "<=", day(2)).get();
  if (snap.empty) return res.send("Nothing due");

  const text = snap.docs.map(d => `${d.data().title} - ${d.data().date}`).join("\n");
  const mail = nodemailer.createTransport({ service: "gmail",
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS } });
  const { users } = await admin.auth().listUsers();

  for (const u of users.filter(u => u.emailVerified))
    await mail.sendMail({ from: process.env.MAIL_USER, to: u.email, subject: "Deadline reminder", text });
  res.send("Sent");
}
