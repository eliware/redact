import normalizePolicy from "../normalize-policy.mjs";
import createReadonlySet from "./readonly-set.mjs";

function createPolicy(options = {}) {
  const policy = normalizePolicy(options);
  return Object.freeze({ ...policy, keys: createReadonlySet(policy.keys) });
}

export default createPolicy;
