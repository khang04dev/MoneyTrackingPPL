// Generated from grammar/MoneyChat.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
const serializedATN = [4,1,54,217,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,1,0,1,0,1,
0,3,0,28,8,0,1,0,3,0,31,8,0,1,0,1,0,1,1,1,1,1,1,3,1,38,8,1,1,1,3,1,41,8,
1,1,1,1,1,1,1,3,1,46,8,1,1,1,1,1,3,1,50,8,1,3,1,52,8,1,1,1,3,1,55,8,1,1,
1,3,1,58,8,1,1,1,1,1,1,1,1,1,3,1,64,8,1,1,1,3,1,67,8,1,1,1,3,1,70,8,1,1,
1,1,1,3,1,74,8,1,1,1,1,1,3,1,78,8,1,3,1,80,8,1,1,2,1,2,1,2,3,2,85,8,2,1,
2,3,2,88,8,2,1,2,1,2,1,2,1,2,3,2,94,8,2,3,2,96,8,2,1,2,3,2,99,8,2,1,2,3,
2,102,8,2,1,2,1,2,1,2,1,2,3,2,108,8,2,1,2,3,2,111,8,2,1,2,3,2,114,8,2,1,
2,3,2,117,8,2,1,3,1,3,3,3,121,8,3,1,3,3,3,124,8,3,1,3,1,3,1,3,1,3,1,3,3,
3,131,8,3,1,3,3,3,134,8,3,1,3,1,3,3,3,138,8,3,1,3,1,3,1,3,3,3,143,8,3,1,
3,1,3,1,3,1,3,1,3,3,3,150,8,3,3,3,152,8,3,1,3,1,3,3,3,156,8,3,1,3,3,3,159,
8,3,1,3,3,3,162,8,3,1,4,1,4,1,5,1,5,1,6,1,6,1,7,1,7,1,7,1,8,3,8,174,8,8,
1,8,1,8,1,8,1,8,1,8,3,8,181,8,8,1,9,1,9,1,9,3,9,186,8,9,1,9,3,9,189,8,9,
1,9,3,9,192,8,9,1,9,3,9,195,8,9,1,9,1,9,3,9,199,8,9,1,9,1,9,3,9,203,8,9,
3,9,205,8,9,1,10,1,10,1,10,1,10,1,10,1,10,3,10,213,8,10,1,11,1,11,1,11,0,
0,12,0,2,4,6,8,10,12,14,16,18,20,22,0,14,1,0,4,6,2,0,4,6,14,14,1,0,15,17,
2,0,13,13,20,20,2,0,10,10,21,21,1,0,4,5,1,0,23,24,2,0,25,25,27,28,2,0,25,
25,28,29,1,0,30,32,2,0,23,24,33,34,1,0,38,39,1,0,40,41,1,0,44,45,264,0,27,
1,0,0,0,2,69,1,0,0,0,4,113,1,0,0,0,6,151,1,0,0,0,8,163,1,0,0,0,10,165,1,
0,0,0,12,167,1,0,0,0,14,169,1,0,0,0,16,173,1,0,0,0,18,204,1,0,0,0,20,212,
1,0,0,0,22,214,1,0,0,0,24,28,3,2,1,0,25,28,3,4,2,0,26,28,3,6,3,0,27,24,1,
0,0,0,27,25,1,0,0,0,27,26,1,0,0,0,28,30,1,0,0,0,29,31,3,22,11,0,30,29,1,
0,0,0,30,31,1,0,0,0,31,32,1,0,0,0,32,33,5,0,0,1,33,1,1,0,0,0,34,35,5,1,0,
0,35,37,5,2,0,0,36,38,5,3,0,0,37,36,1,0,0,0,37,38,1,0,0,0,38,40,1,0,0,0,
39,41,7,0,0,0,40,39,1,0,0,0,40,41,1,0,0,0,41,42,1,0,0,0,42,43,5,7,0,0,43,
45,3,8,4,0,44,46,5,3,0,0,45,44,1,0,0,0,45,46,1,0,0,0,46,70,1,0,0,0,47,49,
5,8,0,0,48,50,5,9,0,0,49,48,1,0,0,0,49,50,1,0,0,0,50,52,1,0,0,0,51,47,1,
0,0,0,51,52,1,0,0,0,52,54,1,0,0,0,53,55,5,10,0,0,54,53,1,0,0,0,54,55,1,0,
0,0,55,57,1,0,0,0,56,58,5,11,0,0,57,56,1,0,0,0,57,58,1,0,0,0,58,59,1,0,0,
0,59,70,3,10,5,0,60,61,5,12,0,0,61,63,5,13,0,0,62,64,5,10,0,0,63,62,1,0,
0,0,63,64,1,0,0,0,64,66,1,0,0,0,65,67,5,11,0,0,66,65,1,0,0,0,66,67,1,0,0,
0,67,68,1,0,0,0,68,70,3,10,5,0,69,34,1,0,0,0,69,51,1,0,0,0,69,60,1,0,0,0,
70,79,1,0,0,0,71,73,3,14,7,0,72,74,3,16,8,0,73,72,1,0,0,0,73,74,1,0,0,0,
74,80,1,0,0,0,75,77,3,16,8,0,76,78,3,14,7,0,77,76,1,0,0,0,77,78,1,0,0,0,
78,80,1,0,0,0,79,71,1,0,0,0,79,75,1,0,0,0,79,80,1,0,0,0,80,3,1,0,0,0,81,
82,5,1,0,0,82,84,5,2,0,0,83,85,5,3,0,0,84,83,1,0,0,0,84,85,1,0,0,0,85,87,
1,0,0,0,86,88,7,1,0,0,87,86,1,0,0,0,87,88,1,0,0,0,88,89,1,0,0,0,89,90,5,
7,0,0,90,114,7,2,0,0,91,93,5,8,0,0,92,94,5,9,0,0,93,92,1,0,0,0,93,94,1,0,
0,0,94,96,1,0,0,0,95,91,1,0,0,0,95,96,1,0,0,0,96,98,1,0,0,0,97,99,5,10,0,
0,98,97,1,0,0,0,98,99,1,0,0,0,99,101,1,0,0,0,100,102,5,18,0,0,101,100,1,
0,0,0,101,102,1,0,0,0,102,103,1,0,0,0,103,114,5,19,0,0,104,105,5,12,0,0,
105,107,5,13,0,0,106,108,5,10,0,0,107,106,1,0,0,0,107,108,1,0,0,0,108,110,
1,0,0,0,109,111,5,18,0,0,110,109,1,0,0,0,110,111,1,0,0,0,111,112,1,0,0,0,
112,114,5,19,0,0,113,81,1,0,0,0,113,95,1,0,0,0,113,104,1,0,0,0,114,116,1,
0,0,0,115,117,3,16,8,0,116,115,1,0,0,0,116,117,1,0,0,0,117,5,1,0,0,0,118,
120,5,12,0,0,119,121,7,3,0,0,120,119,1,0,0,0,120,121,1,0,0,0,121,123,1,0,
0,0,122,124,7,4,0,0,123,122,1,0,0,0,123,124,1,0,0,0,124,125,1,0,0,0,125,
126,3,12,6,0,126,133,3,10,5,0,127,134,5,22,0,0,128,130,5,23,0,0,129,131,
5,24,0,0,130,129,1,0,0,0,130,131,1,0,0,0,131,134,1,0,0,0,132,134,5,24,0,
0,133,127,1,0,0,0,133,128,1,0,0,0,133,132,1,0,0,0,133,134,1,0,0,0,134,152,
1,0,0,0,135,137,5,12,0,0,136,138,7,5,0,0,137,136,1,0,0,0,137,138,1,0,0,0,
138,139,1,0,0,0,139,140,5,7,0,0,140,142,5,25,0,0,141,143,5,21,0,0,142,141,
1,0,0,0,142,143,1,0,0,0,143,144,1,0,0,0,144,145,5,26,0,0,145,152,5,23,0,
0,146,147,3,12,6,0,147,149,3,10,5,0,148,150,5,22,0,0,149,148,1,0,0,0,149,
150,1,0,0,0,150,152,1,0,0,0,151,118,1,0,0,0,151,135,1,0,0,0,151,146,1,0,
0,0,152,161,1,0,0,0,153,155,3,16,8,0,154,156,7,6,0,0,155,154,1,0,0,0,155,
156,1,0,0,0,156,162,1,0,0,0,157,159,7,6,0,0,158,157,1,0,0,0,158,159,1,0,
0,0,159,160,1,0,0,0,160,162,3,16,8,0,161,153,1,0,0,0,161,158,1,0,0,0,161,
162,1,0,0,0,162,7,1,0,0,0,163,164,7,7,0,0,164,9,1,0,0,0,165,166,7,8,0,0,
166,11,1,0,0,0,167,168,7,9,0,0,168,13,1,0,0,0,169,170,5,23,0,0,170,171,5,
46,0,0,171,15,1,0,0,0,172,174,7,10,0,0,173,172,1,0,0,0,173,174,1,0,0,0,174,
180,1,0,0,0,175,181,5,48,0,0,176,181,5,49,0,0,177,181,5,50,0,0,178,181,3,
18,9,0,179,181,3,20,10,0,180,175,1,0,0,0,180,176,1,0,0,0,180,177,1,0,0,0,
180,178,1,0,0,0,180,179,1,0,0,0,181,17,1,0,0,0,182,194,5,47,0,0,183,185,
5,51,0,0,184,186,5,52,0,0,185,184,1,0,0,0,185,186,1,0,0,0,186,188,1,0,0,
0,187,189,5,35,0,0,188,187,1,0,0,0,188,189,1,0,0,0,189,191,1,0,0,0,190,192,
5,50,0,0,191,190,1,0,0,0,191,192,1,0,0,0,192,195,1,0,0,0,193,195,5,50,0,
0,194,183,1,0,0,0,194,193,1,0,0,0,194,195,1,0,0,0,195,205,1,0,0,0,196,198,
5,51,0,0,197,199,5,52,0,0,198,197,1,0,0,0,198,199,1,0,0,0,199,200,1,0,0,
0,200,202,5,47,0,0,201,203,5,50,0,0,202,201,1,0,0,0,202,203,1,0,0,0,203,
205,1,0,0,0,204,182,1,0,0,0,204,196,1,0,0,0,205,19,1,0,0,0,206,213,5,36,
0,0,207,213,5,37,0,0,208,209,7,11,0,0,209,213,7,12,0,0,210,211,5,42,0,0,
211,213,5,43,0,0,212,206,1,0,0,0,212,207,1,0,0,0,212,208,1,0,0,0,212,210,
1,0,0,0,213,21,1,0,0,0,214,215,7,13,0,0,215,23,1,0,0,0,46,27,30,37,40,45,
49,51,54,57,63,66,69,73,77,79,84,87,93,95,98,101,107,110,113,116,120,123,
130,133,137,142,149,151,155,158,161,173,180,185,188,191,194,198,202,204,
212];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class MoneyChatParser extends antlr4.Parser {

    static grammarFileName = "MoneyChat.g4";
    static literalNames = [ null, "'how'", "'much'", "'money'", "'did'", 
                            "'do'", "'have'", "'i'", "'show'", "'me'", "'my'", 
                            "'total'", "'what'", "'is'", "'am'", "'save'", 
                            "'saved'", "'saving'", "'net'", "'savings'", 
                            "'was'", "'the'", "'category'", "'on'", "'for'", 
                            "'spend'", "'most'", "'spent'", "'spending'", 
                            "'expenses'", "'highest'", "'top'", "'biggest'", 
                            "'in'", "'during'", "','", "'today'", "'yesterday'", 
                            "'this'", "'last'", "'month'", "'year'", "'all'", 
                            "'time'", "'?'", "'.'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, "CATEGORY", 
                             "MONTH", "ISO_DATE", "ISO_MONTH", "YEAR", "DAY", 
                             "ORDINAL", "WORD", "WS" ];
    static ruleNames = [ "question", "spending", "savings", "topSpending", 
                         "spendVerb", "spendNoun", "ranking", "categoryFilter", 
                         "period", "namedDate", "relative", "punctuation" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = MoneyChatParser.ruleNames;
        this.literalNames = MoneyChatParser.literalNames;
        this.symbolicNames = MoneyChatParser.symbolicNames;
    }



	question() {
	    let localctx = new QuestionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, MoneyChatParser.RULE_question);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 27;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,0,this._ctx);
	        switch(la_) {
	        case 1:
	            this.state = 24;
	            this.spending();
	            break;

	        case 2:
	            this.state = 25;
	            this.savings();
	            break;

	        case 3:
	            this.state = 26;
	            this.topSpending();
	            break;

	        }
	        this.state = 30;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===44 || _la===45) {
	            this.state = 29;
	            this.punctuation();
	        }

	        this.state = 32;
	        this.match(MoneyChatParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	spending() {
	    let localctx = new SpendingContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, MoneyChatParser.RULE_spending);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 69;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 1:
	            this.state = 34;
	            this.match(MoneyChatParser.T__0);
	            this.state = 35;
	            this.match(MoneyChatParser.T__1);
	            this.state = 37;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===3) {
	                this.state = 36;
	                this.match(MoneyChatParser.T__2);
	            }

	            this.state = 40;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if((((_la) & ~0x1f) === 0 && ((1 << _la) & 112) !== 0)) {
	                this.state = 39;
	                _la = this._input.LA(1);
	                if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 112) !== 0))) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }

	            this.state = 42;
	            this.match(MoneyChatParser.T__6);
	            this.state = 43;
	            this.spendVerb();
	            this.state = 45;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===3) {
	                this.state = 44;
	                this.match(MoneyChatParser.T__2);
	            }

	            break;
	        case 8:
	        case 10:
	        case 11:
	        case 25:
	        case 28:
	        case 29:
	            this.state = 51;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===8) {
	                this.state = 47;
	                this.match(MoneyChatParser.T__7);
	                this.state = 49;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	                if(_la===9) {
	                    this.state = 48;
	                    this.match(MoneyChatParser.T__8);
	                }

	            }

	            this.state = 54;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===10) {
	                this.state = 53;
	                this.match(MoneyChatParser.T__9);
	            }

	            this.state = 57;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===11) {
	                this.state = 56;
	                this.match(MoneyChatParser.T__10);
	            }

	            this.state = 59;
	            this.spendNoun();
	            break;
	        case 12:
	            this.state = 60;
	            this.match(MoneyChatParser.T__11);
	            this.state = 61;
	            this.match(MoneyChatParser.T__12);
	            this.state = 63;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===10) {
	                this.state = 62;
	                this.match(MoneyChatParser.T__9);
	            }

	            this.state = 66;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===11) {
	                this.state = 65;
	                this.match(MoneyChatParser.T__10);
	            }

	            this.state = 68;
	            this.spendNoun();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	        this.state = 79;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,14,this._ctx);
	        if(la_===1) {
	            this.state = 71;
	            this.categoryFilter();
	            this.state = 73;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(((((_la - 23)) & ~0x1f) === 0 && ((1 << (_la - 23)) & 520743939) !== 0)) {
	                this.state = 72;
	                this.period();
	            }


	        } else if(la_===2) {
	            this.state = 75;
	            this.period();
	            this.state = 77;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===23) {
	                this.state = 76;
	                this.categoryFilter();
	            }


	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	savings() {
	    let localctx = new SavingsContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, MoneyChatParser.RULE_savings);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 113;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 1:
	            this.state = 81;
	            this.match(MoneyChatParser.T__0);
	            this.state = 82;
	            this.match(MoneyChatParser.T__1);
	            this.state = 84;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===3) {
	                this.state = 83;
	                this.match(MoneyChatParser.T__2);
	            }

	            this.state = 87;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if((((_la) & ~0x1f) === 0 && ((1 << _la) & 16496) !== 0)) {
	                this.state = 86;
	                _la = this._input.LA(1);
	                if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 16496) !== 0))) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }

	            this.state = 89;
	            this.match(MoneyChatParser.T__6);
	            this.state = 90;
	            _la = this._input.LA(1);
	            if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 229376) !== 0))) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            break;
	        case 8:
	        case 10:
	        case 18:
	        case 19:
	            this.state = 95;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===8) {
	                this.state = 91;
	                this.match(MoneyChatParser.T__7);
	                this.state = 93;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	                if(_la===9) {
	                    this.state = 92;
	                    this.match(MoneyChatParser.T__8);
	                }

	            }

	            this.state = 98;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===10) {
	                this.state = 97;
	                this.match(MoneyChatParser.T__9);
	            }

	            this.state = 101;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===18) {
	                this.state = 100;
	                this.match(MoneyChatParser.T__17);
	            }

	            this.state = 103;
	            this.match(MoneyChatParser.T__18);
	            break;
	        case 12:
	            this.state = 104;
	            this.match(MoneyChatParser.T__11);
	            this.state = 105;
	            this.match(MoneyChatParser.T__12);
	            this.state = 107;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===10) {
	                this.state = 106;
	                this.match(MoneyChatParser.T__9);
	            }

	            this.state = 110;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===18) {
	                this.state = 109;
	                this.match(MoneyChatParser.T__17);
	            }

	            this.state = 112;
	            this.match(MoneyChatParser.T__18);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	        this.state = 116;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 23)) & ~0x1f) === 0 && ((1 << (_la - 23)) & 520743939) !== 0)) {
	            this.state = 115;
	            this.period();
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	topSpending() {
	    let localctx = new TopSpendingContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, MoneyChatParser.RULE_topSpending);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 151;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,32,this._ctx);
	        switch(la_) {
	        case 1:
	            this.state = 118;
	            this.match(MoneyChatParser.T__11);
	            this.state = 120;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===13 || _la===20) {
	                this.state = 119;
	                _la = this._input.LA(1);
	                if(!(_la===13 || _la===20)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }

	            this.state = 123;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===10 || _la===21) {
	                this.state = 122;
	                _la = this._input.LA(1);
	                if(!(_la===10 || _la===21)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }

	            this.state = 125;
	            this.ranking();
	            this.state = 126;
	            this.spendNoun();
	            this.state = 133;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,28,this._ctx);
	            if(la_===1) {
	                this.state = 127;
	                this.match(MoneyChatParser.T__21);

	            } else if(la_===2) {
	                this.state = 128;
	                this.match(MoneyChatParser.T__22);
	                this.state = 130;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,27,this._ctx);
	                if(la_===1) {
	                    this.state = 129;
	                    this.match(MoneyChatParser.T__23);

	                }

	            } else if(la_===3) {
	                this.state = 132;
	                this.match(MoneyChatParser.T__23);

	            }
	            break;

	        case 2:
	            this.state = 135;
	            this.match(MoneyChatParser.T__11);
	            this.state = 137;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===4 || _la===5) {
	                this.state = 136;
	                _la = this._input.LA(1);
	                if(!(_la===4 || _la===5)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }

	            this.state = 139;
	            this.match(MoneyChatParser.T__6);
	            this.state = 140;
	            this.match(MoneyChatParser.T__24);
	            this.state = 142;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===21) {
	                this.state = 141;
	                this.match(MoneyChatParser.T__20);
	            }

	            this.state = 144;
	            this.match(MoneyChatParser.T__25);
	            this.state = 145;
	            this.match(MoneyChatParser.T__22);
	            break;

	        case 3:
	            this.state = 146;
	            this.ranking();
	            this.state = 147;
	            this.spendNoun();
	            this.state = 149;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===22) {
	                this.state = 148;
	                this.match(MoneyChatParser.T__21);
	            }

	            break;

	        }
	        this.state = 161;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,35,this._ctx);
	        if(la_===1) {
	            this.state = 153;
	            this.period();
	            this.state = 155;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===23 || _la===24) {
	                this.state = 154;
	                _la = this._input.LA(1);
	                if(!(_la===23 || _la===24)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }


	        } else if(la_===2) {
	            this.state = 158;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,34,this._ctx);
	            if(la_===1) {
	                this.state = 157;
	                _la = this._input.LA(1);
	                if(!(_la===23 || _la===24)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }

	            }
	            this.state = 160;
	            this.period();

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	spendVerb() {
	    let localctx = new SpendVerbContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, MoneyChatParser.RULE_spendVerb);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 163;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 436207616) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	spendNoun() {
	    let localctx = new SpendNounContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, MoneyChatParser.RULE_spendNoun);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 165;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 838860800) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	ranking() {
	    let localctx = new RankingContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, MoneyChatParser.RULE_ranking);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 167;
	        _la = this._input.LA(1);
	        if(!(((((_la - 30)) & ~0x1f) === 0 && ((1 << (_la - 30)) & 7) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	categoryFilter() {
	    let localctx = new CategoryFilterContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, MoneyChatParser.RULE_categoryFilter);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 169;
	        this.match(MoneyChatParser.T__22);
	        this.state = 170;
	        this.match(MoneyChatParser.CATEGORY);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	period() {
	    let localctx = new PeriodContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, MoneyChatParser.RULE_period);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 173;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 23)) & ~0x1f) === 0 && ((1 << (_la - 23)) & 3075) !== 0)) {
	            this.state = 172;
	            _la = this._input.LA(1);
	            if(!(((((_la - 23)) & ~0x1f) === 0 && ((1 << (_la - 23)) & 3075) !== 0))) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	        }

	        this.state = 180;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 48:
	            this.state = 175;
	            this.match(MoneyChatParser.ISO_DATE);
	            break;
	        case 49:
	            this.state = 176;
	            this.match(MoneyChatParser.ISO_MONTH);
	            break;
	        case 50:
	            this.state = 177;
	            this.match(MoneyChatParser.YEAR);
	            break;
	        case 47:
	        case 51:
	            this.state = 178;
	            this.namedDate();
	            break;
	        case 36:
	        case 37:
	        case 38:
	        case 39:
	        case 42:
	            this.state = 179;
	            this.relative();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	namedDate() {
	    let localctx = new NamedDateContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, MoneyChatParser.RULE_namedDate);
	    var _la = 0;
	    try {
	        this.state = 204;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 47:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 182;
	            this.match(MoneyChatParser.MONTH);
	            this.state = 194;
	            this._errHandler.sync(this);
	            switch (this._input.LA(1)) {
	            case 51:
	            	this.state = 183;
	            	this.match(MoneyChatParser.DAY);
	            	this.state = 185;
	            	this._errHandler.sync(this);
	            	_la = this._input.LA(1);
	            	if(_la===52) {
	            	    this.state = 184;
	            	    this.match(MoneyChatParser.ORDINAL);
	            	}

	            	this.state = 188;
	            	this._errHandler.sync(this);
	            	_la = this._input.LA(1);
	            	if(_la===35) {
	            	    this.state = 187;
	            	    this.match(MoneyChatParser.T__34);
	            	}

	            	this.state = 191;
	            	this._errHandler.sync(this);
	            	_la = this._input.LA(1);
	            	if(_la===50) {
	            	    this.state = 190;
	            	    this.match(MoneyChatParser.YEAR);
	            	}

	            	break;
	            case 50:
	            	this.state = 193;
	            	this.match(MoneyChatParser.YEAR);
	            	break;
	            case -1:
	            case 23:
	            case 24:
	            case 44:
	            case 45:
	            	break;
	            default:
	            	break;
	            }
	            break;
	        case 51:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 196;
	            this.match(MoneyChatParser.DAY);
	            this.state = 198;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===52) {
	                this.state = 197;
	                this.match(MoneyChatParser.ORDINAL);
	            }

	            this.state = 200;
	            this.match(MoneyChatParser.MONTH);
	            this.state = 202;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===50) {
	                this.state = 201;
	                this.match(MoneyChatParser.YEAR);
	            }

	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	relative() {
	    let localctx = new RelativeContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, MoneyChatParser.RULE_relative);
	    var _la = 0;
	    try {
	        this.state = 212;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 36:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 206;
	            this.match(MoneyChatParser.T__35);
	            break;
	        case 37:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 207;
	            this.match(MoneyChatParser.T__36);
	            break;
	        case 38:
	        case 39:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 208;
	            _la = this._input.LA(1);
	            if(!(_la===38 || _la===39)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 209;
	            _la = this._input.LA(1);
	            if(!(_la===40 || _la===41)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            break;
	        case 42:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 210;
	            this.match(MoneyChatParser.T__41);
	            this.state = 211;
	            this.match(MoneyChatParser.T__42);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	punctuation() {
	    let localctx = new PunctuationContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, MoneyChatParser.RULE_punctuation);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 214;
	        _la = this._input.LA(1);
	        if(!(_la===44 || _la===45)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

MoneyChatParser.EOF = antlr4.Token.EOF;
MoneyChatParser.T__0 = 1;
MoneyChatParser.T__1 = 2;
MoneyChatParser.T__2 = 3;
MoneyChatParser.T__3 = 4;
MoneyChatParser.T__4 = 5;
MoneyChatParser.T__5 = 6;
MoneyChatParser.T__6 = 7;
MoneyChatParser.T__7 = 8;
MoneyChatParser.T__8 = 9;
MoneyChatParser.T__9 = 10;
MoneyChatParser.T__10 = 11;
MoneyChatParser.T__11 = 12;
MoneyChatParser.T__12 = 13;
MoneyChatParser.T__13 = 14;
MoneyChatParser.T__14 = 15;
MoneyChatParser.T__15 = 16;
MoneyChatParser.T__16 = 17;
MoneyChatParser.T__17 = 18;
MoneyChatParser.T__18 = 19;
MoneyChatParser.T__19 = 20;
MoneyChatParser.T__20 = 21;
MoneyChatParser.T__21 = 22;
MoneyChatParser.T__22 = 23;
MoneyChatParser.T__23 = 24;
MoneyChatParser.T__24 = 25;
MoneyChatParser.T__25 = 26;
MoneyChatParser.T__26 = 27;
MoneyChatParser.T__27 = 28;
MoneyChatParser.T__28 = 29;
MoneyChatParser.T__29 = 30;
MoneyChatParser.T__30 = 31;
MoneyChatParser.T__31 = 32;
MoneyChatParser.T__32 = 33;
MoneyChatParser.T__33 = 34;
MoneyChatParser.T__34 = 35;
MoneyChatParser.T__35 = 36;
MoneyChatParser.T__36 = 37;
MoneyChatParser.T__37 = 38;
MoneyChatParser.T__38 = 39;
MoneyChatParser.T__39 = 40;
MoneyChatParser.T__40 = 41;
MoneyChatParser.T__41 = 42;
MoneyChatParser.T__42 = 43;
MoneyChatParser.T__43 = 44;
MoneyChatParser.T__44 = 45;
MoneyChatParser.CATEGORY = 46;
MoneyChatParser.MONTH = 47;
MoneyChatParser.ISO_DATE = 48;
MoneyChatParser.ISO_MONTH = 49;
MoneyChatParser.YEAR = 50;
MoneyChatParser.DAY = 51;
MoneyChatParser.ORDINAL = 52;
MoneyChatParser.WORD = 53;
MoneyChatParser.WS = 54;

MoneyChatParser.RULE_question = 0;
MoneyChatParser.RULE_spending = 1;
MoneyChatParser.RULE_savings = 2;
MoneyChatParser.RULE_topSpending = 3;
MoneyChatParser.RULE_spendVerb = 4;
MoneyChatParser.RULE_spendNoun = 5;
MoneyChatParser.RULE_ranking = 6;
MoneyChatParser.RULE_categoryFilter = 7;
MoneyChatParser.RULE_period = 8;
MoneyChatParser.RULE_namedDate = 9;
MoneyChatParser.RULE_relative = 10;
MoneyChatParser.RULE_punctuation = 11;

class QuestionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_question;
    }

	EOF() {
	    return this.getToken(MoneyChatParser.EOF, 0);
	};

	spending() {
	    return this.getTypedRuleContext(SpendingContext,0);
	};

	savings() {
	    return this.getTypedRuleContext(SavingsContext,0);
	};

	topSpending() {
	    return this.getTypedRuleContext(TopSpendingContext,0);
	};

	punctuation() {
	    return this.getTypedRuleContext(PunctuationContext,0);
	};


}



class SpendingContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_spending;
    }

	spendVerb() {
	    return this.getTypedRuleContext(SpendVerbContext,0);
	};

	spendNoun() {
	    return this.getTypedRuleContext(SpendNounContext,0);
	};

	categoryFilter() {
	    return this.getTypedRuleContext(CategoryFilterContext,0);
	};

	period() {
	    return this.getTypedRuleContext(PeriodContext,0);
	};


}



class SavingsContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_savings;
    }

	period() {
	    return this.getTypedRuleContext(PeriodContext,0);
	};


}



class TopSpendingContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_topSpending;
    }

	ranking() {
	    return this.getTypedRuleContext(RankingContext,0);
	};

	spendNoun() {
	    return this.getTypedRuleContext(SpendNounContext,0);
	};

	period() {
	    return this.getTypedRuleContext(PeriodContext,0);
	};


}



class SpendVerbContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_spendVerb;
    }



}



class SpendNounContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_spendNoun;
    }



}



class RankingContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_ranking;
    }



}



class CategoryFilterContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_categoryFilter;
    }

	CATEGORY() {
	    return this.getToken(MoneyChatParser.CATEGORY, 0);
	};


}



class PeriodContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_period;
    }

	ISO_DATE() {
	    return this.getToken(MoneyChatParser.ISO_DATE, 0);
	};

	ISO_MONTH() {
	    return this.getToken(MoneyChatParser.ISO_MONTH, 0);
	};

	YEAR() {
	    return this.getToken(MoneyChatParser.YEAR, 0);
	};

	namedDate() {
	    return this.getTypedRuleContext(NamedDateContext,0);
	};

	relative() {
	    return this.getTypedRuleContext(RelativeContext,0);
	};


}



class NamedDateContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_namedDate;
    }

	MONTH() {
	    return this.getToken(MoneyChatParser.MONTH, 0);
	};

	DAY() {
	    return this.getToken(MoneyChatParser.DAY, 0);
	};

	YEAR() {
	    return this.getToken(MoneyChatParser.YEAR, 0);
	};

	ORDINAL() {
	    return this.getToken(MoneyChatParser.ORDINAL, 0);
	};


}



class RelativeContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_relative;
    }



}



class PunctuationContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_punctuation;
    }



}




MoneyChatParser.QuestionContext = QuestionContext; 
MoneyChatParser.SpendingContext = SpendingContext; 
MoneyChatParser.SavingsContext = SavingsContext; 
MoneyChatParser.TopSpendingContext = TopSpendingContext; 
MoneyChatParser.SpendVerbContext = SpendVerbContext; 
MoneyChatParser.SpendNounContext = SpendNounContext; 
MoneyChatParser.RankingContext = RankingContext; 
MoneyChatParser.CategoryFilterContext = CategoryFilterContext; 
MoneyChatParser.PeriodContext = PeriodContext; 
MoneyChatParser.NamedDateContext = NamedDateContext; 
MoneyChatParser.RelativeContext = RelativeContext; 
MoneyChatParser.PunctuationContext = PunctuationContext; 
