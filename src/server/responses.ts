type JsonBody = Record<string, unknown> | unknown[] | string | number | boolean | null;

export function json(body: JsonBody, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);

  if (!headers.has("cache-control")) {
    headers.set("cache-control", "no-store");
  }

  return Response.json(body, {
    ...init,
    headers,
  });
}

export function notFound(message = "Not found"): Response {
  return json({ error: "not_found", message }, { status: 404 });
}

export function methodNotAllowed(): Response {
  return json({ error: "method_not_allowed" }, { status: 405 });
}
