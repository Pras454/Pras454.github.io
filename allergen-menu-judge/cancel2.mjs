import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = readFileSync("contract-address.txt","utf8").trim();
console.log("check2 before", await client.readContract({address:addr,functionName:"get_check",args:[2]}));
await write(addr,"cancel_check",[2]);
console.log("check2 after", await client.readContract({address:addr,functionName:"get_check",args:[2]}));
console.log("total", await client.readContract({address:addr,functionName:"total_checks",args:[]}));
