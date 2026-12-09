const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const scriptsDir = __dirname;
const testFiles = fs
  .readdirSync(scriptsDir)
  .filter((f) => f.endsWith(".test.js"))
  .sort();

let failed = 0;
for (const file of testFiles) {
  console.log(`=== ${file} ===`);
  const res = spawnSync(process.execPath, [path.join(scriptsDir, file)], {
    stdio: "inherit",
  });
  if (res.status !== 0) {
    failed++;
  }
}

console.log(`\nTest suites: ${testFiles.length - failed}/${testFiles.length} passed`);
process.exit(failed ? 1 : 0);
