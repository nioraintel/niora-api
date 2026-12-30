# NIORA API

Examples and schema for the public [NIORA](https://www.nioraintel.com) API: early crypto stories from chain registries, exchanges and governance forums, and reports on Robinhood Chain wallets and tokens.

Read-only. No key. No sign-up.

## Try it

```bash
curl "https://www.nioraintel.com/api/v1/hub/early?limit=5"
```

Or run an example. They need Node 18 or newer, or Python 3.9 or newer, and nothing to install.

| Example | What it does |
|---|---|
| `node early.mjs` | Lists stories the mainstream press has not covered yet |
| `node watch.mjs 80` | Prints each new early story scoring 80 or higher, as it is found |
| `node scan.mjs 0x...` | Risk score and flags for a Robinhood Chain token, or a full wallet or contract report |
| `python early.py` | The first example, in Python |

## Endpoints

Base address: `https://www.nioraintel.com/api/v1`

| Endpoint | Covers | Returns |
|---|---|---|
| `/hub/early` | All of crypto | Stories under 24 hours old that the mainstream press has not covered, highest score first |
| `/hub/feed` | All of crypto | Everything on the Hub, newest first, news included |
| `/hub/story?id=` | All of crypto | One story with its score, point by point |
| `/tracker/scan?address=` | **Robinhood Chain only** | A wallet, token or contract report |
| `/status` | NIORA itself | Whether it is running, and how many sources are up |

Every field is described in [`openapi.json`](openapi.json). [`llms.txt`](llms.txt) is a shorter guide for agents. The live copies are at [nioraintel.com/openapi.json](https://www.nioraintel.com/openapi.json) and [nioraintel.com/llms.txt](https://www.nioraintel.com/llms.txt).

## Two scores, two meanings

- **Story score, 1 to 99:** how early and how well confirmed a story is. Higher is stronger. [How it is counted](https://www.nioraintel.com/docs/scoring)
- **Token risk score, 0 to 100:** red flags in how a token launched and who holds it. **Higher is riskier.** [How it is counted](https://www.nioraintel.com/docs/bundle-analyzer)

## Limits

- Address scans: 10 a minute for each IP. A `429` answer means wait a minute.
- Hub answers are cached for 30 seconds, and a new round finishes every 5 minutes or so.
- Errors come back as `{ "error": "what went wrong" }`.
- Scores and reports are rule-based readings of public data. They can be wrong or incomplete, and they are not financial advice.

## Licence

The examples are [MIT](LICENSE). NIORA itself is not open source.
