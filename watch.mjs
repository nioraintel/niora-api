// Prints each new early story once, as NIORA finds it. Stop with Ctrl+C.
//   node watch.mjs       every score
//   node watch.mjs 80    only stories scoring 80 or higher
import { get } from './niora.mjs';

const min = Number(process.argv[2] ?? 0);
const EVERY_MS = Number(process.env.EVERY_MS ?? 60_000); // answers are cached for 30 seconds, so faster brings nothing new
const seen = new Set();
let first = true;

async function round() {
  const { items } = await get('/hub/early', { limit: 100 });
  for (const i of items) {
    if (seen.has(i.id) || i.score < min) continue; // a story below the minimum may still climb past it later
    seen.add(i.id);
    if (!first) console.log(`${new Date().toISOString()}  ${i.score}  ${i.title}\n  ${i.page}`);
  }
  if (first) console.log(`Watching. Already out: ${seen.size}. New ones appear below.`);
  first = false;
}

for (;;) {
  await round().catch((err) => console.error(`${err.message}. Trying again.`));
  await new Promise((r) => setTimeout(r, EVERY_MS));
}
