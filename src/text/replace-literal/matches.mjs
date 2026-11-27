function matchSecretRanges(text, secrets) {
  const trie = createSecretTrie(secrets);
  if (trie.children.size === 0) return [];

  buildFailureLinks(trie);
  const matchEnds = new Int32Array(text.length);
  matchEnds.fill(-1);
  let node = trie;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    while (node !== trie && !node.children.has(character)) node = node.failure;
    node = node.children.get(character) ?? trie;
    if (node.matchLength === 0) continue;

    const end = index + 1;
    const start = end - node.matchLength;
    matchEnds[start] = Math.max(matchEnds[start], end);
  }

  const ranges = [];
  let rangeStart = -1;
  let rangeEnd = -1;
  for (let start = 0; start < matchEnds.length; start++) {
    const end = matchEnds[start];
    if (end === -1) continue;
    if (rangeStart !== -1 && start < rangeEnd) {
      rangeEnd = Math.max(rangeEnd, end);
      continue;
    }
    if (rangeStart !== -1) ranges.push([rangeStart, rangeEnd]);
    rangeStart = start;
    rangeEnd = end;
  }
  if (rangeStart !== -1) ranges.push([rangeStart, rangeEnd]);
  return ranges;
}

function createSecretTrie(secrets) {
  const root = { children: new Map(), failure: null, matchLength: 0, terminalLength: 0 };
  for (const secret of secrets) {
    let node = root;
    for (let index = 0; index < secret.length; index++) {
      const character = secret[index];
      if (!node.children.has(character))
        node.children.set(character, {
          children: new Map(),
          failure: null,
          matchLength: 0,
          terminalLength: 0,
        });
      node = node.children.get(character);
    }
    node.terminalLength = secret.length;
  }
  return root;
}

function buildFailureLinks(root) {
  root.failure = root;
  const queue = [...root.children.values()];
  for (const child of queue) child.failure = root;

  for (let index = 0; index < queue.length; index++) {
    const node = queue[index];
    node.matchLength = Math.max(node.terminalLength, node.failure.matchLength);
    for (const [character, child] of node.children) {
      let fallback = node.failure;
      while (fallback !== root && !fallback.children.has(character)) fallback = fallback.failure;
      child.failure = fallback.children.get(character) ?? root;
      queue.push(child);
    }
  }
}

export default matchSecretRanges;
