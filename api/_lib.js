import admin from "firebase-admin";
import nodemailer from "nodemailer";
import "../dist/branches.js";

const B = globalThis.SCP_BRANCHES;
const TOPICS = { sch: "Scholarship", crs: "Course", apt: "Aptitude or entrance exam", gov: "Government job or exam", int: "Internship or job" };

export function firebase() {
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  return admin;
}

// A student gets a deadline when the topic is one of their interests and the branch is theirs (or it is for all branches).
export const matches = (student, d) =>
  (!student.i?.length || student.i.includes(d.category)) && B.fits(d.branch, B.of(student.y));

// Students with a verified email address
export async function verifiedStudents() {
  const auth = firebase().auth(), ok = new Map();
  let page;
  do { const r = await auth.listUsers(1000, page); r.users.forEach(u => { if (u.emailVerified && !u.disabled && u.email) ok.set(u.uid, u.email); }); page = r.pageToken; } while (page);
  const snap = await firebase().firestore().collection("students").get();
  return snap.docs.filter(x => ok.has(x.id)).map(x => ({ ...x.data(), email: ok.get(x.id) }));
}

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nice = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const safe = u => /^https?:\/\//i.test(u || "") ? u : "";
const site = () => process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "";

export function compose(subject, list) {
  const text = list.map(d => `${d.title}\n${TOPICS[d.category] || "Notice"}${d.branch ? " - " + B.label(d.branch) : ""}\nLast date: ${nice(d.date)}\n${safe(d.link)}`).join("\n\n")
    + `\n\nCheck the details on the official website before you apply.\nStudent Career Portal ${site()}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#12303F"><h2 style="background:#0F766E;color:#fff;padding:18px 20px;margin:0;border-radius:10px 10px 0 0">Student Career Portal</h2><div style="border:1px solid #D5E1E6;border-top:0;padding:20px;border-radius:0 0 10px 10px">${list.map(d => `<div style="padding:14px 0;border-bottom:1px solid #D5E1E6"><b style="font-size:17px">${esc(d.title)}</b><br><span style="color:#4F6775">${esc(TOPICS[d.category] || "Notice")}${d.branch ? " &middot; " + esc(B.label(d.branch)) : ""}</span><br><b style="color:#B91C1C">Last date: ${esc(nice(d.date))}</b>${safe(d.link) ? `<br><a href="${esc(d.link)}" style="display:inline-block;margin-top:10px;background:#0F766E;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Open the page</a>` : ""}</div>`).join("")}<p style="color:#4F6775;font-size:13px">Check the details on the official website before you apply. You get this because you registered on Student Career Portal${site() ? ` (<a href="${site()}">${esc(site().slice(8))}</a>)` : ""}.</p></div></div>`;
  return { subject: subject.replace(/[\r\n]+/g, " ").slice(0, 150), text, html };
}

let mailer;
const post = () => mailer ||= nodemailer.createTransport({ service: "gmail", auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS } });
const sender = () => `"Student Career Portal" <${process.env.MAIL_USER}>`;

// One message to one person
export const sendTo = (to, message) => post().sendMail({ from: sender(), to, ...message });

// Sends in groups of 40, with addresses hidden from each other. Returns how many addresses were accepted.
export async function send(emails, message) {
  const from = sender();
  let sent = 0, error;
  for (let i = 0; i < emails.length; i += 40) {
    const bcc = emails.slice(i, i + 40);
    try { await post().sendMail({ from, to: from, bcc, ...message }); sent += bcc.length; } catch (e) { error = e; console.error("Mail failed:", e.message); }
  }
  if (!sent && error) throw error;
  return sent;
}
