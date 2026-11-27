import inspectEntries from "./inspect/entries.mjs";

function safeEntries(value, maxEntries = Infinity) {
  return inspectEntries(value, maxEntries).entries;
}

export default safeEntries;
