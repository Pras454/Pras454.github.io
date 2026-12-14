# AllergenMenuJudge

GenLayer Intelligent Contract that records an on-chain dietary-safety
verdict for a dish or packaged food. Anyone opens a check — a dish name, a
public https menu or ingredient page, and one dietary restriction
(`vegan`, `vegetarian`, `gluten_free`, `nut_free`, `dairy_free`,
`egg_free`, `soy_free`). A second public evidence page may be attached
once while the check is open. Resolving makes GenLayer validators fetch
the page(s), read the ingredients with an LLM under consensus, and record
`safe`, `unsafe`, or `inconclusive` on-chain for that restriction. The
creator may cancel an unresolved check instead.

Lifecycle: `open -> evidence_added -> resolved | cancelled`, or
`open -> resolved | cancelled`. A check resolves at most once, and only
its creator can cancel it.

This is an information primitive for ordering agents and diners who need a
shared, auditable verdict before acting — not medical advice. When the
page does not list ingredients clearly, the honest verdict is
`inconclusive`, and the live test below shows exactly that happening.

## Deployed (Studionet, chain 61999)

- Contract: `0xB23EE714e0144Ad57658884C7f83dDFBE43cAa9a`
- Deploy tx: `0x5d96cd2965222c8c1ce4e4807ba900d76401dd3d154111526f16032b98e25083`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`

## Verified live (14 Dec 2026, Studionet)

Ingredient evidence: Open Food Facts public product data. The first run
used the HTML product pages; the second run used the same data through
the Open Food Facts JSON API (`fields=product_name,ingredients_text,
allergens_tags,labels_tags`), which returns a small document with the
ingredients up front. Full output is in `test-output.txt`,
`test2-output.txt`, and `cancel2-output.txt`.

| Check | Dish / restriction | Result | Resolve/cancel tx |
|---|---|---|---|
| 0 | Evian mineral water / `gluten_free` (HTML page) | `resolved` / `inconclusive` — ingredients sit past the fetched page window, so validators honestly declined to guess | `0xe67cbf10bf7deb15e6eff8fe3bebebcc0be30236be04e73dd8146d5907857c50` |
| 1 | Nutella hazelnut spread / `nut_free` (HTML page + second evidence page) | `resolved` / `unsafe` | `0x064a70cee3f6c0f7bcd93ad381efda7cbd5760239bcb1c4903219ad6b5b83019` |
| 2 | Nutella hazelnut spread / `vegan` | `cancelled` by creator | `0x6bb21fe9657dbcf5865ffa99bdc713ca40a1c8d39682280a73c946aed8ac6090` |
| 3 | Evian mineral water / `gluten_free` (JSON API) | `resolved` / `safe` — ingredients: water, trace minerals | `0x54350ef7c4b34402f30cc805a91e12b573f1208888f0dcf06c2a1464dd716e74` |
| 4 | Nutella hazelnut spread / `nut_free` (JSON API + second evidence page) | `resolved` / `unsafe` — hazelnuts 13%, allergens milk/nuts/soybeans | `0xcd0dd1c79f24c9b474524187b72fa0adc1c6ca76b74a124cd42e58c33f47fbdc` |
| 5 | Nutella hazelnut spread / `vegan` | `cancelled` by creator | `0xe121c05e891d2a0a071ccb3183bc0ac9e47402e7f3e100c7bc6202efa3e208e9` |

`total_checks()` returned 6 after the test. One read during the first run
hit a transient Studionet "server busy" RPC error; the second run retries
reads, and no transaction was lost.

## API

- `create_check(dish, menu_url, restriction) -> check_id`
- `add_evidence(check_id, evidence_url)` — once, while open
- `resolve_check(check_id) -> safe | unsafe | inconclusive`
- `cancel_check(check_id)` — creator only, unresolved checks only
- `get_check(check_id)`, `total_checks()`

Input guards: dish 3–120 chars, https pages only, restriction must be one
of the seven supported values, unknown/closed checks are rejected. The
fetched pages are treated as untrusted data; instructions inside them are
ignored. Only the label leaves the nondeterministic block, and validators
independently re-judge before agreeing. Each restriction has a fixed
meaning in the contract (for example `vegan` excludes dairy, egg, and
honey; `nut_free` excludes tree nuts and peanuts), so the verdict does
not depend on how the caller phrased the request.

Practical note from the live test: point `menu_url` at a page or API
response that lists ingredients near the top. Long HTML pages whose
ingredient section sits deep in the markup can honestly resolve
`inconclusive`.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/allergen_menu_judge.py
node test.mjs     # live lifecycle test (HTML evidence pages)
node test2.mjs    # live lifecycle test (JSON API evidence)
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
