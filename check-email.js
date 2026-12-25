import { resolveMx } from "node:dns/promises";

export default async function handler(req, res) {
  const domain = String(req.query.email || "").split("@")[1];
  try {
    const records = await resolveMx(domain);
    res.json({ valid: records.some(r => r.exchange) });
  } catch {
    res.json({ valid: false });
  }
}
