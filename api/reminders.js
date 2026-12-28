import { firebase, verifiedStudents, matches, compose, send } from "./_lib.js";

export const config = { maxDuration: 60 };

// Runs every morning (see vercel.json). Each deadline gets one reminder, about 3 days before it closes.
export default async function handler(req, res) {
  if (!process.env.CRON_SECRET || req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).end();
  const day = n => new Date(Date.now() + n * 86400000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const snap = await firebase().firestore().collection("deadlines").where("date", ">=", day(1)).where("date", "<=", day(3)).get();
  const due = snap.docs.map(x => ({ ref: x.ref, ...x.data() })).filter(d => !d.remindedAt).sort((a, b) => a.date < b.date ? -1 : 1);
  if (!due.length) return res.send("Nothing due");

  // Students with the same set of deadlines share one message
  const groups = new Map();
  for (const s of await verifiedStudents()) {
    const mine = due.filter(d => matches(s, d));
    if (!mine.length) continue;
    const key = mine.map(d => due.indexOf(d)).join();
    if (!groups.has(key)) groups.set(key, { mine, emails: [] });
    groups.get(key).emails.push(s.email);
  }
  let sent = 0;
  const done = new Set();
  for (const g of groups.values()) {
    const n = await send(g.emails, compose(g.mine.length > 1 ? `${g.mine.length} deadlines closing soon` : `Closing soon: ${g.mine[0].title}`, g.mine)).catch(() => 0);
    if (n) g.mine.forEach(d => done.add(d));
    sent += n;
  }
  for (const d of done) await d.ref.update({ remindedAt: new Date().toISOString() });
  res.send("Sent to " + sent);
}
