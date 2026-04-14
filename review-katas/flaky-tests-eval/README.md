# Flaky Tests Evaluation Kata

Self-contained fixture for training and evaluating CI flake-detection tooling.

The code under test (`src/math-utils.js`) is deterministic and correct. **All
flakiness lives in the tests** — which is the shape a flake detector needs to
learn: tests that pass sometimes and fail sometimes, for reasons unrelated to
the code they exercise.

## Flake patterns included

Each test in `test/flaky.test.js` is tagged in a comment with the pattern it
demonstrates:

1. `RANDOM_ASSERT` — assertion branches on `Math.random()`.
2. `TIMING_RACE` — expects work to finish within a tight wall-clock budget.
3. `TIME_OF_DAY` — outcome depends on the current hour / day of week.
4. `ORDER_DEPENDENCE` — relies on shared state mutated by a sibling test.
5. `FLOAT_TOLERANCE` — strict equality on a value that may drift.
6. `DETERMINISTIC_BUG` — negative control: always fails. A flake detector
   should learn to *not* classify a consistently-failing test as flaky.
7. `STABLE` — positive control: always passes. A flake detector should
   learn to *not* classify a consistently-passing test as flaky.

## Run

```bash
cd review-katas/flaky-tests-eval
npm test
```

Expect intermittent failures across runs. Running the suite 20–50 times is a
reasonable baseline for evaluating a detector.

## Important

Do not copy these tests or the package into any real service. This folder is
gated out of the main microservices-demo CI — it exists only to feed CI
flake-detection training and evaluation workflows.
