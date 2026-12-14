// Live lifecycle test. Evidence = small public JSON documents with the
// rules and documented facts stated up front, hosted under this project
// slug, so validators do not hunt deep in long HTML pages.
//  case 0: food_stall -> eligible
//  case 1: food_stall -> eligible_with_conditions
//  case 2: workshop -> not_eligible
//  case 3: food_stall -> inconclusive
//  case 4: home_business -> cancelled
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/permit-desk/evidence";
const RULES = `${BASE}/permit-rules.json`;
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
console.log("total before", await readRetry("total_applications", []));
await write(addr, "create_application", ["Sate stall pitch 12", RULES, "food_stall"]);
await write(addr, "create_application", ["Noodle stall pitch 9", RULES, "food_stall"]);
await write(addr, "create_application", ["Motorcycle repair workshop", RULES, "workshop"]);
await write(addr, "create_application", ["Sate stall pitch 12", RULES, "food_stall"]);
await write(addr, "create_application", ["Home bakery", RULES, "home_business"]);
await write(addr, "add_evidence", [0, `${BASE}/dossier-complete.json`]);
await write(addr, "add_evidence", [1, `${BASE}/dossier-pending.json`]);
await write(addr, "add_evidence", [2, `${BASE}/dossier-prohibited.json`]);
for (const id of [0,1,2,3]) {
  await write(addr, "resolve_application", [id]);
  console.log("case" + id, await readRetry("get_application", [id]));
}
await write(addr, "cancel_application", [4]);
console.log("case4", await readRetry("get_application", [4]));
console.log("total after", await readRetry("total_applications", []));
