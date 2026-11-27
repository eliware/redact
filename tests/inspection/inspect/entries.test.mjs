import inspectEntries from "../../../src/inspection/inspect/entries.mjs";

test("inspects own entries", () => {
  expect(inspectEntries({ safe: 1 })).toEqual({
    entries: [["safe", 1]],
    keys: ["safe"],
    failed: false,
    truncated: false,
  });
});
