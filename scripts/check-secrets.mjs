import {execFileSync} from "node:child_process";import fs from "node:fs";
const checks=[
["google_api",/AIza[0-9A-Za-z_-]{35}/],["google_oauth",/GOCSPX-[0-9A-Za-z_-]{20,}/],["pem",/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
["aws_access",/AKIA[0-9A-Z]{16}/],["github",/gh[pousr]_[0-9A-Za-z]{30,}/],["stripe",/sk_(?:live|test)_[0-9A-Za-z]{20,}/],
["anthropic",/sk-ant-[0-9A-Za-z_-]{20,}/],["generic_sk",/sk-(?:proj-)?[0-9A-Za-z_-]{20,}/],["slack",/xox[baprs]-[0-9A-Za-z-]{20,}/],
["provider_env",/PROVIDER_[A-Z_]+=[^\s]+/],["google_env",/GOOGLE_[A-Z_]+=[^\s]+/],
["credential_url",/(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?):\/\/[^:\s/]+:[^@\s/]+@/]
];
const files=execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(Boolean),hits=[];
for(const f of files){const b=fs.readFileSync(f);if(b.includes(0))continue;const t=b.toString("utf8");for(const [name,re] of checks)if(re.test(t))hits.push(f+" ("+name+")")}
const samples={
google_api:["AIza","A".repeat(35)].join(""),google_oauth:["GOCSPX","A".repeat(24)].join("-"),pem:["-----BEGIN","PRIVATE KEY-----"].join(" "),
aws_access:["AKIA","A".repeat(16)].join(""),github:["ghp","A".repeat(36)].join("_"),stripe:["sk","test","A".repeat(24)].join("_"),
anthropic:["sk","ant","A".repeat(24)].join("-"),generic_sk:["sk","proj","A".repeat(24)].join("-"),slack:["xoxb","1".repeat(24)].join("-"),
provider_env:["PROVIDER","TOKEN=not-real"].join("_"),google_env:["GOOGLE","SECRET=not-real"].join("_"),
credential_url:["postgresql",":","//","user",":","pass","@","db.example/app"].join("")
};
for(const [name,re] of checks){if(!re.test(samples[name]))throw new Error("secret tripwire did not fire: "+name)}
if(hits.length){console.error("Potential secrets: "+hits.join(", "));process.exit(1)}console.log("secret scan and "+checks.length+" tripwires passed");
