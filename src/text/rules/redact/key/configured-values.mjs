import applyTextRules from "../../../apply/text-rules.mjs";

function redactConfiguredKeyValues(value, keys, marker = "[REDACTED]") {
  const alternatives = [...keys]
    .filter(Boolean)
    .map((key) => String(key).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .sort((left, right) => right.length - left.length);
  if (alternatives.length === 0) return String(value ?? "");

  const keyPattern = `(?:${alternatives.join("|")})`;
  const valuePattern = `(?:"[^"]*"|'[^']*'|[^\\s,};&]+)`;
  const rules = [
    [
      new RegExp(`([?&]${keyPattern}=)(?:"[^"]*"|'[^']*'|[^&#\\s]+)`, "giu"),
      (_match, prefix) => `${prefix}${marker}`,
    ],
    [
      new RegExp(`(?<![?&])(${keyPattern}\\s*[=:]\\s*)${valuePattern}`, "giu"),
      (_match, prefix) => `${prefix}${marker}`,
    ],
  ];
  return applyTextRules(value, rules);
}

export default redactConfiguredKeyValues;
