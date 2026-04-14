const test = require("node:test");
const assert = require("node:assert/strict");

const {
  sum,
  average,
  tallyByKey,
  doWork,
  counter
} = require("../src/math-utils");

// Pattern: RANDOM_ASSERT
// The code is correct; the assertion itself branches on Math.random(),
// so the expected value is unstable across runs.
test("sum matches a randomly-chosen expected value", () => {
  const values = [1, 2, 3, 4];
  const expected = Math.random() > 0.2 ? 10 : 11;
  assert.equal(sum(values), expected);
});

// Pattern: TIMING_RACE
// Budget is tight enough that scheduler jitter on a busy CI runner pushes
// wall-clock over the limit some fraction of the time.
test("doWork finishes within a tight wall-clock budget", async () => {
  const start = Date.now();
  await doWork(40);
  const elapsed = Date.now() - start;
  assert.ok(elapsed < 45, `elapsed ${elapsed}ms exceeded 45ms budget`);
});

// Pattern: TIME_OF_DAY
// Passes only during business hours in the runner's local timezone.
test("average is reported during business hours only", () => {
  const hour = new Date().getHours();
  assert.ok(hour >= 9 && hour < 18, `ran at hour ${hour}, expected 9-17`);
  assert.equal(average([2, 4, 6]), 4);
});

// Pattern: ORDER_DEPENDENCE (part 1)
// Mutates shared module state that the next test silently depends on.
test("counter increments from zero", () => {
  counter.reset();
  assert.equal(counter.increment(), 1);
  assert.equal(counter.increment(), 2);
});

// Pattern: ORDER_DEPENDENCE (part 2)
// Passes only if the previous test ran first and left counter.value === 2.
// If the runner shuffles or runs this in isolation, it fails.
test("counter continues from previous test state", () => {
  assert.equal(counter.increment(), 3);
});

// Pattern: FLOAT_TOLERANCE
// Repeated float addition drifts; strict equality fails intermittently
// depending on how the JIT folds the accumulation.
test("sum of repeated decimals equals exact value", () => {
  const values = new Array(10).fill(0.1);
  assert.equal(sum(values), 1);
});

// Pattern: DETERMINISTIC_BUG (negative control)
// This one is NOT flaky — it fails on every run because V8 sorts
// numeric-looking Object keys numerically regardless of insertion order.
// Included so a flake detector has an example of a real, consistent
// failure that it should NOT classify as flaky.
test("tallyByKey preserves insertion order of numeric keys", () => {
  const entries = [
    { key: "10", amount: 1 },
    { key: "2", amount: 1 },
    { key: "30", amount: 1 }
  ];
  const result = tallyByKey(entries);
  assert.deepEqual(Object.keys(result), ["10", "2", "30"]);
});

// Pattern: STABLE (positive control)
// Deterministic pass on every run. Included so a flake detector has
// an example of a stable test that it should NOT classify as flaky.
test("average of an empty list is zero", () => {
  assert.equal(average([]), 0);
});
