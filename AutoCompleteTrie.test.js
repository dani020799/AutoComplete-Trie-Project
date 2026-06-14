const AutoCompleteTrie = require('./AutoCompleteTrie');

describe('AutoCompleteTrie', () => {
  let trie;

  beforeEach(() => {
    trie = new AutoCompleteTrie();
  });

  test('addWord and findWord work together', () => {
    trie.addWord('cat');
    trie.addWord('car');
    expect(trie.findWord('cat')).toBe(true);
    expect(trie.findWord('car')).toBe(true);
    expect(trie.findWord('dog')).toBe(false);
  });

  test('findWord returns false for prefix only', () => {
    trie.addWord('cat');
    expect(trie.findWord('ca')).toBe(false);
  });

  test('findWord is case insensitive', () => {
    trie.addWord('Dog');
    expect(trie.findWord('dog')).toBe(true);
    expect(trie.findWord('DOG')).toBe(true);
  });

  test('predictWords returns completions for a prefix', () => {
    trie.addWord('cat');
    trie.addWord('car');
    trie.addWord('card');
    const completions = trie.predictWords('ca');
    expect(completions.sort()).toEqual(['car', 'card', 'cat'].sort());
  });

  test('predictWords returns empty array when nothing matches', () => {
    trie.addWord('cat');
    expect(trie.predictWords('z')).toEqual([]);
  });

  test('predictWords returns the full word when prefix is a whole word', () => {
    trie.addWord('dog');
    expect(trie.predictWords('dog')).toEqual(['dog']);
  });
});