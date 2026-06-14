class AutoCompleteTrie{
   constructor(value ='')
   {
    this.value=value;
    this.children={};
    this.endOfWord=false;
   }

   addWord(word) {
    if (!word || typeof word !== 'string') return;
    const normalized= word.toLowerCase();
    let node=this;
    for (const char of normalized)
    {
        if (!node.children[char]){
            node.children[char] = new AutoCompleteTrie(char);
        }
        node=node.children[char];
    }
    node.endOfWord=true;
   }
   findWord(word)
   {
    if (!word || typeof word !== 'string') return;
    const normalized= word.toLowerCase();
    let node=this;
    for (const char of normalized)
    {
        node =node.children[char];
        if(!node) return false;

    }
    return node.endOfWord;
   }
   _getRemainingTree(prefix,node =this)
   {
    if (typeof prefix !== 'string') return [];
      const normalized = prefix.toLowerCase();
      let current =node;
      for (const char of normalized)
      {
        current=current.children[char];
        if (!current) return null;
        
      }
      return current;
     }
    _allWordsHelper (prefix,node,allWords)
    {
        if (node.endOfWord)
        {
            allWords.push(prefix);
        }
        for (const char in node.children) 
            {
      this._allWordsHelper(prefix + char, node.children[char], allWords);
        }

    }
     predictWords(prefix) {
    if (typeof prefix !== 'string') return [];

    const normalized = prefix.toLowerCase();
    const node = this._getRemainingTree(normalized);
    if (!node) return [];

    const results = [];
    this._allWordsHelper(normalized, node, results);
    return results;
  }

}

module.exports = AutoCompleteTrie;