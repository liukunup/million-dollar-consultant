const { describe, it } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { loadSkillData, TEMPLATES_DIR } = require("./conftest.cjs");

const REQUIRED_SECTIONS = ["## 工作流程", "## 输出产物", "## 设计原则体现"];

const COMPLIANCE_PATTERNS = [
  "## 合规审查",
  "### 合规审查",
  "### 1. 合规审查",
  "### 2. 合规审查",
  "### 4. 合规审查",
  "### 5. 合规审查",
  "### 7. 合规审查",
  "### 8. 合规审查",
];

const TENETS = ["谦逊", "职业化", "意志坚定"];

const FORBIDDEN_PHRASES = ["保证入职", "保证通过", "100%", "肯定能"];

describe("SKILL.md structure", () => {
  const skillData = loadSkillData();

  describe("required sections", () => {
    for (const section of REQUIRED_SECTIONS) {
      it(`every skill has '${section}'`, () => {
        const failures = skillData
          .filter((s) => !s.body.includes(section))
          .map((s) => `${s.name}: missing '${section}'`);
        assert.deepStrictEqual(failures, []);
      });
    }
  });

  it("every skill has a compliance/ethics review section", () => {
    const failures = [];
    for (const s of skillData) {
      const has = COMPLIANCE_PATTERNS.some((p) => s.body.includes(p));
      if (!has) failures.push(`${s.name}: no compliance section found`);
    }
    assert.deepStrictEqual(failures, []);
  });

  it("design principles mention all three tenets", () => {
    const failures = [];
    for (const s of skillData) {
      const idx = s.body.indexOf("## 设计原则体现");
      if (idx === -1) continue;
      const section = s.body.slice(idx);
      const missing = TENETS.filter((t) => !section.includes(t));
      if (missing.length)
        failures.push(`${s.name}: missing tenets: ${missing.join(", ")}`);
    }
    assert.deepStrictEqual(failures, []);
  });

  it("template references point to real files", () => {
    const templateNames = new Set(
      fs.existsSync(TEMPLATES_DIR)
        ? fs.readdirSync(TEMPLATES_DIR).map((f) => path.parse(f).name)
        : []
    );
    const failures = [];
    for (const s of skillData) {
      const refs = [...s.body.matchAll(/templates\/([\w-]+)/g)];
      for (const [, ref] of refs) {
        if (!templateNames.has(ref))
          failures.push(`${s.name}: references template '${ref}' not found`);
      }
    }
    assert.deepStrictEqual(failures, []);
  });

  it("no forbidden absolute guarantee phrases in non-compliance context", () => {
    const failures = [];
    for (const s of skillData) {
      for (const phrase of FORBIDDEN_PHRASES) {
        const idx = s.body.indexOf(phrase);
        if (idx === -1) continue;
        // Check if this is inside a compliance section (where it's describing what NOT to do)
        const before = s.body.slice(Math.max(0, idx - 200), idx);
        const after = s.body.slice(idx, idx + 200);
        const context = before + after;
        // If surrounded by compliance/prohibition language, it's acceptable
        const isProhibition = /不得|禁止|不应|不可|不要|避免/.test(context);
        if (!isProhibition)
          failures.push(`${s.name}: uses absolute phrase '${phrase}' outside prohibition context`);
      }
    }
    assert.deepStrictEqual(failures, []);
  });
});
