// Vercel function. An operator-supplied HTTPS webhook delivers authorized intake.
// Values stay out of analytics. Do not log request bodies or destination secrets.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  const dest = process.env.INQUIRY_WEBHOOK_URL;
  if (!dest || !dest.startsWith("https://"))
    return res.status(503).json({ message: "Intake is offline" });
  const input = req.body;
  if (!input || typeof input !== "object") return res.status(400).end();
  const clean = (k, n) =>
    typeof input[k] === "string" ? input[k].trim().slice(0, n) : "";
  const kind = clean("kind", 12),
    email = clean("email", 200),
    organization = clean("organization", 140),
    role = clean("role", 100);
  if (
    !["pilot", "contact", "demo"].includes(kind) ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !organization ||
    !role ||
    input.followUp !== true
  )
    return res.status(422).end();
  const records = [
    "Design exports",
    "Survey exports",
    "Field notes",
    "Test-hole photos",
    "Drawings",
  ];
  const recordTypes = records.filter(
    (s) => Array.isArray(input.recordTypes) && input.recordTypes.includes(s),
  );
  try {
    const rsp = await fetch(dest, {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        kind,
        email,
        organization,
        role,
        recordTypes,
        product: clean("product", 80),
        context: clean("context", 1200),
        followUp: true,
      }),
    });
    return res.status(rsp.ok ? 200 : 502).json({ delivered: rsp.ok });
  } catch {
    return res.status(502).json({ delivered: false });
  }
}
