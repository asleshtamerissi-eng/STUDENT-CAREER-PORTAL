import { firebase, verifiedStudents, matches, compose, send } from "./_lib.js";

export const config = { maxDuration: 60 };

// The admin calls this after posting a deadline. Emails every matching student once.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  let ref, claimed = false;
  try {
    const fb = firebase(), db = fb.firestore();
    const token = String(req.headers.authorization || "").replace(/^Bearer /, "");
    let user;
    try { user = await fb.auth().verifyIdToken(token); } catch { return res.status(401).json({ error: "please log in again" }); }
    if (!(await db.collection("admins").doc(user.uid).get()).exists) return res.status(403).json({ error: "only the admin can do this" });
    const id = req.body?.id;
    if (typeof id !== "string" || !id || id.includes("/")) return res.status(400).json({ error: "deadline not found" });
    ref = db.collection("deadlines").doc(id);

    // Mark it first, so a double click cannot email everyone twice
    const d = await db.runTransaction(async t => {
      const x = (await t.get(ref)).data();
      if (!x) throw Object.assign(new Error("deadline not found"), { status: 404 });
      if (x.notifiedAt) throw Object.assign(new Error("students were already emailed about this"), { status: 409 });
      t.update(ref, { notifiedAt: new Date().toISOString() });
      return x;
    });
    claimed = true;
    const emails = (await verifiedStudents()).filter(s => matches(s, d)).map(s => s.email);
    const sent = emails.length ? await send(emails, compose(`New deadline: ${d.title}`, [d])) : 0;
    if (sent) await ref.update({ notifiedCount: sent });
    else await ref.update({ notifiedAt: fb.firestore.FieldValue.delete() });
    res.json({ sent });
  } catch (e) {
    if (claimed) await ref.update({ notifiedAt: firebase().firestore.FieldValue.delete() }).catch(() => {});
    console.error(e);
    res.status(e.status || 500).json({ error: e.status ? e.message : "the mail server refused the message" });
  }
}
