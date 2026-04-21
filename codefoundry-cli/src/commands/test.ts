import { execSync } from "child_process";
import fs from "fs";

export async function runTest() {
  console.log("⏳ Running tests...");

  try {
    execSync("npm test", { stdio: "inherit" });

    const results = JSON.parse(fs.readFileSync("results.json", "utf-8"));

    const passed = results.numPassedTests;
    const failed = results.numFailedTests;

    console.log(`\n✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
  } catch (err) {
    console.log("❌ Tests failed");
  }
}
