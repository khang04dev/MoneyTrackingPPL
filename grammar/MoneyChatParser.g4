parser grammar MoneyChatParser;

options { tokenVocab=MoneyChatLexer; }

question
  : (spending | savings | topSpending | comparison) punctuation? EOF
  ;

spending
  : (HOW MUCH MONEY? (DID | DO | HAVE)? I spendVerb MONEY?
    | (SHOW ME?)? MY? TOTAL? spendNoun
    | WHAT IS MY? TOTAL? spendNoun)
    (categoryFilter period? | period categoryFilter?)?
  ;

savings
  : (HOW MUCH MONEY? (DID | DO | HAVE | AM)? I (SAVE | SAVED | SAVING)
    | (SHOW ME?)? MY? NET? SAVINGS
    | WHAT IS MY? NET? SAVINGS)
    period?
  ;

topSpending
  : (WHAT (IS | WAS)? (MY | THE)? ranking spendNoun (CATEGORY_WORD | ON FOR? | FOR)?
    | WHAT (DID | DO)? I SPEND THE? MOST ON
    | ranking spendNoun CATEGORY_WORD?)
    (period (ON | FOR)? | (ON | FOR)? period)?
  ;

comparison
  : COMPARE (MY? spendNoun)? period (TO | WITH | AND | versus) period
  | (DID | HOW MUCH (MORE_WORD | LESS)? DID) I SPEND (MORE_WORD | LESS)?
    period (THAN | COMPARED TO) period
  | spendNoun period versus period
  ;

versus : VERSUS | VS DOT? ;
spendVerb : SPEND | SPENT | SPENDING ;
spendNoun : SPEND | SPENDING | EXPENSES ;
ranking : HIGHEST | TOP | BIGGEST ;
categoryFilter : ON CATEGORY ;

period
  : (ON | IN | FOR | DURING)? (ISO_DATE | ISO_MONTH | YEAR | namedDate | relative)
  ;

namedDate
  : MONTH (DAY ORDINAL? COMMA? YEAR? | YEAR)?
  | DAY ORDINAL? MONTH YEAR?
  ;

relative
  : TODAY | YESTERDAY
  | (THIS | LAST) (MONTH_WORD | YEAR_WORD)
  | ALL TIME
  ;

punctuation : QUESTION_MARK | DOT ;
