import fs from "node:fs";import path from "node:path";import {claimViolations} from "../packages/contracts/src/claims.ts";
const root=process.cwd(),roots=["apps/web","apps/demo"].map(p=>path.join(root,p));const exts=/\.(ts|tsx|js|jsx|md|mdx|html)$/;const ignored=new Set(["node_modules",".next"]);
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(ignored.has(e.name)?[]:walk(path.join(dir,e.name))):[path.join(dir,e.name)])}
const hits=roots.flatMap(walk).filter(f=>exts.test(f)).flatMap(f=>claimViolations(fs.readFileSync(f,"utf8")).map(v=>path.relative(root,f)+": "+v));
if(claimViolations(["official","partner"].join(" ")).length!==1)throw new Error("claims tripwire failed");if(hits.length){console.error(hits.join("\n"));process.exit(1)}console.log("claims scan and tripwire passed");
