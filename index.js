const readline = require('readline');
const AutoCompleteTrie = require('./AutoCompleteTrie');

const trie = new AutoCompleteTrie();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> '
});

console.log('=== AutoComplete Trie Console ===');
console.log("Type 'help' for commands");
rl.prompt();

rl.on('line', (line) => {
  const input = line.trim();
  const [command, ...rest] = input.split(' ');
  const arg = rest.join(' ').trim();

  switch (command) {
    case 'add':
      if (!arg) {
        console.log("Usage: add <word>");
      } else {
        trie.addWord(arg);
        console.log(`✓ Added '${arg}' to dictionary`);
      }
      break;

    case 'find':
      if (!arg) {
        console.log("Usage: find <word>");
      } else {
        const found = trie.findWord(arg);
        if (found) {
          console.log(`✓ '${arg}' exists in dictionary`);
        } else {
          console.log(`✗ '${arg}' not found in dictionary`);
        }
      }
      break;

    case 'complete':
      if (!arg) {
        console.log("Usage: complete <prefix>");
      } else {
        const suggestions = trie.predictWords(arg);
        if (suggestions.length > 0) {
          console.log(`Suggestions for '${arg}': ${suggestions.join(', ')}`);
        } else {
          console.log(`No suggestions found for '${arg}'`);
        }
      }
      break;

    case 'help':
      console.log(`Commands:
  add <word>         - Add word to dictionary
  find <word>        - Check if word exists
  complete <prefix>  - Get completions
  help               - Show this message
  exit               - Quit program`);
      break;

    case 'exit':
      console.log('Goodbye!');
      rl.close();
      break;

    default:
      if (command.length > 0) {
        console.log(`Unknown command: ${command}`);
      }
      console.log("Type 'help' for commands");
  }

  rl.prompt();
});

rl.on('close', () => {
  process.exit(0);
});