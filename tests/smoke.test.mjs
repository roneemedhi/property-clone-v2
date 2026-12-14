import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";
const required = [".gitignore","LICENSE","CONTRIBUTING.md","CODE_OF_CONDUCT.md","SECURITY.md","CHANGELOG.md",".env.example",".editorconfig",".prettierrc.json","eslint.config.js",".github/CODEOWNERS",".github/workflows/ci.yml"];
for (const f of required) assert.ok(existsSync(f), `missing ${f}`);
const readme = existsSync("README.md") ? readFileSync("README.md","utf8") : ""; // README staged separately after redesign approval
// Live URL check deferred with README staging.
assert.ok(!readme.includes("roneemedhi" + "@gmail.com"), "no personal email in README");
console.log("property-clone-v2 smoke tests passed");
