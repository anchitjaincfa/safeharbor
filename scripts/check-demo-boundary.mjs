import fs from "node:fs";
import path from "node:path";
import * as tsModule from "typescript";
const ts = tsModule.default ?? tsModule;

const root = process.cwd();
const demoRoot = path.join(root, "apps/demo");
if (!fs.existsSync(demoRoot)) throw new Error("apps/demo is required for boundary validation");
const sourceRoots = [demoRoot, path.join(root, "packages/ui"), path.join(root, "packages/contracts")].filter(fs.existsSync);
const allowed = new Set(["@safeharbor/ui", "@safeharbor/contracts", "next", "react", "react-dom"]);
const runtime = /\.(ts|tsx|js|jsx|mjs|cjs|mts|cts)$/;
const ignoredDirectories = new Set(["node_modules", ".next", "coverage"]);

function basePackage(specifier) { return specifier.startsWith("@") ? specifier.split("/").slice(0, 2).join("/") : specifier.split("/")[0]; }
function moduleText(node) {
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isTemplateExpression(node)) return node.head.text + "${...}";
  return undefined;
}
function violations(text, label) {
  const out = [];
  const file = ts.createSourceFile(label, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function inspect(node) {
    let specifier;
    if (ts.isImportDeclaration(node)) specifier = moduleText(node.moduleSpecifier);
    if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(node.expression) && node.expression.text === "require"))) specifier = node.arguments[0] ? moduleText(node.arguments[0]) : undefined;
    if (specifier && !specifier.startsWith(".") && !allowed.has(basePackage(specifier))) out.push(label + ": disallowed import " + specifier);
    let literal;
    if (ts.isStringLiteralLike(node) || ts.isNoSubstitutionTemplateLiteral(node)) literal = node.text;
    if (ts.isTemplateExpression(node)) literal = node.head.text;
    if (literal && /^(?:https?:|wss?:)?\/\//.test(literal)) out.push(label + ": outbound URL");
    ts.forEachChild(node, inspect);
  }
  inspect(file);
  return [...new Set(out)];
}
function walk(dir, isRoot = true) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.isDirectory()) {
      if (ignoredDirectories.has(entry.name) || (isRoot && entry.name === "tests")) return [];
      return walk(path.join(dir, entry.name), false);
    }
    return [path.join(dir, entry.name)];
  });
}
const scanned = sourceRoots.flatMap(dir => walk(dir)).filter(file => runtime.test(file));
if (scanned.length === 0) throw new Error("demo boundary scan resolved zero runtime files");
const found = scanned.flatMap(file => violations(fs.readFileSync(file, "utf8"), path.relative(root, file)));
const tick = String.fromCharCode(96);
const tripwires = ['import sdk from "@provider/a"','import "@provider/b"','require("@provider/c")','import("@provider/d")',"fetch(\"//evil.example\")","fetch(\"https://evil.example\")","fetch(" + tick + "https://evil.example/${id}" + tick + ")","import(" + tick + "@provider/${name}" + tick + ")",'import net from "node:https"',"fetch(\"wss://evil.example\")"];
for (const [index, sample] of tripwires.entries()) if (violations(sample, "tripwire-" + index).length !== 1) throw new Error("demo boundary tripwire " + index + " did not fire");
if (found.length) { console.error(found.join("\n")); process.exit(1); }
console.log("demo/shared boundary scanned " + scanned.length + " files; " + tripwires.length + " tripwires passed");
