// Live lifecycle test on Studionet, ingredient pages from Open Food Facts:
//  check 0: Evian mineral water, gluten_free -> expect safe
//           (ingredients: water, trace minerals)
//  check 1: Nutella hazelnut spread, nut_free -> expect unsafe
//           (ingredients list hazelnuts 13%, allergens: milk, nuts, soybeans)
//           plus a second evidence page attached before resolving
//  check 2: created then cancelled by creator -> expect cancelled
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";

const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const EVIAN = "https://world.openfoodfacts.org/product/3068320109596/evian-mineral-water";
const NUTELLA = "https://world.openfoodfacts.org/product/8000500357729/nutella-ferrero";
const NUTELLA2 = "https://uk-gd.openfoodfacts.org/product/8000500278802/nutella-ferrero";
console.log("contract", addr);
console.log("total before", await client.readContract({ address: addr, functionName: "total_checks", args: [] }));

await write(addr, "create_check", ["Evian mineral water", EVIAN, "gluten_free"]);
await write(addr, "create_check", ["Nutella hazelnut spread", NUTELLA, "nut_free"]);
await write(addr, "create_check", ["Nutella hazelnut spread", NUTELLA, "vegan"]);

await write(addr, "add_evidence", [1, NUTELLA2]);

await write(addr, "resolve_check", [0]);
console.log("check0", await client.readContract({ address: addr, functionName: "get_check", args: [0] }));

await write(addr, "resolve_check", [1]);
console.log("check1", await client.readContract({ address: addr, functionName: "get_check", args: [1] }));

await write(addr, "cancel_check", [2]);
console.log("check2", await client.readContract({ address: addr, functionName: "get_check", args: [2] }));

console.log("total after", await client.readContract({ address: addr, functionName: "total_checks", args: [] }));
