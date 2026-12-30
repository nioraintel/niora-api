"""Stories the mainstream press has not covered yet. Python 3.9 or newer, nothing to install.

    python early.py            all kinds
    python early.py listing    one kind: chain, listing, governance, funding, protocol
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

API = os.environ.get("NIORA_API", "https://www.nioraintel.com/api/v1")

params = {"limit": 10}
if len(sys.argv) > 1:
    params["kind"] = sys.argv[1]
request = urllib.request.Request(
    f"{API}/hub/early?{urllib.parse.urlencode(params)}", headers={"User-Agent": "niora-api-example"}
)
sys.stdout.reconfigure(encoding="utf-8")  # titles can be in any language

try:
    with urllib.request.urlopen(request, timeout=30) as response:
        items = json.load(response)["items"]
except urllib.error.HTTPError as err:
    try:
        sys.exit(json.load(err)["error"])
    except (ValueError, KeyError):
        sys.exit(f"HTTP {err.code}")
except urllib.error.URLError as err:
    sys.exit(f"No answer: {err.reason}")

if not items:
    print("Nothing early right now.")
for i in items:
    print(f"{i['score']:>2}  {i['title']}\n    {i['source']}\n    {i['page']}\n")
