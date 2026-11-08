import {execFileSync} from "node:child_process";import fs from "node:fs";
const patterns=[/AIza[0-9A-Za-z_-]{35}/,/sk_live_[0-9A-Za-z]{20,}/,/PROVIDER_[A-Z_]+=[^\s]+/,/GOOGLE_[A-Z_]+=[^\s]+/];
const files=execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(Boolean);const hits=[];
for(const f of files){const b=fs.readFileSync(f);if(b.includes(0))continue;const t=b.toString("utf8");if(patterns.some(p=>p.test(t)))hits.push(f)}
const tripwire=["PROVIDER","TOKEN=definitely-not-real"].join("_");if(!patterns.some(p=>p.test(tripwire)))throw new Error("secret tripwire did not fire");
if(hits.length){console.error("Potential secret patterns: "+hits.join(", "));process.exit(1)}console.log("secret scan and tripwire passed");
