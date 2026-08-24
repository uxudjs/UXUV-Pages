import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, rmdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../..", import.meta.url));
const packageJson = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const testPath = "work-products/tests/repository-test-isolation.test.mjs";

test("the repository test gate is self-contained in an isolated checkout", () => {
  const activeTests = [...packageJson.scripts.test.matchAll(/work-products\/tests\/[^\s]+\.test\.mjs/g)]
    .map(([path]) => path);
  const activeE2E = readdirSync(join(root, "work-products/tests"))
    .filter((name) => name.endsWith(".e2e.spec.ts"))
    .map((name) => `work-products/tests/${name}`);
  const activePaths = [...new Set([...activeTests, ...activeE2E])];
  const parentEscapes = [
    ["..", "..", ".."].join("/"),
    ["..", "..", ".."].join("\\"),
  ];
  const violations = activePaths.filter((path) => {
    const source = readFileSync(join(root, path), "utf8");
    return parentEscapes.some((escape) => source.includes(escape));
  });

  assert.ok(activeTests.includes(testPath), `${testPath} must run in npm test`);
  assert.deepEqual(violations, [], "active Node and Playwright tests must not read outside the repository checkout");
});

test("Git excludes local execution baseline snapshots", () => {
  const gitignore = readFileSync(join(root, ".gitignore"), "utf8");

  assert.match(gitignore, /^work-products\/debug\/execution-baselines\/$/m);
});

test("the lint gate ignores UXUCode debug snapshots", () => {
  const debugRoot = join(root, "work-products/debug");
  const debugRootExisted = existsSync(debugRoot);
  mkdirSync(debugRoot, { recursive: true });
  const fixtureRoot = mkdtempSync(join(debugRoot, "eslint-ignore-"));
  const fixturePath = join(fixtureRoot, "snapshot/.next/server/generated.js");
  mkdirSync(dirname(fixturePath), { recursive: true });
  writeFileSync(fixturePath, "module.exports = ;\n", "utf8");

  try {
    const result = spawnSync(
      process.execPath,
      [join(root, "node_modules/eslint/bin/eslint.js"), "--no-warn-ignored", relative(root, fixturePath)],
      { cwd: root, encoding: "utf8" },
    );

    assert.equal(result.status, 0, [result.stdout, result.stderr].filter(Boolean).join("\n"));
  } finally {
    rmSync(fixtureRoot, { recursive: true, force: true });
    if (!debugRootExisted) rmdirSync(debugRoot);
  }
});
