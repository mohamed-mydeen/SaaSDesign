export async function onRequestPost({ request, env }) {
  const error = (status) => Response.json({ saved: false }, { status });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return error(415);
  if (Number(request.headers.get("content-length")) > 2048) return error(413);
  const data = await request.json().catch(() => null);
  if (typeof data?.contact !== "string") return error(400);
  const contact = data.contact.trim();
  const full = "name" in data || "restaurant" in data;
  if (
    full &&
    ![data.name, data.restaurant].every(
      (s) => typeof s === "string" && s.trim() && s.length <= 100,
    )
  )
    return error(400);
  if (
    contact.length > 120 ||
    (!/^\+?(?: *[0-9]){8,15}$/.test(contact) &&
      (full || !/^\S+@[^\s@]+\.[^\s@]+$/.test(contact)))
  )
    return error(400);
  if (!env.DB) return error(503);
  const result = await env.DB.prepare(
    "INSERT INTO demos (name,restaurant,contact) VALUES (?,?,?)",
  )
    .bind(data.name?.trim() ?? null, data.restaurant?.trim() ?? null, contact)
    .run();
  return result.success ? Response.json({ saved: true }) : error(503);
}
