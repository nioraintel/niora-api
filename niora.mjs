// A small client for the NIORA API. Node 18 or newer, nothing to install.
const API = process.env.NIORA_API ?? 'https://www.nioraintel.com/api/v1';

/** GET one endpoint. Throws the API's own message when it answers with an error. */
export async function get(path, params = {}) {
  const url = new URL(API + path);
  for (const [k, v] of Object.entries(params)) if (v !== undefined) url.searchParams.set(k, v);
  const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? `HTTP ${res.status}`);
  return body;
}

/** Print the reason and leave, instead of a stack trace. */
export function stop(err) {
  console.error(err.message);
  process.exitCode = 1;
}
