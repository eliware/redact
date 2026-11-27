import redactConfiguredKeyValues from "../../../../../src/text/rules/redact/key/configured-values.mjs";

test("redacts configured key values", () => {
  expect(redactConfiguredKeyValues("customer_ref=private", ["customer_ref"])).toBe(
    "customer_ref=[REDACTED]",
  );
});
