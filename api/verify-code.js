import { firebase } from "./_lib.js";
import { caller, hash, same, MAX_TRIES } from "./_code.js";

// Checks the typed code and marks the email as verified.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  try {
    const fb = firebase(), db = fb.firestore(), user = await caller(req, fb.auth());
    if (!user) return res.status(401).json({ error: "Please log in again." });
    if (user.emailVerified) return res.json({ verified: true });
    const code = String(req.body?.code || "");
    if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: "Enter the 6-digit code." });

    const ref = db.collection("codes").doc(user.uid);
    const error = await db.runTransaction(async t => {
      const c = (await t.get(ref)).data();
      if (!c?.hash) return "Ask for a new code first.";
      if (Date.now() > c.expires) return "This code has expired. Ask for a new one.";
      if (c.tries >= MAX_TRIES) return "Too many wrong tries. Ask for a new code.";
      if (!same(c.hash, hash(c.salt, user.uid, code))) {
        const tries = c.tries + 1, left = MAX_TRIES - tries;
        t.update(ref, { tries });
        return left ? `Wrong code. ${left} ${left === 1 ? "try" : "tries"} left.` : "Too many wrong tries. Ask for a new code.";
      }
      t.update(ref, { hash: "" }); // a code works once
      return "";
    });
    if (error) return res.status(400).json({ error });
    await fb.auth().updateUser(user.uid, { emailVerified: true });
    await ref.delete().catch(() => {});
    res.json({ verified: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Could not check the code. Please try again." });
  }
}
