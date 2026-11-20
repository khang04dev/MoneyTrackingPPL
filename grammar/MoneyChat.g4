grammar MoneyChat;

question
  : (spending | savings | topSpending | comparison) punctuation? EOF
  ;

spending
  : ('how' 'much' 'money'? ('did' | 'do' | 'have')? 'i' spendVerb 'money'?
    | ('show' 'me'?)? 'my'? 'total'? spendNoun
    | 'what' 'is' 'my'? 'total'? spendNoun)
    (categoryFilter period? | period categoryFilter?)?
  ;

savings
  : ('how' 'much' 'money'? ('did' | 'do' | 'have' | 'am')? 'i' ('save' | 'saved' | 'saving')
    | ('show' 'me'?)? 'my'? 'net'? 'savings'
    | 'what' 'is' 'my'? 'net'? 'savings')
    period?
  ;

topSpending
  : ('what' ('is' | 'was')? ('my' | 'the')? ranking spendNoun ('category' | 'on' 'for'? | 'for')?
    | 'what' ('did' | 'do')? 'i' 'spend' 'the'? 'most' 'on'
    | ranking spendNoun 'category'?)
    (period ('on' | 'for')? | ('on' | 'for')? period)?
  ;

comparison
  : 'compare' ('my'? spendNoun)? period ('to' | 'with' | 'and' | versus) period
  | ('did' | 'how' 'much' ('more' | 'less')? 'did') 'i' 'spend' ('more' | 'less')?
    period ('than' | 'compared' 'to') period
  | spendNoun period versus period
  ;

versus : 'versus' | 'vs' '.'? ;
spendVerb : 'spend' | 'spent' | 'spending' ;
spendNoun : 'spend' | 'spending' | 'expenses' ;
ranking : 'highest' | 'top' | 'biggest' ;
categoryFilter : 'on' CATEGORY ;

period
  : ('on' | 'in' | 'for' | 'during')? (ISO_DATE | ISO_MONTH | YEAR | namedDate | relative)
  ;

namedDate
  : MONTH (DAY ORDINAL? ','? YEAR? | YEAR)?
  | DAY ORDINAL? MONTH YEAR?
  ;

relative
  : 'today' | 'yesterday'
  | ('this' | 'last') ('month' | 'year')
  | 'all' 'time'
  ;

punctuation : '?' | '.' ;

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
