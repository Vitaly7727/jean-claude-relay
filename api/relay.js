export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(200).send("Relay is running");
    return;
    }
  const secret = process.env.RELAY_SECRET || "";
  if (!secret || req.headers["x-relay-secret"] !== secret) {
    res.status(403).send("Forbidden");
    return;
    }
  const bodyStr = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": req.headers["x-api-key"] || "",
      "anthropic-version": req.headers["anthropic-version"] || "2023-06-01",
      },
    body: bodyStr,
    });
  const text = await resp.text();
  res.status(resp.status);
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.send(text);
  }
