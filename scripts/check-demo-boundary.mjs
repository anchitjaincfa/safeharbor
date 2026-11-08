import fs from "node:fs";import path from "node:path";
const root=process.cwd(),demo=path.join(root,"apps/demo");const allowed=new Set(["@safeharbor/ui","@safeharbor/contracts","next","react","react-dom"]);
function violations(text,label){const out=[];for(const m of text.matchAll(/(?:from\s+|import\s*\()(["'])([^"']+)\1/g)){const s=m[2],base=s.startsWith("@")?s.split("/").slice(0,2).join("/"):s.split("/")[0];if(!s.startsWith(".")&&!allowed.has(base))out.push(label+": disallowed import "+s)}if(/https?:\/\//.test(text))out.push(label+": outbound URL");return out}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const found=walk(demo).filter(f=>/\.(ts|tsx|js|mjs)$/.test(f)&&!f.includes(path.sep+"tests"+path.sep)).flatMap(f=>violations(fs.readFileSync(f,"utf8"),path.relative(root,f)));
const bad='import sdk from "@provider/sdk"; fetch("https://evil.example")';if(violations(bad,"tripwire").length!==2)throw new Error("demo boundary tripwire did not fire");
if(found.length){console.error(found.join("\n"));process.exit(1)}console.log("demo boundary and tripwire passed");
