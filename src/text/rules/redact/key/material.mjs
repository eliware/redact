import applyTextRules from "../../../apply/text-rules.mjs";

const rules = [[/-----BEGIN [^-]+-----[\s\S]*?(?:-----END [^-]+-----|$)/gu, "[REDACTED]"]];

function redactKeyMaterial(value) {
  return applyTextRules(value, rules);
}

export default redactKeyMaterial;
