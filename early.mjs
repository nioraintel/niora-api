// Stories the mainstream press has not covered yet, highest score first.
//   node early.mjs            all kinds
//   node early.mjs listing    one kind: chain, listing, governance, funding, protocol
import { get, stop } from './niora.mjs';

try {
  const { items, updatedAt } = await get('/hub/early', { kind: process.argv[2], limit: 10 });
  console.log(`Latest round: ${new Date(updatedAt).toISOString()}\n`);
  if (!items.length) console.log('Nothing early right now.');
  for (const i of items) console.log(`${String(i.score).padStart(2)}  ${i.title}\n    ${i.source} · ${i.flags.join(', ')}\n    ${i.page}\n`);
} catch (err) {
  stop(err);
}
