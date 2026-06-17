const fs = require("fs");
const path = require("path");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(PROJECT_ROOT, "skills");
const TEMPLATES_DIR = path.join(PROJECT_ROOT, "templates");
const KB_DIR = path.join(PROJECT_ROOT, "knowledge-base");
const README_PATH = path.join(PROJECT_ROOT, "README.md");

/**
 * Parse YAML frontmatter from SKILL.md content.
 * Returns { fields: {}, body: "" }
 */
function parseFrontmatter(text) {
  const match = text.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) return { fields: {}, body: text };
  const raw = match[1];
  const body = match[2];
  const fields = {};
  for (const line of raw.split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)/);
    if (m) fields[m[1]] = m[2].trim();
  }
  return { fields, body };
}

/**
 * Discover all skills (dirs with SKILL.md).
 * Returns array of { name, dirPath, skillMdPath }
 */
function discoverSkills() {
  const results = [];
  for (const entry of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dirPath = path.join(SKILLS_DIR, entry.name);
    const skillMdPath = path.join(dirPath, "SKILL.md");
    if (fs.existsSync(skillMdPath)) {
      results.push({ name: entry.name, dirPath, skillMdPath });
    }
  }
  return results.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Load skill data: array of { name, frontmatter, body }
 */
function loadSkillData() {
  return discoverSkills().map((s) => {
    const text = fs.readFileSync(s.skillMdPath, "utf-8");
    const { fields, body } = parseFrontmatter(text);
    return { name: s.name, frontmatter: fields, body };
  });
}

function readReadme() {
  return fs.readFileSync(README_PATH, "utf-8");
}

module.exports = {
  PROJECT_ROOT,
  SKILLS_DIR,
  TEMPLATES_DIR,
  KB_DIR,
  README_PATH,
  parseFrontmatter,
  discoverSkills,
  loadSkillData,
  readReadme,
};
