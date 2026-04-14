function sum(values) {
  let total = 0;
  for (const v of values) {
    total += v;
  }
  return total;
}

function average(values) {
  if (values.length === 0) {
    return 0;
  }
  return sum(values) / values.length;
}

function tallyByKey(entries) {
  const out = {};
  for (const { key, amount } of entries) {
    out[key] = (out[key] || 0) + amount;
  }
  return out;
}

async function doWork(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
  return "done";
}

const counter = {
  value: 0,
  increment() {
    this.value += 1;
    return this.value;
  },
  reset() {
    this.value = 0;
  }
};

module.exports = {
  sum,
  average,
  tallyByKey,
  doWork,
  counter
};
