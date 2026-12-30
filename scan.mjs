// Report on a Robinhood Chain wallet, token or contract. At most 10 scans a minute.
//   node scan.mjs 0x...
import { get, stop } from './niora.mjs';

const address = process.argv[2];
if (!/^0x[0-9a-fA-F]{40}$/.test(address ?? '')) {
  stop(new Error('Usage: node scan.mjs 0x... (a Robinhood Chain address)'));
} else {
  try {
    const r = await get('/tracker/scan', { address });
    if (r.kind === 'token') {
      const score = r.risk.level === 'UNKNOWN' ? 'not enough data' : `${r.risk.score}/100 (${r.risk.level}), higher is riskier`;
      console.log(`${r.name} ($${r.symbol})\nRisk: ${score}`);
      console.log(`Holders: ${r.holders ?? 'unknown'} · Top 10 hold: ${r.top10Percent === null ? 'unknown' : r.top10Percent + '%'}, pools excluded\n`);
      for (const f of r.risk.flags) console.log(`[${f.level}] ${f.text}`);
    } else {
      // Wallet and contract reports have their own fields: print everything.
      console.log(JSON.stringify(r, null, 2));
    }
  } catch (err) {
    stop(err);
  }
}
