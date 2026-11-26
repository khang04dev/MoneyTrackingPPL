lexer grammar MoneyChatLexer;

// Keywords precede WORD so an exact keyword wins over the fallback token.
HOW : 'how' ;
MUCH : 'much' ;
MONEY : 'money' ;
DID : 'did' ;
DO : 'do' ;
HAVE : 'have' ;
I : 'i' ;
SHOW : 'show' ;
ME : 'me' ;
MY : 'my' ;
TOTAL : 'total' ;
WHAT : 'what' ;
IS : 'is' ;
AM : 'am' ;
SAVE : 'save' ;
SAVED : 'saved' ;
SAVING : 'saving' ;
NET : 'net' ;
SAVINGS : 'savings' ;
WAS : 'was' ;
THE : 'the' ;
CATEGORY_WORD : 'category' ;
ON : 'on' ;
FOR : 'for' ;
SPEND : 'spend' ;
MOST : 'most' ;
COMPARE : 'compare' ;
TO : 'to' ;
WITH : 'with' ;
AND : 'and' ;
MORE_WORD : 'more' ;
LESS : 'less' ;
THAN : 'than' ;
COMPARED : 'compared' ;
VERSUS : 'versus' ;
VS : 'vs' ;
SPENT : 'spent' ;
SPENDING : 'spending' ;
EXPENSES : 'expenses' ;
HIGHEST : 'highest' ;
TOP : 'top' ;
BIGGEST : 'biggest' ;
IN : 'in' ;
DURING : 'during' ;
TODAY : 'today' ;
YESTERDAY : 'yesterday' ;
THIS : 'this' ;
LAST : 'last' ;
MONTH_WORD : 'month' ;
YEAR_WORD : 'year' ;
ALL : 'all' ;
TIME : 'time' ;
QUESTION_MARK : '?' ;
DOT : '.' ;
COMMA : ',' ;

CATEGORY
  : 'housing' | 'rent'
  | 'food' (' '+ ('and' | '&') ' '+ 'drink')? | 'groceries' | 'dining'
  | 'transport' | 'transportation'
  | 'shopping'
  | 'bills' | 'utilities'
  | 'entertainment'
  | 'health' | 'healthcare'
  | 'other'
  ;
MONTH
  : 'jan' 'uary'? | 'feb' 'ruary'? | 'mar' 'ch'? | 'apr' 'il'? | 'may'
  | 'jun' 'e'? | 'jul' 'y'? | 'aug' 'ust'? | ('sep' | 'sept' | 'september')
  | 'oct' 'ober'? | 'nov' 'ember'? | 'dec' 'ember'?
  ;
// Use ISO date order and allow single-digit month and day components.
ISO_DATE : ISO_MONTH '-' DAY ;
ISO_MONTH : YEAR '-' DAY ;
YEAR : D D D D ;
DAY : D D? ;
ORDINAL : 'st' | 'nd' | 'rd' | 'th' ;
WORD : [a-z]+ ;
WS : [ \t\r\n]+ -> skip ;
fragment D : [0-9] ;
