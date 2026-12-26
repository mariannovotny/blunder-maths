// Inspector Blunder's Maths Lab — Automated Mathematical & Case Integrity Tests
// Run with: node tests/run-tests.js

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

function loadScript(relPath, sandbox) {
  const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  vm.runInNewContext(src, sandbox, { filename: relPath });
}

const sb = { window: {} };
sb.globalThis = sb;
loadScript("data/cases.js", sb);
const GEN = require(path.join(ROOT, "engine/generators.js"));
const DATA = sb.window.BLUNDER_DATA;

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

console.log("Running Inspector Blunder's Maths Lab test suite...\n");

test("Suspects, portraits, cases, and elimination plans always leave 1 unique culprit", () => {
  assert.strictEqual(DATA.SUSPECTS.length, 6);
  for (const s of DATA.SUSPECTS) {
    assert(DATA.SUSPECT_SVGS[s.id] && DATA.SUSPECT_SVGS[s.id].includes("<svg"), `Missing SVG for ${s.id}`);
    for (let trial = 0; trial < 10; trial++) {
      const plan = DATA.buildCaseEliminationPlan(s);
      assert.strictEqual(plan.length, 5, "Must eliminate exactly 5 innocent suspects");
      const eliminated = new Set(plan.map((p) => p.eliminatedId));
      assert.strictEqual(eliminated.size, 5, "Eliminations must be distinct");
      assert(!eliminated.has(s.id), "Culprit must NEVER be eliminated!");
      for (const step of plan) {
        assert(step.clueText && step.clueText.length > 15, "Weak forensic clue");
      }
    }
  }
});

test("Stress test: 600 generated missions across all 8 topics x 3 tiers", () => {
  const tiers = ["core", "gd", "pmc"];
  let totalChecked = 0;
  for (const topic of GEN.TOPICS) {
    for (const tier of tiers) {
      for (let i = 0; i < 25; i++) {
        const m = GEN.generateMission(topic.id, tier);
        assert.strictEqual(m.topic, topic.id);
        assert.strictEqual(m.tier, tier);
        assert(m.title && m.prompt && m.trapNudge, `Missing text in ${topic.id}/${tier}`);
        assert(Array.isArray(m.steps) && m.steps.length === 3, `Expected 3 worked steps in ${topic.id}/${tier}`);
        assert(!m.prompt.includes("NaN") && !m.prompt.includes("undefined"), `NaN/undefined in ${topic.id}/${tier}`);
        assert(!m.steps.join(" ").includes("NaN") && !m.steps.join(" ").includes("undefined"), `Bad steps in ${topic.id}/${tier}`);

        if (m.inputType === "coordinate") {
          assert(m.answerCoord, "Missing answerCoord");
          assert(Number.isInteger(m.answerCoord.x) && m.answerCoord.x >= -5 && m.answerCoord.x <= 5, `x out of bounds: ${m.answerCoord.x}`);
          assert(Number.isInteger(m.answerCoord.y) && m.answerCoord.y >= -5 && m.answerCoord.y <= 5, `y out of bounds: ${m.answerCoord.y}`);
          for (const p of m.gridPoints) {
            assert(p.x >= -5 && p.x <= 5 && p.y >= -5 && p.y <= 5, "Given point out of bounds");
          }
        } else if (m.inputType === "blunder") {
          assert(Array.isArray(m.notebookSteps) && m.notebookSteps.length === 3);
          assert(m.wrongStepIndex >= 0 && m.wrongStepIndex < 3);
          assert(Number.isInteger(m.answer) && m.answer > 0, `Bad blunder answer: ${m.answer}`);
        } else {
          assert.strictEqual(m.inputType, "number");
          assert(Number.isInteger(m.answer) && m.answer > 0, `Expected positive integer answer in ${topic.id}/${tier}, got ${m.answer}`);
          if (topic.id === "angles") {
            assert(m.answer > 0 && m.answer < 180, `Invalid angle: ${m.answer}`);
          }
        }
        totalChecked++;
      }
    }
  }
  assert.strictEqual(totalChecked, 600);
});

test("Mixed Mystery Case builder always returns 5 valid missions including Spot the Blunder", () => {
  for (let i = 0; i < 30; i++) {
    const ms = GEN.generateCaseMissions("all", "gd");
    assert.strictEqual(ms.length, 5);
    assert(ms.some((m) => m.topic === "blunder"), "Mixed case should include Spot the Blunder");
  }
});

test("Topic-filtered cases return 5 missions of the requested topic", () => {
  for (const t of GEN.TOPICS) {
    const ms = GEN.generateCaseMissions(t.id, "pmc");
    assert.strictEqual(ms.length, 5);
    assert(ms.every((m) => m.topic === t.id));
  }
});

console.log(`\nALL ${passed} TEST GROUPS PASSED (600+ missions verified)!`);
