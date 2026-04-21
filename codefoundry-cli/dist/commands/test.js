"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runTest = runTest;
const child_process_1 = require("child_process");
const fs_1 = __importDefault(require("fs"));
async function runTest() {
    console.log("⏳ Running tests...");
    try {
        (0, child_process_1.execSync)("npm test", { stdio: "inherit" });
        const results = JSON.parse(fs_1.default.readFileSync("results.json", "utf-8"));
        const passed = results.numPassedTests;
        const failed = results.numFailedTests;
        console.log(`\n✅ Passed: ${passed}`);
        console.log(`❌ Failed: ${failed}`);
    }
    catch (err) {
        console.log("❌ Tests failed");
    }
}
