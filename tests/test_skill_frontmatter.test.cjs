const { describe, it } = require("node:test");
const assert = require("node:assert");
const { loadSkillData } = require("./conftest.cjs");

const REQUIRED_FIELDS = ["name", "description", "trigger"];

const SKILL_TRIGGERS = {
  "jd-generator": ["@jd"],
  "intake-analyzer": ["@analyze"],
  "market-mapper": ["@map"],
  "sourcing-scripter": ["@source"],
  "interview-coach": ["@interview", "@assess"],
  "offer-negotiatior": ["@offer"],
  "onboarding-pal": ["@onboard"],
  "candidate-steward": ["@steward"],
  "multi-match": ["@match"],
  "resume-optimizer": ["@resume", "@cv"],
  "data-processor": ["@data", "@report"],
  "subtext-analysis": ["@undertone", "@subtext"],
};

describe("SKILL.md YAML frontmatter", () => {
  const skillData = loadSkillData();

  it("every skill has frontmatter", () => {
    const failures = skillData
      .filter((s) => Object.keys(s.frontmatter).length === 0)
      .map((s) => `${s.name}: no YAML frontmatter found`);
    assert.deepStrictEqual(failures, []);
  });

  it("required fields are present", () => {
    const failures = [];
    for (const s of skillData) {
      for (const f of REQUIRED_FIELDS) {
        if (!(f in s.frontmatter))
          failures.push(`${s.name}: missing frontmatter field '${f}'`);
      }
    }
    assert.deepStrictEqual(failures, []);
  });

  it("required fields are not empty", () => {
    const failures = [];
    for (const s of skillData) {
      for (const f of REQUIRED_FIELDS) {
        if (!s.frontmatter[f] || !s.frontmatter[f].trim())
          failures.push(`${s.name}: frontmatter field '${f}' is empty`);
      }
    }
    assert.deepStrictEqual(failures, []);
  });

  it("name matches directory name", () => {
    const failures = skillData
      .filter((s) => s.frontmatter.name && s.frontmatter.name !== s.name)
      .map((s) => `${s.name}: frontmatter name '${s.frontmatter.name}' != directory name`);
    assert.deepStrictEqual(failures, []);
  });

  it("directory name is kebab-case", () => {
    const failures = skillData
      .filter((s) => !/^[a-z][a-z0-9-]*$/.test(s.name))
      .map((s) => `${s.name}: directory name is not kebab-case`);
    assert.deepStrictEqual(failures, []);
  });

  it("trigger mentions @-command", () => {
    const failures = [];
    for (const s of skillData) {
      const expected = SKILL_TRIGGERS[s.name];
      if (!expected) continue;
      const trigger = s.frontmatter.trigger || "";
      if (!expected.some((t) => trigger.includes(t)))
        failures.push(`${s.name}: trigger '${trigger}' should contain one of ${JSON.stringify(expected)}`);
    }
    assert.deepStrictEqual(failures, []);
  });

  it("trigger is reasonable length (<=300)", () => {
    const failures = skillData
      .filter((s) => (s.frontmatter.trigger || "").length > 300)
      .map((s) => `${s.name}: trigger too long (${s.frontmatter.trigger.length} chars)`);
    assert.deepStrictEqual(failures, []);
  });

  // Allow descriptions that start with English terms used in Chinese tech context
  // e.g. "Offer谈判与风险控制官" (Offer is a common term in recruitment)
  it("description has Chinese content", () => {
    const failures = [];
    for (const s of skillData) {
      const desc = s.frontmatter.description || "";
      const hasChinese = [...desc].some(
        (c) => c >= "\u4e00" && c <= "\u9fff"
      );
      if (desc && !hasChinese)
        failures.push(`${s.name}: description has no Chinese text at all`);
    }
    assert.deepStrictEqual(failures, []);
  });

  it("description has reasonable length (10-200)", () => {
    const failures = [];
    for (const s of skillData) {
      const len = (s.frontmatter.description || "").length;
      if (len < 10 || len > 200)
        failures.push(`${s.name}: description length ${len} (expected 10-200)`);
    }
    assert.deepStrictEqual(failures, []);
  });
});
