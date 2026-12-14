// Live lifecycle test. Evidence = small public JSON documents with the
// rules and documented facts stated up front, hosted under this project
// slug, so validators do not hunt deep in long HTML pages.
//  case 0: marking_error -> grade_raised
//  case 1: marking_error -> grade_upheld
//  case 2: rubric_misapplied -> regrade_required
//  case 3: missing_feedback -> inconclusive
//  case 4: late_penalty -> cancelled
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/grade-appeal-desk/evidence";
const RULES = `${BASE}/rubric.json`;
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
console.log("total before", await readRetry("total_appeals", []));
await write(addr, "create_appeal", ["Data Structures final project", RULES, "marking_error"]);
await write(addr, "create_appeal", ["Data Structures final project", RULES, "marking_error"]);
await write(addr, "create_appeal", ["Data Structures final project", RULES, "rubric_misapplied"]);
await write(addr, "create_appeal", ["Data Structures final project", RULES, "missing_feedback"]);
await write(addr, "create_appeal", ["Data Structures final project", RULES, "late_penalty"]);
await write(addr, "add_evidence", [0, `${BASE}/marking-arithmetic.json`]);
await write(addr, "add_evidence", [1, `${BASE}/marking-correct.json`]);
await write(addr, "add_evidence", [2, `${BASE}/marking-rubric.json`]);
for (const id of [0,1,2,3]) {
  await write(addr, "resolve_appeal", [id]);
  console.log("case" + id, await readRetry("get_appeal", [id]));
}
await write(addr, "cancel_appeal", [4]);
console.log("case4", await readRetry("get_appeal", [4]));
console.log("total after", await readRetry("total_appeals", []));
