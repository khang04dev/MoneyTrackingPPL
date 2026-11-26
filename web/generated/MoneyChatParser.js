// Generated from grammar/MoneyChatParser.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
const serializedATN = [4,1,64,274,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,1,0,1,0,1,0,1,0,3,0,33,8,0,1,0,3,0,36,8,0,1,0,1,0,1,1,1,1,1,1,
3,1,43,8,1,1,1,3,1,46,8,1,1,1,1,1,1,1,3,1,51,8,1,1,1,1,1,3,1,55,8,1,3,1,
57,8,1,1,1,3,1,60,8,1,1,1,3,1,63,8,1,1,1,1,1,1,1,1,1,3,1,69,8,1,1,1,3,1,
72,8,1,1,1,3,1,75,8,1,1,1,1,1,3,1,79,8,1,1,1,1,1,3,1,83,8,1,3,1,85,8,1,1,
2,1,2,1,2,3,2,90,8,2,1,2,3,2,93,8,2,1,2,1,2,1,2,1,2,3,2,99,8,2,3,2,101,8,
2,1,2,3,2,104,8,2,1,2,3,2,107,8,2,1,2,1,2,1,2,1,2,3,2,113,8,2,1,2,3,2,116,
8,2,1,2,3,2,119,8,2,1,2,3,2,122,8,2,1,3,1,3,3,3,126,8,3,1,3,3,3,129,8,3,
1,3,1,3,1,3,1,3,1,3,3,3,136,8,3,1,3,3,3,139,8,3,1,3,1,3,3,3,143,8,3,1,3,
1,3,1,3,3,3,148,8,3,1,3,1,3,1,3,1,3,1,3,3,3,155,8,3,3,3,157,8,3,1,3,1,3,
3,3,161,8,3,1,3,3,3,164,8,3,1,3,3,3,167,8,3,1,4,1,4,3,4,171,8,4,1,4,3,4,
174,8,4,1,4,1,4,1,4,1,4,1,4,3,4,181,8,4,1,4,1,4,1,4,1,4,1,4,1,4,3,4,189,
8,4,1,4,3,4,192,8,4,1,4,1,4,1,4,3,4,197,8,4,1,4,1,4,1,4,1,4,3,4,203,8,4,
1,4,1,4,1,4,1,4,1,4,1,4,1,4,3,4,212,8,4,1,5,1,5,1,5,3,5,217,8,5,3,5,219,
8,5,1,6,1,6,1,7,1,7,1,8,1,8,1,9,1,9,1,9,1,10,3,10,231,8,10,1,10,1,10,1,10,
1,10,1,10,3,10,238,8,10,1,11,1,11,1,11,3,11,243,8,11,1,11,3,11,246,8,11,
1,11,3,11,249,8,11,1,11,3,11,252,8,11,1,11,1,11,3,11,256,8,11,1,11,1,11,
3,11,260,8,11,3,11,262,8,11,1,12,1,12,1,12,1,12,1,12,1,12,3,12,270,8,12,
1,13,1,13,1,13,0,0,14,0,2,4,6,8,10,12,14,16,18,20,22,24,26,0,15,1,0,4,6,
2,0,4,6,14,14,1,0,15,17,2,0,13,13,20,20,2,0,10,10,21,21,1,0,4,5,1,0,23,24,
1,0,31,32,2,0,25,25,37,38,2,0,25,25,38,39,1,0,40,42,2,0,23,24,43,44,1,0,
47,48,1,0,49,50,1,0,53,54,333,0,32,1,0,0,0,2,74,1,0,0,0,4,118,1,0,0,0,6,
156,1,0,0,0,8,211,1,0,0,0,10,218,1,0,0,0,12,220,1,0,0,0,14,222,1,0,0,0,16,
224,1,0,0,0,18,226,1,0,0,0,20,230,1,0,0,0,22,261,1,0,0,0,24,269,1,0,0,0,
26,271,1,0,0,0,28,33,3,2,1,0,29,33,3,4,2,0,30,33,3,6,3,0,31,33,3,8,4,0,32,
28,1,0,0,0,32,29,1,0,0,0,32,30,1,0,0,0,32,31,1,0,0,0,33,35,1,0,0,0,34,36,
3,26,13,0,35,34,1,0,0,0,35,36,1,0,0,0,36,37,1,0,0,0,37,38,5,0,0,1,38,1,1,
0,0,0,39,40,5,1,0,0,40,42,5,2,0,0,41,43,5,3,0,0,42,41,1,0,0,0,42,43,1,0,
0,0,43,45,1,0,0,0,44,46,7,0,0,0,45,44,1,0,0,0,45,46,1,0,0,0,46,47,1,0,0,
0,47,48,5,7,0,0,48,50,3,12,6,0,49,51,5,3,0,0,50,49,1,0,0,0,50,51,1,0,0,0,
51,75,1,0,0,0,52,54,5,8,0,0,53,55,5,9,0,0,54,53,1,0,0,0,54,55,1,0,0,0,55,
57,1,0,0,0,56,52,1,0,0,0,56,57,1,0,0,0,57,59,1,0,0,0,58,60,5,10,0,0,59,58,
1,0,0,0,59,60,1,0,0,0,60,62,1,0,0,0,61,63,5,11,0,0,62,61,1,0,0,0,62,63,1,
0,0,0,63,64,1,0,0,0,64,75,3,14,7,0,65,66,5,12,0,0,66,68,5,13,0,0,67,69,5,
10,0,0,68,67,1,0,0,0,68,69,1,0,0,0,69,71,1,0,0,0,70,72,5,11,0,0,71,70,1,
0,0,0,71,72,1,0,0,0,72,73,1,0,0,0,73,75,3,14,7,0,74,39,1,0,0,0,74,56,1,0,
0,0,74,65,1,0,0,0,75,84,1,0,0,0,76,78,3,18,9,0,77,79,3,20,10,0,78,77,1,0,
0,0,78,79,1,0,0,0,79,85,1,0,0,0,80,82,3,20,10,0,81,83,3,18,9,0,82,81,1,0,
0,0,82,83,1,0,0,0,83,85,1,0,0,0,84,76,1,0,0,0,84,80,1,0,0,0,84,85,1,0,0,
0,85,3,1,0,0,0,86,87,5,1,0,0,87,89,5,2,0,0,88,90,5,3,0,0,89,88,1,0,0,0,89,
90,1,0,0,0,90,92,1,0,0,0,91,93,7,1,0,0,92,91,1,0,0,0,92,93,1,0,0,0,93,94,
1,0,0,0,94,95,5,7,0,0,95,119,7,2,0,0,96,98,5,8,0,0,97,99,5,9,0,0,98,97,1,
0,0,0,98,99,1,0,0,0,99,101,1,0,0,0,100,96,1,0,0,0,100,101,1,0,0,0,101,103,
1,0,0,0,102,104,5,10,0,0,103,102,1,0,0,0,103,104,1,0,0,0,104,106,1,0,0,0,
105,107,5,18,0,0,106,105,1,0,0,0,106,107,1,0,0,0,107,108,1,0,0,0,108,119,
5,19,0,0,109,110,5,12,0,0,110,112,5,13,0,0,111,113,5,10,0,0,112,111,1,0,
0,0,112,113,1,0,0,0,113,115,1,0,0,0,114,116,5,18,0,0,115,114,1,0,0,0,115,
116,1,0,0,0,116,117,1,0,0,0,117,119,5,19,0,0,118,86,1,0,0,0,118,100,1,0,
0,0,118,109,1,0,0,0,119,121,1,0,0,0,120,122,3,20,10,0,121,120,1,0,0,0,121,
122,1,0,0,0,122,5,1,0,0,0,123,125,5,12,0,0,124,126,7,3,0,0,125,124,1,0,0,
0,125,126,1,0,0,0,126,128,1,0,0,0,127,129,7,4,0,0,128,127,1,0,0,0,128,129,
1,0,0,0,129,130,1,0,0,0,130,131,3,16,8,0,131,138,3,14,7,0,132,139,5,22,0,
0,133,135,5,23,0,0,134,136,5,24,0,0,135,134,1,0,0,0,135,136,1,0,0,0,136,
139,1,0,0,0,137,139,5,24,0,0,138,132,1,0,0,0,138,133,1,0,0,0,138,137,1,0,
0,0,138,139,1,0,0,0,139,157,1,0,0,0,140,142,5,12,0,0,141,143,7,5,0,0,142,
141,1,0,0,0,142,143,1,0,0,0,143,144,1,0,0,0,144,145,5,7,0,0,145,147,5,25,
0,0,146,148,5,21,0,0,147,146,1,0,0,0,147,148,1,0,0,0,148,149,1,0,0,0,149,
150,5,26,0,0,150,157,5,23,0,0,151,152,3,16,8,0,152,154,3,14,7,0,153,155,
5,22,0,0,154,153,1,0,0,0,154,155,1,0,0,0,155,157,1,0,0,0,156,123,1,0,0,0,
156,140,1,0,0,0,156,151,1,0,0,0,157,166,1,0,0,0,158,160,3,20,10,0,159,161,
7,6,0,0,160,159,1,0,0,0,160,161,1,0,0,0,161,167,1,0,0,0,162,164,7,6,0,0,
163,162,1,0,0,0,163,164,1,0,0,0,164,165,1,0,0,0,165,167,3,20,10,0,166,158,
1,0,0,0,166,163,1,0,0,0,166,167,1,0,0,0,167,7,1,0,0,0,168,173,5,27,0,0,169,
171,5,10,0,0,170,169,1,0,0,0,170,171,1,0,0,0,171,172,1,0,0,0,172,174,3,14,
7,0,173,170,1,0,0,0,173,174,1,0,0,0,174,175,1,0,0,0,175,180,3,20,10,0,176,
181,5,28,0,0,177,181,5,29,0,0,178,181,5,30,0,0,179,181,3,10,5,0,180,176,
1,0,0,0,180,177,1,0,0,0,180,178,1,0,0,0,180,179,1,0,0,0,181,182,1,0,0,0,
182,183,3,20,10,0,183,212,1,0,0,0,184,192,5,4,0,0,185,186,5,1,0,0,186,188,
5,2,0,0,187,189,7,7,0,0,188,187,1,0,0,0,188,189,1,0,0,0,189,190,1,0,0,0,
190,192,5,4,0,0,191,184,1,0,0,0,191,185,1,0,0,0,192,193,1,0,0,0,193,194,
5,7,0,0,194,196,5,25,0,0,195,197,7,7,0,0,196,195,1,0,0,0,196,197,1,0,0,0,
197,198,1,0,0,0,198,202,3,20,10,0,199,203,5,33,0,0,200,201,5,34,0,0,201,
203,5,28,0,0,202,199,1,0,0,0,202,200,1,0,0,0,203,204,1,0,0,0,204,205,3,20,
10,0,205,212,1,0,0,0,206,207,3,14,7,0,207,208,3,20,10,0,208,209,3,10,5,0,
209,210,3,20,10,0,210,212,1,0,0,0,211,168,1,0,0,0,211,191,1,0,0,0,211,206,
1,0,0,0,212,9,1,0,0,0,213,219,5,35,0,0,214,216,5,36,0,0,215,217,5,54,0,0,
216,215,1,0,0,0,216,217,1,0,0,0,217,219,1,0,0,0,218,213,1,0,0,0,218,214,
1,0,0,0,219,11,1,0,0,0,220,221,7,8,0,0,221,13,1,0,0,0,222,223,7,9,0,0,223,
15,1,0,0,0,224,225,7,10,0,0,225,17,1,0,0,0,226,227,5,23,0,0,227,228,5,56,
0,0,228,19,1,0,0,0,229,231,7,11,0,0,230,229,1,0,0,0,230,231,1,0,0,0,231,
237,1,0,0,0,232,238,5,58,0,0,233,238,5,59,0,0,234,238,5,60,0,0,235,238,3,
22,11,0,236,238,3,24,12,0,237,232,1,0,0,0,237,233,1,0,0,0,237,234,1,0,0,
0,237,235,1,0,0,0,237,236,1,0,0,0,238,21,1,0,0,0,239,251,5,57,0,0,240,242,
5,61,0,0,241,243,5,62,0,0,242,241,1,0,0,0,242,243,1,0,0,0,243,245,1,0,0,
0,244,246,5,55,0,0,245,244,1,0,0,0,245,246,1,0,0,0,246,248,1,0,0,0,247,249,
5,60,0,0,248,247,1,0,0,0,248,249,1,0,0,0,249,252,1,0,0,0,250,252,5,60,0,
0,251,240,1,0,0,0,251,250,1,0,0,0,251,252,1,0,0,0,252,262,1,0,0,0,253,255,
5,61,0,0,254,256,5,62,0,0,255,254,1,0,0,0,255,256,1,0,0,0,256,257,1,0,0,
0,257,259,5,57,0,0,258,260,5,60,0,0,259,258,1,0,0,0,259,260,1,0,0,0,260,
262,1,0,0,0,261,239,1,0,0,0,261,253,1,0,0,0,262,23,1,0,0,0,263,270,5,45,
0,0,264,270,5,46,0,0,265,266,7,12,0,0,266,270,7,13,0,0,267,268,5,51,0,0,
268,270,5,52,0,0,269,263,1,0,0,0,269,264,1,0,0,0,269,265,1,0,0,0,269,267,
1,0,0,0,270,25,1,0,0,0,271,272,7,14,0,0,272,27,1,0,0,0,56,32,35,42,45,50,
54,56,59,62,68,71,74,78,82,84,89,92,98,100,103,106,112,115,118,121,125,128,
135,138,142,147,154,156,160,163,166,170,173,180,188,191,196,202,211,216,
218,230,237,242,245,248,251,255,259,261,269];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class MoneyChatParser extends antlr4.Parser {

    static grammarFileName = "MoneyChatParser.g4";
    static literalNames = [ null, "'how'", "'much'", "'money'", "'did'",
                            "'do'", "'have'", "'i'", "'show'", "'me'", "'my'",
                            "'total'", "'what'", "'is'", "'am'", "'save'",
                            "'saved'", "'saving'", "'net'", "'savings'",
                            "'was'", "'the'", "'category'", "'on'", "'for'",
                            "'spend'", "'most'", "'compare'", "'to'", "'with'",
                            "'and'", "'more'", "'less'", "'than'", "'compared'",
                            "'versus'", "'vs'", "'spent'", "'spending'",
                            "'expenses'", "'highest'", "'top'", "'biggest'",
                            "'in'", "'during'", "'today'", "'yesterday'",
                            "'this'", "'last'", "'month'", "'year'", "'all'",
                            "'time'", "'?'", "'.'", "','" ];
    static symbolicNames = [ null, "HOW", "MUCH", "MONEY", "DID", "DO",
                             "HAVE", "I", "SHOW", "ME", "MY", "TOTAL", "WHAT",
                             "IS", "AM", "SAVE", "SAVED", "SAVING", "NET",
                             "SAVINGS", "WAS", "THE", "CATEGORY_WORD", "ON",
                             "FOR", "SPEND", "MOST", "COMPARE", "TO", "WITH",
                             "AND", "MORE_WORD", "LESS", "THAN", "COMPARED",
                             "VERSUS", "VS", "SPENT", "SPENDING", "EXPENSES",
                             "HIGHEST", "TOP", "BIGGEST", "IN", "DURING",
                             "TODAY", "YESTERDAY", "THIS", "LAST", "MONTH_WORD",
                             "YEAR_WORD", "ALL", "TIME", "QUESTION_MARK",
                             "DOT", "COMMA", "CATEGORY", "MONTH", "ISO_DATE",
                             "ISO_MONTH", "YEAR", "DAY", "ORDINAL", "WORD",
                             "WS" ];
    static ruleNames = [ "question", "spending", "savings", "topSpending",
                         "comparison", "versus", "spendVerb", "spendNoun",
                         "ranking", "categoryFilter", "period", "namedDate",
                         "relative", "punctuation" ];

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
            this.state = 32;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,0,this._ctx);
            switch(la_) {
            case 1:
                this.state = 28;
                this.spending();
                break;

            case 2:
                this.state = 29;
                this.savings();
                break;

            case 3:
                this.state = 30;
                this.topSpending();
                break;

            case 4:
                this.state = 31;
                this.comparison();
                break;

            }
            this.state = 35;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===53 || _la===54) {
                this.state = 34;
                this.punctuation();
            }

            this.state = 37;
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
            this.state = 74;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 1:
                this.state = 39;
                this.match(MoneyChatParser.HOW);
                this.state = 40;
                this.match(MoneyChatParser.MUCH);
                this.state = 42;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===3) {
                    this.state = 41;
                    this.match(MoneyChatParser.MONEY);
                }

                this.state = 45;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if((((_la) & ~0x1f) === 0 && ((1 << _la) & 112) !== 0)) {
                    this.state = 44;
                    _la = this._input.LA(1);
                    if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 112) !== 0))) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }
                }

                this.state = 47;
                this.match(MoneyChatParser.I);
                this.state = 48;
                this.spendVerb();
                this.state = 50;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===3) {
                    this.state = 49;
                    this.match(MoneyChatParser.MONEY);
                }

                break;
            case 8:
            case 10:
            case 11:
            case 25:
            case 38:
            case 39:
                this.state = 56;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===8) {
                    this.state = 52;
                    this.match(MoneyChatParser.SHOW);
                    this.state = 54;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===9) {
                        this.state = 53;
                        this.match(MoneyChatParser.ME);
                    }

                }

                this.state = 59;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===10) {
                    this.state = 58;
                    this.match(MoneyChatParser.MY);
                }

                this.state = 62;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===11) {
                    this.state = 61;
                    this.match(MoneyChatParser.TOTAL);
                }

                this.state = 64;
                this.spendNoun();
                break;
            case 12:
                this.state = 65;
                this.match(MoneyChatParser.WHAT);
                this.state = 66;
                this.match(MoneyChatParser.IS);
                this.state = 68;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===10) {
                    this.state = 67;
                    this.match(MoneyChatParser.MY);
                }

                this.state = 71;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===11) {
                    this.state = 70;
                    this.match(MoneyChatParser.TOTAL);
                }

                this.state = 73;
                this.spendNoun();
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
            this.state = 84;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,14,this._ctx);
            if(la_===1) {
                this.state = 76;
                this.categoryFilter();
                this.state = 78;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===23 || _la===24 || ((((_la - 43)) & ~0x1f) === 0 && ((1 << (_la - 43)) & 508223) !== 0)) {
                    this.state = 77;
                    this.period();
                }


            } else if(la_===2) {
                this.state = 80;
                this.period();
                this.state = 82;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===23) {
                    this.state = 81;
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
            this.state = 118;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 1:
                this.state = 86;
                this.match(MoneyChatParser.HOW);
                this.state = 87;
                this.match(MoneyChatParser.MUCH);
                this.state = 89;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===3) {
                    this.state = 88;
                    this.match(MoneyChatParser.MONEY);
                }

                this.state = 92;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if((((_la) & ~0x1f) === 0 && ((1 << _la) & 16496) !== 0)) {
                    this.state = 91;
                    _la = this._input.LA(1);
                    if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 16496) !== 0))) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }
                }

                this.state = 94;
                this.match(MoneyChatParser.I);
                this.state = 95;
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
                this.state = 100;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===8) {
                    this.state = 96;
                    this.match(MoneyChatParser.SHOW);
                    this.state = 98;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===9) {
                        this.state = 97;
                        this.match(MoneyChatParser.ME);
                    }

                }

                this.state = 103;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===10) {
                    this.state = 102;
                    this.match(MoneyChatParser.MY);
                }

                this.state = 106;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===18) {
                    this.state = 105;
                    this.match(MoneyChatParser.NET);
                }

                this.state = 108;
                this.match(MoneyChatParser.SAVINGS);
                break;
            case 12:
                this.state = 109;
                this.match(MoneyChatParser.WHAT);
                this.state = 110;
                this.match(MoneyChatParser.IS);
                this.state = 112;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===10) {
                    this.state = 111;
                    this.match(MoneyChatParser.MY);
                }

                this.state = 115;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===18) {
                    this.state = 114;
                    this.match(MoneyChatParser.NET);
                }

                this.state = 117;
                this.match(MoneyChatParser.SAVINGS);
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
            this.state = 121;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===23 || _la===24 || ((((_la - 43)) & ~0x1f) === 0 && ((1 << (_la - 43)) & 508223) !== 0)) {
                this.state = 120;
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
            this.state = 156;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,32,this._ctx);
            switch(la_) {
            case 1:
                this.state = 123;
                this.match(MoneyChatParser.WHAT);
                this.state = 125;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===13 || _la===20) {
                    this.state = 124;
                    _la = this._input.LA(1);
                    if(!(_la===13 || _la===20)) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }
                }

                this.state = 128;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===10 || _la===21) {
                    this.state = 127;
                    _la = this._input.LA(1);
                    if(!(_la===10 || _la===21)) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }
                }

                this.state = 130;
                this.ranking();
                this.state = 131;
                this.spendNoun();
                this.state = 138;
                this._errHandler.sync(this);
                var la_ = this._interp.adaptivePredict(this._input,28,this._ctx);
                if(la_===1) {
                    this.state = 132;
                    this.match(MoneyChatParser.CATEGORY_WORD);

                } else if(la_===2) {
                    this.state = 133;
                    this.match(MoneyChatParser.ON);
                    this.state = 135;
                    this._errHandler.sync(this);
                    var la_ = this._interp.adaptivePredict(this._input,27,this._ctx);
                    if(la_===1) {
                        this.state = 134;
                        this.match(MoneyChatParser.FOR);

                    }

                } else if(la_===3) {
                    this.state = 137;
                    this.match(MoneyChatParser.FOR);

                }
                break;

            case 2:
                this.state = 140;
                this.match(MoneyChatParser.WHAT);
                this.state = 142;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===4 || _la===5) {
                    this.state = 141;
                    _la = this._input.LA(1);
                    if(!(_la===4 || _la===5)) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }
                }

                this.state = 144;
                this.match(MoneyChatParser.I);
                this.state = 145;
                this.match(MoneyChatParser.SPEND);
                this.state = 147;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===21) {
                    this.state = 146;
                    this.match(MoneyChatParser.THE);
                }

                this.state = 149;
                this.match(MoneyChatParser.MOST);
                this.state = 150;
                this.match(MoneyChatParser.ON);
                break;

            case 3:
                this.state = 151;
                this.ranking();
                this.state = 152;
                this.spendNoun();
                this.state = 154;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===22) {
                    this.state = 153;
                    this.match(MoneyChatParser.CATEGORY_WORD);
                }

                break;

            }
            this.state = 166;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,35,this._ctx);
            if(la_===1) {
                this.state = 158;
                this.period();
                this.state = 160;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===23 || _la===24) {
                    this.state = 159;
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
                this.state = 163;
                this._errHandler.sync(this);
                var la_ = this._interp.adaptivePredict(this._input,34,this._ctx);
                if(la_===1) {
                    this.state = 162;
                    _la = this._input.LA(1);
                    if(!(_la===23 || _la===24)) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }

                }
                this.state = 165;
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



    comparison() {
        let localctx = new ComparisonContext(this, this._ctx, this.state);
        this.enterRule(localctx, 8, MoneyChatParser.RULE_comparison);
        var _la = 0;
        try {
            this.state = 211;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 27:
                this.enterOuterAlt(localctx, 1);
                this.state = 168;
                this.match(MoneyChatParser.COMPARE);
                this.state = 173;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(((((_la - 10)) & ~0x1f) === 0 && ((1 << (_la - 10)) & 805339137) !== 0)) {
                    this.state = 170;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===10) {
                        this.state = 169;
                        this.match(MoneyChatParser.MY);
                    }

                    this.state = 172;
                    this.spendNoun();
                }

                this.state = 175;
                this.period();
                this.state = 180;
                this._errHandler.sync(this);
                switch(this._input.LA(1)) {
                case 28:
                    this.state = 176;
                    this.match(MoneyChatParser.TO);
                    break;
                case 29:
                    this.state = 177;
                    this.match(MoneyChatParser.WITH);
                    break;
                case 30:
                    this.state = 178;
                    this.match(MoneyChatParser.AND);
                    break;
                case 35:
                case 36:
                    this.state = 179;
                    this.versus();
                    break;
                default:
                    throw new antlr4.error.NoViableAltException(this);
                }
                this.state = 182;
                this.period();
                break;
            case 1:
            case 4:
                this.enterOuterAlt(localctx, 2);
                this.state = 191;
                this._errHandler.sync(this);
                switch(this._input.LA(1)) {
                case 4:
                    this.state = 184;
                    this.match(MoneyChatParser.DID);
                    break;
                case 1:
                    this.state = 185;
                    this.match(MoneyChatParser.HOW);
                    this.state = 186;
                    this.match(MoneyChatParser.MUCH);
                    this.state = 188;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===31 || _la===32) {
                        this.state = 187;
                        _la = this._input.LA(1);
                        if(!(_la===31 || _la===32)) {
                        this._errHandler.recoverInline(this);
                        }
                        else {
                            this._errHandler.reportMatch(this);
                            this.consume();
                        }
                    }

                    this.state = 190;
                    this.match(MoneyChatParser.DID);
                    break;
                default:
                    throw new antlr4.error.NoViableAltException(this);
                }
                this.state = 193;
                this.match(MoneyChatParser.I);
                this.state = 194;
                this.match(MoneyChatParser.SPEND);
                this.state = 196;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===31 || _la===32) {
                    this.state = 195;
                    _la = this._input.LA(1);
                    if(!(_la===31 || _la===32)) {
                    this._errHandler.recoverInline(this);
                    }
                    else {
                        this._errHandler.reportMatch(this);
                        this.consume();
                    }
                }

                this.state = 198;
                this.period();
                this.state = 202;
                this._errHandler.sync(this);
                switch(this._input.LA(1)) {
                case 33:
                    this.state = 199;
                    this.match(MoneyChatParser.THAN);
                    break;
                case 34:
                    this.state = 200;
                    this.match(MoneyChatParser.COMPARED);
                    this.state = 201;
                    this.match(MoneyChatParser.TO);
                    break;
                default:
                    throw new antlr4.error.NoViableAltException(this);
                }
                this.state = 204;
                this.period();
                break;
            case 25:
            case 38:
            case 39:
                this.enterOuterAlt(localctx, 3);
                this.state = 206;
                this.spendNoun();
                this.state = 207;
                this.period();
                this.state = 208;
                this.versus();
                this.state = 209;
                this.period();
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



    versus() {
        let localctx = new VersusContext(this, this._ctx, this.state);
        this.enterRule(localctx, 10, MoneyChatParser.RULE_versus);
        var _la = 0;
        try {
            this.state = 218;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 35:
                this.enterOuterAlt(localctx, 1);
                this.state = 213;
                this.match(MoneyChatParser.VERSUS);
                break;
            case 36:
                this.enterOuterAlt(localctx, 2);
                this.state = 214;
                this.match(MoneyChatParser.VS);
                this.state = 216;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===54) {
                    this.state = 215;
                    this.match(MoneyChatParser.DOT);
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



    spendVerb() {
        let localctx = new SpendVerbContext(this, this._ctx, this.state);
        this.enterRule(localctx, 12, MoneyChatParser.RULE_spendVerb);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 220;
            _la = this._input.LA(1);
            if(!(((((_la - 25)) & ~0x1f) === 0 && ((1 << (_la - 25)) & 12289) !== 0))) {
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
        this.enterRule(localctx, 14, MoneyChatParser.RULE_spendNoun);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 222;
            _la = this._input.LA(1);
            if(!(((((_la - 25)) & ~0x1f) === 0 && ((1 << (_la - 25)) & 24577) !== 0))) {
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
        this.enterRule(localctx, 16, MoneyChatParser.RULE_ranking);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 224;
            _la = this._input.LA(1);
            if(!(((((_la - 40)) & ~0x1f) === 0 && ((1 << (_la - 40)) & 7) !== 0))) {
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
        this.enterRule(localctx, 18, MoneyChatParser.RULE_categoryFilter);
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 226;
            this.match(MoneyChatParser.ON);
            this.state = 227;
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
        this.enterRule(localctx, 20, MoneyChatParser.RULE_period);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 230;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(((((_la - 23)) & ~0x1f) === 0 && ((1 << (_la - 23)) & 3145731) !== 0)) {
                this.state = 229;
                _la = this._input.LA(1);
                if(!(((((_la - 23)) & ~0x1f) === 0 && ((1 << (_la - 23)) & 3145731) !== 0))) {
                this._errHandler.recoverInline(this);
                }
                else {
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
            }

            this.state = 237;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 58:
                this.state = 232;
                this.match(MoneyChatParser.ISO_DATE);
                break;
            case 59:
                this.state = 233;
                this.match(MoneyChatParser.ISO_MONTH);
                break;
            case 60:
                this.state = 234;
                this.match(MoneyChatParser.YEAR);
                break;
            case 57:
            case 61:
                this.state = 235;
                this.namedDate();
                break;
            case 45:
            case 46:
            case 47:
            case 48:
            case 51:
                this.state = 236;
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
        this.enterRule(localctx, 22, MoneyChatParser.RULE_namedDate);
        var _la = 0;
        try {
            this.state = 261;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 57:
                this.enterOuterAlt(localctx, 1);
                this.state = 239;
                this.match(MoneyChatParser.MONTH);
                this.state = 251;
                this._errHandler.sync(this);
                switch (this._input.LA(1)) {
                case 61:
                    this.state = 240;
                    this.match(MoneyChatParser.DAY);
                    this.state = 242;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===62) {
                        this.state = 241;
                        this.match(MoneyChatParser.ORDINAL);
                    }

                    this.state = 245;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===55) {
                        this.state = 244;
                        this.match(MoneyChatParser.COMMA);
                    }

                    this.state = 248;
                    this._errHandler.sync(this);
                    _la = this._input.LA(1);
                    if(_la===60) {
                        this.state = 247;
                        this.match(MoneyChatParser.YEAR);
                    }

                    break;
                case 60:
                    this.state = 250;
                    this.match(MoneyChatParser.YEAR);
                    break;
                case -1:
                case 23:
                case 24:
                case 28:
                case 29:
                case 30:
                case 33:
                case 34:
                case 35:
                case 36:
                case 53:
                case 54:
                    break;
                default:
                    break;
                }
                break;
            case 61:
                this.enterOuterAlt(localctx, 2);
                this.state = 253;
                this.match(MoneyChatParser.DAY);
                this.state = 255;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===62) {
                    this.state = 254;
                    this.match(MoneyChatParser.ORDINAL);
                }

                this.state = 257;
                this.match(MoneyChatParser.MONTH);
                this.state = 259;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===60) {
                    this.state = 258;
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
        this.enterRule(localctx, 24, MoneyChatParser.RULE_relative);
        var _la = 0;
        try {
            this.state = 269;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case 45:
                this.enterOuterAlt(localctx, 1);
                this.state = 263;
                this.match(MoneyChatParser.TODAY);
                break;
            case 46:
                this.enterOuterAlt(localctx, 2);
                this.state = 264;
                this.match(MoneyChatParser.YESTERDAY);
                break;
            case 47:
            case 48:
                this.enterOuterAlt(localctx, 3);
                this.state = 265;
                _la = this._input.LA(1);
                if(!(_la===47 || _la===48)) {
                this._errHandler.recoverInline(this);
                }
                else {
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 266;
                _la = this._input.LA(1);
                if(!(_la===49 || _la===50)) {
                this._errHandler.recoverInline(this);
                }
                else {
                    this._errHandler.reportMatch(this);
                    this.consume();
                }
                break;
            case 51:
                this.enterOuterAlt(localctx, 4);
                this.state = 267;
                this.match(MoneyChatParser.ALL);
                this.state = 268;
                this.match(MoneyChatParser.TIME);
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
        this.enterRule(localctx, 26, MoneyChatParser.RULE_punctuation);
        var _la = 0;
        try {
            this.enterOuterAlt(localctx, 1);
            this.state = 271;
            _la = this._input.LA(1);
            if(!(_la===53 || _la===54)) {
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
MoneyChatParser.HOW = 1;
MoneyChatParser.MUCH = 2;
MoneyChatParser.MONEY = 3;
MoneyChatParser.DID = 4;
MoneyChatParser.DO = 5;
MoneyChatParser.HAVE = 6;
MoneyChatParser.I = 7;
MoneyChatParser.SHOW = 8;
MoneyChatParser.ME = 9;
MoneyChatParser.MY = 10;
MoneyChatParser.TOTAL = 11;
MoneyChatParser.WHAT = 12;
MoneyChatParser.IS = 13;
MoneyChatParser.AM = 14;
MoneyChatParser.SAVE = 15;
MoneyChatParser.SAVED = 16;
MoneyChatParser.SAVING = 17;
MoneyChatParser.NET = 18;
MoneyChatParser.SAVINGS = 19;
MoneyChatParser.WAS = 20;
MoneyChatParser.THE = 21;
MoneyChatParser.CATEGORY_WORD = 22;
MoneyChatParser.ON = 23;
MoneyChatParser.FOR = 24;
MoneyChatParser.SPEND = 25;
MoneyChatParser.MOST = 26;
MoneyChatParser.COMPARE = 27;
MoneyChatParser.TO = 28;
MoneyChatParser.WITH = 29;
MoneyChatParser.AND = 30;
MoneyChatParser.MORE_WORD = 31;
MoneyChatParser.LESS = 32;
MoneyChatParser.THAN = 33;
MoneyChatParser.COMPARED = 34;
MoneyChatParser.VERSUS = 35;
MoneyChatParser.VS = 36;
MoneyChatParser.SPENT = 37;
MoneyChatParser.SPENDING = 38;
MoneyChatParser.EXPENSES = 39;
MoneyChatParser.HIGHEST = 40;
MoneyChatParser.TOP = 41;
MoneyChatParser.BIGGEST = 42;
MoneyChatParser.IN = 43;
MoneyChatParser.DURING = 44;
MoneyChatParser.TODAY = 45;
MoneyChatParser.YESTERDAY = 46;
MoneyChatParser.THIS = 47;
MoneyChatParser.LAST = 48;
MoneyChatParser.MONTH_WORD = 49;
MoneyChatParser.YEAR_WORD = 50;
MoneyChatParser.ALL = 51;
MoneyChatParser.TIME = 52;
MoneyChatParser.QUESTION_MARK = 53;
MoneyChatParser.DOT = 54;
MoneyChatParser.COMMA = 55;
MoneyChatParser.CATEGORY = 56;
MoneyChatParser.MONTH = 57;
MoneyChatParser.ISO_DATE = 58;
MoneyChatParser.ISO_MONTH = 59;
MoneyChatParser.YEAR = 60;
MoneyChatParser.DAY = 61;
MoneyChatParser.ORDINAL = 62;
MoneyChatParser.WORD = 63;
MoneyChatParser.WS = 64;

MoneyChatParser.RULE_question = 0;
MoneyChatParser.RULE_spending = 1;
MoneyChatParser.RULE_savings = 2;
MoneyChatParser.RULE_topSpending = 3;
MoneyChatParser.RULE_comparison = 4;
MoneyChatParser.RULE_versus = 5;
MoneyChatParser.RULE_spendVerb = 6;
MoneyChatParser.RULE_spendNoun = 7;
MoneyChatParser.RULE_ranking = 8;
MoneyChatParser.RULE_categoryFilter = 9;
MoneyChatParser.RULE_period = 10;
MoneyChatParser.RULE_namedDate = 11;
MoneyChatParser.RULE_relative = 12;
MoneyChatParser.RULE_punctuation = 13;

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

    comparison() {
        return this.getTypedRuleContext(ComparisonContext,0);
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

    HOW() {
        return this.getToken(MoneyChatParser.HOW, 0);
    };

    MUCH() {
        return this.getToken(MoneyChatParser.MUCH, 0);
    };

    I() {
        return this.getToken(MoneyChatParser.I, 0);
    };

    spendVerb() {
        return this.getTypedRuleContext(SpendVerbContext,0);
    };

    spendNoun() {
        return this.getTypedRuleContext(SpendNounContext,0);
    };

    WHAT() {
        return this.getToken(MoneyChatParser.WHAT, 0);
    };

    IS() {
        return this.getToken(MoneyChatParser.IS, 0);
    };

    categoryFilter() {
        return this.getTypedRuleContext(CategoryFilterContext,0);
    };

    period() {
        return this.getTypedRuleContext(PeriodContext,0);
    };

    MONEY = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(MoneyChatParser.MONEY);
        } else {
            return this.getToken(MoneyChatParser.MONEY, i);
        }
    };


    SHOW() {
        return this.getToken(MoneyChatParser.SHOW, 0);
    };

    MY() {
        return this.getToken(MoneyChatParser.MY, 0);
    };

    TOTAL() {
        return this.getToken(MoneyChatParser.TOTAL, 0);
    };

    DID() {
        return this.getToken(MoneyChatParser.DID, 0);
    };

    DO() {
        return this.getToken(MoneyChatParser.DO, 0);
    };

    HAVE() {
        return this.getToken(MoneyChatParser.HAVE, 0);
    };

    ME() {
        return this.getToken(MoneyChatParser.ME, 0);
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

    HOW() {
        return this.getToken(MoneyChatParser.HOW, 0);
    };

    MUCH() {
        return this.getToken(MoneyChatParser.MUCH, 0);
    };

    I() {
        return this.getToken(MoneyChatParser.I, 0);
    };

    SAVINGS() {
        return this.getToken(MoneyChatParser.SAVINGS, 0);
    };

    WHAT() {
        return this.getToken(MoneyChatParser.WHAT, 0);
    };

    IS() {
        return this.getToken(MoneyChatParser.IS, 0);
    };

    SAVE() {
        return this.getToken(MoneyChatParser.SAVE, 0);
    };

    SAVED() {
        return this.getToken(MoneyChatParser.SAVED, 0);
    };

    SAVING() {
        return this.getToken(MoneyChatParser.SAVING, 0);
    };

    period() {
        return this.getTypedRuleContext(PeriodContext,0);
    };

    MONEY() {
        return this.getToken(MoneyChatParser.MONEY, 0);
    };

    SHOW() {
        return this.getToken(MoneyChatParser.SHOW, 0);
    };

    MY() {
        return this.getToken(MoneyChatParser.MY, 0);
    };

    NET() {
        return this.getToken(MoneyChatParser.NET, 0);
    };

    DID() {
        return this.getToken(MoneyChatParser.DID, 0);
    };

    DO() {
        return this.getToken(MoneyChatParser.DO, 0);
    };

    HAVE() {
        return this.getToken(MoneyChatParser.HAVE, 0);
    };

    AM() {
        return this.getToken(MoneyChatParser.AM, 0);
    };

    ME() {
        return this.getToken(MoneyChatParser.ME, 0);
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

    WHAT() {
        return this.getToken(MoneyChatParser.WHAT, 0);
    };

    ranking() {
        return this.getTypedRuleContext(RankingContext,0);
    };

    spendNoun() {
        return this.getTypedRuleContext(SpendNounContext,0);
    };

    I() {
        return this.getToken(MoneyChatParser.I, 0);
    };

    SPEND() {
        return this.getToken(MoneyChatParser.SPEND, 0);
    };

    MOST() {
        return this.getToken(MoneyChatParser.MOST, 0);
    };

    ON = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(MoneyChatParser.ON);
        } else {
            return this.getToken(MoneyChatParser.ON, i);
        }
    };


    period() {
        return this.getTypedRuleContext(PeriodContext,0);
    };

    CATEGORY_WORD() {
        return this.getToken(MoneyChatParser.CATEGORY_WORD, 0);
    };

    FOR = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(MoneyChatParser.FOR);
        } else {
            return this.getToken(MoneyChatParser.FOR, i);
        }
    };


    THE() {
        return this.getToken(MoneyChatParser.THE, 0);
    };

    IS() {
        return this.getToken(MoneyChatParser.IS, 0);
    };

    WAS() {
        return this.getToken(MoneyChatParser.WAS, 0);
    };

    MY() {
        return this.getToken(MoneyChatParser.MY, 0);
    };

    DID() {
        return this.getToken(MoneyChatParser.DID, 0);
    };

    DO() {
        return this.getToken(MoneyChatParser.DO, 0);
    };


}



class ComparisonContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_comparison;
    }

    COMPARE() {
        return this.getToken(MoneyChatParser.COMPARE, 0);
    };

    period = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTypedRuleContexts(PeriodContext);
        } else {
            return this.getTypedRuleContext(PeriodContext,i);
        }
    };

    TO() {
        return this.getToken(MoneyChatParser.TO, 0);
    };

    WITH() {
        return this.getToken(MoneyChatParser.WITH, 0);
    };

    AND() {
        return this.getToken(MoneyChatParser.AND, 0);
    };

    versus() {
        return this.getTypedRuleContext(VersusContext,0);
    };

    spendNoun() {
        return this.getTypedRuleContext(SpendNounContext,0);
    };

    MY() {
        return this.getToken(MoneyChatParser.MY, 0);
    };

    I() {
        return this.getToken(MoneyChatParser.I, 0);
    };

    SPEND() {
        return this.getToken(MoneyChatParser.SPEND, 0);
    };

    DID() {
        return this.getToken(MoneyChatParser.DID, 0);
    };

    HOW() {
        return this.getToken(MoneyChatParser.HOW, 0);
    };

    MUCH() {
        return this.getToken(MoneyChatParser.MUCH, 0);
    };

    THAN() {
        return this.getToken(MoneyChatParser.THAN, 0);
    };

    COMPARED() {
        return this.getToken(MoneyChatParser.COMPARED, 0);
    };

    MORE_WORD = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(MoneyChatParser.MORE_WORD);
        } else {
            return this.getToken(MoneyChatParser.MORE_WORD, i);
        }
    };


    LESS = function(i) {
        if(i===undefined) {
            i = null;
        }
        if(i===null) {
            return this.getTokens(MoneyChatParser.LESS);
        } else {
            return this.getToken(MoneyChatParser.LESS, i);
        }
    };



}



class VersusContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MoneyChatParser.RULE_versus;
    }

    VERSUS() {
        return this.getToken(MoneyChatParser.VERSUS, 0);
    };

    VS() {
        return this.getToken(MoneyChatParser.VS, 0);
    };

    DOT() {
        return this.getToken(MoneyChatParser.DOT, 0);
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

    SPEND() {
        return this.getToken(MoneyChatParser.SPEND, 0);
    };

    SPENT() {
        return this.getToken(MoneyChatParser.SPENT, 0);
    };

    SPENDING() {
        return this.getToken(MoneyChatParser.SPENDING, 0);
    };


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

    SPEND() {
        return this.getToken(MoneyChatParser.SPEND, 0);
    };

    SPENDING() {
        return this.getToken(MoneyChatParser.SPENDING, 0);
    };

    EXPENSES() {
        return this.getToken(MoneyChatParser.EXPENSES, 0);
    };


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

    HIGHEST() {
        return this.getToken(MoneyChatParser.HIGHEST, 0);
    };

    TOP() {
        return this.getToken(MoneyChatParser.TOP, 0);
    };

    BIGGEST() {
        return this.getToken(MoneyChatParser.BIGGEST, 0);
    };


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

    ON() {
        return this.getToken(MoneyChatParser.ON, 0);
    };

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

    ON() {
        return this.getToken(MoneyChatParser.ON, 0);
    };

    IN() {
        return this.getToken(MoneyChatParser.IN, 0);
    };

    FOR() {
        return this.getToken(MoneyChatParser.FOR, 0);
    };

    DURING() {
        return this.getToken(MoneyChatParser.DURING, 0);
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

    COMMA() {
        return this.getToken(MoneyChatParser.COMMA, 0);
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

    TODAY() {
        return this.getToken(MoneyChatParser.TODAY, 0);
    };

    YESTERDAY() {
        return this.getToken(MoneyChatParser.YESTERDAY, 0);
    };

    THIS() {
        return this.getToken(MoneyChatParser.THIS, 0);
    };

    LAST() {
        return this.getToken(MoneyChatParser.LAST, 0);
    };

    MONTH_WORD() {
        return this.getToken(MoneyChatParser.MONTH_WORD, 0);
    };

    YEAR_WORD() {
        return this.getToken(MoneyChatParser.YEAR_WORD, 0);
    };

    ALL() {
        return this.getToken(MoneyChatParser.ALL, 0);
    };

    TIME() {
        return this.getToken(MoneyChatParser.TIME, 0);
    };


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

    QUESTION_MARK() {
        return this.getToken(MoneyChatParser.QUESTION_MARK, 0);
    };

    DOT() {
        return this.getToken(MoneyChatParser.DOT, 0);
    };


}




MoneyChatParser.QuestionContext = QuestionContext;
MoneyChatParser.SpendingContext = SpendingContext;
MoneyChatParser.SavingsContext = SavingsContext;
MoneyChatParser.TopSpendingContext = TopSpendingContext;
MoneyChatParser.ComparisonContext = ComparisonContext;
MoneyChatParser.VersusContext = VersusContext;
MoneyChatParser.SpendVerbContext = SpendVerbContext;
MoneyChatParser.SpendNounContext = SpendNounContext;
MoneyChatParser.RankingContext = RankingContext;
MoneyChatParser.CategoryFilterContext = CategoryFilterContext;
MoneyChatParser.PeriodContext = PeriodContext;
MoneyChatParser.NamedDateContext = NamedDateContext;
MoneyChatParser.RelativeContext = RelativeContext;
MoneyChatParser.PunctuationContext = PunctuationContext;
