import { randomInt } from "node:crypto";
import { firebase, sendTo } from "./_lib.js";
import { caller, hash, newSalt, LIFE, WAIT, HOUR, MAX_SENDS } from "./_code.js";

export const config = { maxDuration: 30 };

// Emails a 6-digit code to the logged-in student's own address. Only a hash of the code is stored.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  try {
    const fb = firebase(), db = fb.firestore(), user = await caller(req, fb.auth());
    if (!user) return res.status(401).json({ error: "Please log in again." });
    if (user.emailVerified) return res.json({ verified: true });

    const ref = db.collection("codes").doc(user.uid), now = Date.now(), code = String(randomInt(0, 1000000)).padStart(6, "0"), salt = newSalt();
    const wait = await db.runTransaction(async t => {
      const old = (await t.get(ref)).data() || {};
      if (old.sentAt && now - old.sentAt < WAIT) return Math.ceil((WAIT - (now - old.sentAt)) / 1000);
      const fresh = !old.windowStart || now - old.windowStart > HOUR, sends = fresh ? 0 : old.sends || 0;
      if (sends >= MAX_SENDS) return Math.ceil((HOUR - (now - old.windowStart)) / 1000);
      t.set(ref, { hash: hash(salt, user.uid, code), salt, expires: now + LIFE, tries: 0, sentAt: now, windowStart: fresh ? now : old.windowStart, sends: sends + 1 });
      return 0;
    });
    if (wait) return res.status(429).json({ error: wait > 60 ? `Too many codes requested. Try again in ${Math.ceil(wait / 60)} minutes.` : `Please wait ${wait} seconds before asking for a new code.`, wait });

    try {
      await sendTo(user.email, {
        subject: `${code} is your Student Career Portal code`,
        text: `Your verification code is ${code}\n\nType it on the Student Career Portal website. It works for 10 minutes.\nIf you did not register, ignore this email. Never share this code.`,
        html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#12303F"><h2 style="background:#0F766E;color:#fff;padding:18px 20px;margin:0;border-radius:10px 10px 0 0">Student Career Portal</h2><div style="border:1px solid #D5E1E6;border-top:0;padding:24px;border-radius:0 0 10px 10px"><p style="margin-top:0">Type this code on the website to verify your email:</p><p style="font-size:34px;font-weight:bold;letter-spacing:8px;margin:18px 0">${code}</p><p>It works for 10 minutes.</p><p style="color:#4F6775;font-size:13px">If you did not register, ignore this email. Never share this code.</p></div></div>`
      });
    } catch (e) {
      await ref.update({ sentAt: 0 }).catch(() => {}); // let the student try again at once
      throw e;
    }
    res.json({ sent: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "The code could not be sent. Please try again in a minute." });
  }
}
