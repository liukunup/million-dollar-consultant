const { describe, it } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { PROJECT_ROOT, TEMPLATES_DIR, KB_DIR } = require("./conftest.cjs");

const EXPECTED_TEMPLATES = [
  "jd-breakdown-template.md",
  "candidate-assessment-form.md",
  "offer-negotiation-guide.md",
  "candidate-stewardship-plan.md",
];

const EXPECTED_KB = ["salary-benchmarks.md", "competency-dictionary.md"];

const ROOT_FILES = ["AGENTS.md", "CLAUDE.md", "LICENSE"];

describe("templates/", () => {
  it("directory exists", () => {
    assert.ok(fs.existsSync(TEMPLATES_DIR), "templates/ not found");
  });

  it("has expected files", () => {
    const actual = fs.readdirSync(TEMPLATES_DIR);
    const missing = EXPECTED_TEMPLATES.filter((f) => !actual.includes(f));
    assert.deepStrictEqual(missing, [], `Missing templates: ${missing}`);
  });

  it("no empty template files", () => {
    const dir = fs.readdirSync(TEMPLATES_DIR);
    const empty = dir.filter((f) => fs.statSync(path.join(TEMPLATES_DIR, f)).size === 0);
    assert.deepStrictEqual(empty, [], `Empty template files: ${empty}`);
  });
});

describe("knowledge-base/", () => {
  it("directory exists", () => {
    assert.ok(fs.existsSync(KB_DIR), "knowledge-base/ not found");
  });

  it("has expected files", () => {
    const actual = fs.readdirSync(KB_DIR);
    const missing = EXPECTED_KB.filter((f) => !actual.includes(f));
    assert.deepStrictEqual(missing, [], `Missing KB files: ${missing}`);
  });

  it("no empty kb files", () => {
    const dir = fs.readdirSync(KB_DIR);
    const empty = dir.filter((f) => fs.statSync(path.join(KB_DIR, f)).size === 0);
    assert.deepStrictEqual(empty, [], `Empty KB files: ${empty}`);
  });

  for (const f of EXPECTED_KB) {
    it(`${f} has markdown structure`, () => {
      const content = fs.readFileSync(path.join(KB_DIR, f), "utf-8");
      const hasStructure =
        content.startsWith("#") || content.includes("|") || content.includes("##");
      assert.ok(hasStructure, `${f} lacks visible markdown structure`);
    });
  }
});

describe("project root files", () => {
  for (const f of ROOT_FILES) {
    it(`${f} exists`, () => {
      assert.ok(
        fs.existsSync(path.join(PROJECT_ROOT, f)),
        `${f} is missing`
      );
    });
  }
});
