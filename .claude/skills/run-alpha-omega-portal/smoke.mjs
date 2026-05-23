#!/usr/bin/env node
/**
 * Smoke test driver for alpha-omega-portal.
 * Usage:  node smoke.mjs [--url http://localhost:3000]
 * Exit 0 = all pass.  Exit 1 = failures.
 */

const BASE = process.argv.includes("--url")
  ? process.argv[process.argv.indexOf("--url") + 1]
  : "http://localhost:3000";

const checks = [
  // [label, path, expectedSubstring]
  ["Dashboard: title",          "/",         "Alpha Omega"],
  ["Dashboard: stat cards",     "/",         "Workspace Tools"],
  ["Dashboard: quick launch",   "/",         "Dashboard"],
  ["Tools page: heading",       "/tools",    "All Tools"],
  ["Tools page: Gmail",         "/tools",    "Gmail"],
  ["Tools page: Monday",        "/tools",    "Monday.com"],
  ["Tools page: PlanSwift",     "/tools",    "PlanSwift"],
  ["Programs page: heading",    "/programs", "Estimating Programs"],
  ["Programs page: empty state","/programs", "No programs yet"],
];

let pass = 0, fail = 0;

async function run() {
  console.log(`\n=== Alpha Omega Portal — Smoke Test ===`);
  console.log(`Base URL: ${BASE}\n`);

  for (const [label, path, expected] of checks) {
    try {
      const res = await fetch(`${BASE}${path}`);
      const body = await res.text();
      if (!res.ok) {
        console.log(`  FAIL  ${label}  (HTTP ${res.status})`);
        fail++;
      } else if (!body.includes(expected)) {
        console.log(`  FAIL  ${label}  (expected "${expected}" in response)`);
        fail++;
      } else {
        console.log(`  PASS  ${label}`);
        pass++;
      }
    } catch (err) {
      console.log(`  FAIL  ${label}  (${err.message})`);
      fail++;
    }
  }

  console.log(`\nResults: ${pass} passed, ${fail} failed`);

  if (fail === 0) {
    console.log("ALL PASS ✓\n");
    process.exit(0);
  } else {
    console.log("SOME FAILURES ✗\n");
    process.exit(1);
  }
}

run();
