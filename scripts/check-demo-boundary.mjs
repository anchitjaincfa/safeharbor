import fs from "node:fs";import path from "node:path";
const root=process.cwd();const roots=["apps/demo","packages/ui","packages/contracts"].map(p=>path.join(root,p)).filter(fs.existsSync);
const allowed=new Set(["@safeharbor/ui","@safeharbor/contracts","next","react","react-dom"]);
const specs=text=>[...text.matchAll(/(?:from\s+|import\s*\(|require\s*\(|import\s+)(["'])([^"']+)\1/g)].map(m=>m[2]);
function violations(text,label){const out=[];for(const s of specs(text)){const base=s.startsWith("@")?s.split("/").slice(0,2).join("/"):s.split("/")[0];if(!s.startsWith(".")&&!allowed.has(base)&&!s.startsWith("node:"))out.push(label+": disallowed import "+s)}if(/(["'])(?:https?:)?\/\/[^\s"']+\1/.test(text))out.push(label+": outbound URL");return out}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const runtime=/\.(ts|tsx|js|jsx|mjs|cjs|mts|cts)$/;const found=roots.flatMap(dir=>walk(dir)).filter(f=>runtime.test(f)&&!f.includes(path.sep+"tests"+path.sep)).flatMap(f=>violations(fs.readFileSync(f,"utf8"),path.relative(root,f)));
const tripwires=['import sdk from "@provider/a"','import "@provider/b"','require("@provider/c")','import("@provider/d")','fetch("//evil.example")','fetch("https://evil.example")'];
for(const [i,t] of tripwires.entries()){if(violations(t,"tripwire-"+i).length!==1)throw new Error("demo boundary tripwire "+i+" did not fire")}
if(found.length){console.error(found.join("\n"));process.exit(1)}console.log("demo/shared boundary and tripwires passed");
