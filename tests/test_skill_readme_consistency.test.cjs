const { describe, it } = require("node:test");
const assert = require("node:assert");
const { loadSkillData, readReadme } = require("./conftest.cjs");

describe("README.md consistency with skills/", () => {
  const skillData = loadSkillData();
  const readme = readReadme();
  const skillNames = new Set(skillData.map((s) => s.name));

  it("every skill directory is mentioned in README.md", () => {
    const failures = [];
    for (const name of skillNames) {
      if (!readme.includes(name))
        failures.push(`README.md does not mention skill '${name}'`);
    }
    assert.deepStrictEqual(failures, []);
  });

  it("README does not mention nonexistent skill dirs", () => {
    const mentioned = new Set(
      [...readme.matchAll(/skills\/([\w-]+)/g)].map((m) => m[1])
    );
    const extras = [...mentioned].filter(
      (m) => m !== "" && m !== "skills" && !skillNames.has(m)
    );
    assert.deepStrictEqual(
      extras,
      [],
      `README mentions non-existent skills: ${extras.join(", ")}`
    );
  });

  it("README has directory structure section listing skills", () => {
    // README uses indented plain-text directory tree, not markdown links
    const skillNamesSet = new Set(skillData.map((s) => s.name));
    const found = [...skillNamesSet].filter((n) => readme.includes(n));
    assert.ok(
      found.length >= 10,
      `Only ${found.length} skill names found in README text, expected >= 10. Missing: ${[...skillNamesSet].filter((n) => !readme.includes(n)).join(", ")}`
    );
  });
});
