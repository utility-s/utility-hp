const GAS_URL = "https://script.google.com/macros/s/AKfycbyhxLpJkUNmPwhYw7ZHn5a84xeuqBxxIOCfXBauVOtG1cOjrj2NrYNfwNJ5B81O72_9ag/exec";
export async function onRequestPost({ request }) {
  const data = await request.json().catch(() => null);
  if (!data || !data.name || !data.email || !data.message) {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (data.website) return Response.json({ ok: true }); // honeypot
  const res = await fetch(GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
