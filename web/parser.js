import antlr4 from 'antlr4';
import MoneyChatLexer from './generated/MoneyChatLexer.js';
import MoneyChatParser from './generated/MoneyChatParser.js';

/** Run lexical and syntax analysis only; calendar rules belong to semantic.js. */
export function parseSyntax(input) {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, ' ').replace(/\bwhat['’]s\b/g, 'what is');
  const lexer = new MoneyChatLexer(new antlr4.InputStream(normalized));
  const parser = new MoneyChatParser(new antlr4.CommonTokenStream(lexer));
  let invalid = false;
  const errors = new class extends antlr4.error.ErrorListener {
    syntaxError() { invalid = true; }
  }();
  lexer.removeErrorListeners();
  parser.removeErrorListeners();
  lexer.addErrorListener(errors);
  parser.addErrorListener(errors);
  const tree = parser.question();
  if (invalid) {
    return { error: 'I couldn’t read that question. Try one of the examples below, or use a full date such as 2026-11-13.' };
  }
  return { tree };
}
