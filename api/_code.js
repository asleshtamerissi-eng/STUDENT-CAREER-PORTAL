import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export const LIFE = 10 * 60000, WAIT = 60000, HOUR = 3600000, MAX_SENDS = 5, MAX_TRIES = 5;
export const newSalt = () => randomBytes(16).toString("hex");
export const hash = (salt, uid, code) => createHash("sha256").update(`${salt}:${uid}:${code}`).digest("hex");
export const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

// The student who is logged in, from the Firebase token sent by the page
export async function caller(req, auth) {
  try { return await auth.getUser((await auth.verifyIdToken(String(req.headers.authorization || "").replace(/^Bearer /, ""))).uid); } catch { return null; }
}
