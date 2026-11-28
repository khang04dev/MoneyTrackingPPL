# Graph Report - pocket-ledger  (2026-11-27)

## Corpus Check
- Corpus is ~29,451 words - fits in a single context window. You may not need a graph.

## Summary
- 566 nodes · 1061 edges · 27 communities (10 shown, 17 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.85)
- Token usage: local AST extraction uses no LLM tokens. Documentation and icon extraction used the current Codex chat; its token counts are unavailable from the agent tools.

## Graph Freshness
- Built from commit: `0ac2013d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Go synchronization server
- Ledger operations and merging
- Chat parsing and calculations
- Dashboard and transaction UI
- Storage and sync documentation
- Package dependencies
- Docker runtime configuration
- Build tools and browser tests
- Savings question grammar
- Monthly comparison grammar
- Spending question grammar
- Top category grammar
- Generated parser rules
- Parser runtime and tokens
- Calendar period grammar
- Relative date grammar
- Question entry grammar
- Browser synchronization client
- Named date grammar
- PostgreSQL ledger schema
- Ranking keyword grammar
- Expense noun grammar
- Spending verb grammar
- Comparison connector grammar
- Project metadata
- Application wallet icon

## God Nodes (most connected - your core abstractions)
1. `LedgerEngine` - 44 edges
2. `SavingsContext` - 22 edges
3. `assert()` - 21 edges
4. `SpendingContext` - 20 edges
5. `ComparisonContext` - 20 edges
6. `TopSpendingContext` - 19 edges
7. `MoneyChatParser` - 18 edges
8. `start()` - 16 edges
9. `answerQuestion()` - 12 edges
10. `PeriodContext` - 12 edges

## Surprising Connections (you probably didn't know these)
- `LedgerEngine` --implements--> `Atomic local mutations and synchronization cursor commits`  [INFERRED]
  web/db/engine.js → docs/architecture.md
- `LedgerEngine` --references--> `Rule-based ANTLR chat language pipeline`  [EXTRACTED]
  web/db/engine.js → README.md
- `Bounded integer-cent financial calculations` --rationale_for--> `evaluateQuery()`  [EXTRACTED]
  README.md → web/evaluator.js
- `Intent-dependent period defaults` --rationale_for--> `analyzeQuery()`  [EXTRACTED]
  README.md → web/semantic.js
- `LedgerEngine` --implements--> `Versioned full JSON ledger backup`  [EXTRACTED]
  web/db/engine.js → docs/recovery.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Question interpretation and answer production stages** — web_parser_parsesyntax, web_ast_buildast, web_semantic_analyzequery, web_evaluator_evaluatequery, web_chat_answerquestion [EXTRACTED 1.00]
- **Persistent offline financial query execution** — web_db_worker, web_db_engine_ledgerengine, readme_local_sqlite_storage, readme_chat_language_pipeline [EXTRACTED 1.00]
- **Convergent retained operation history** — protocol_readme_hybrid_logical_clock, protocol_readme_field_group_merge, protocol_readme_delete_wins_restore, protocol_readme_pending_retention [EXTRACTED 1.00]

## Communities (27 total, 17 thin omitted)

### Community 0 - "Go synchronization server"
Cohesion: 0.06
Nodes (18): Firebase, main(), New(), TestSharedFixtures(), failure(), TestIdentityAndRequestBoundaries(), write(), TestPostgresRetriesConcurrencyIsolationAndPagination() (+10 more)

### Community 1 - "Ledger operations and merging"
Cohesion: 0.09
Nodes (21): entry, make(), LedgerEngine, expenseCategories, incomeCategories, assert(), emptyRecord(), entryFields() (+13 more)

### Community 2 - "Chat parsing and calculations"
Cohesion: 0.07
Nodes (48): antlr4, ask(), today, astFor(), today, ANTLR Project redistribution license, renderChatContext(), buildAst() (+40 more)

### Community 3 - "Dashboard and transaction UI"
Cohesion: 0.07
Nodes (48): account, activeId(), appendChatMessage(), askQuestion(), chatLog, commitTransaction(), countLabel(), database (+40 more)

### Community 4 - "Storage and sync documentation"
Cohesion: 0.07
Nodes (21): Desktop local-first architecture, Foreground synchronization with bounded retry backoff, Backup and recovery, Three daily SQLite checkpoints, Versioned full JSON ledger backup, Docker Compose deployment with persistent PostgreSQL volume, Firebase Google authentication, Separately hosted Go and PostgreSQL sync service (+13 more)

### Community 5 - "Package dependencies"
Cohesion: 0.08
Nodes (28): dependencies, antlr4@4.13.2, @firebase/app@^0.16.7, @firebase/auth@^1.13.11, lucide-static@0.468.0, @sqlite.org/sqlite-wasm@^3.54.1-build1, devDependencies, esbuild@^0.28.2 (+20 more)

### Community 6 - "Docker runtime configuration"
Cohesion: 0.07
Nodes (27): condition, environment, healthcheck, image, volumes, database, ALLOWED_ORIGINS, DATABASE_URL (+19 more)

### Community 7 - "Build tools and browser tests"
Cohesion: 0.08
Nodes (16): test, assets, dist, hash, html, icons, precache, release (+8 more)

### Community 13 - "Parser runtime and tokens"
Cohesion: 0.15
Nodes (6): atn, CategoryFilterContext, decisionsToDFA, PunctuationContext, serializedATN, sharedContextCache

### Community 19 - "PostgreSQL ledger schema"
Cohesion: 0.60
Nodes (4): ledger_changes, ledger_heads, ledger_records, ledger_schema

## Knowledge Gaps
- **7 isolated node(s):** `Foreground synchronization with bounded retry backoff`, `Docker Compose deployment with persistent PostgreSQL volume`, `ANTLR Project redistribution license`, `Income and expense transaction entry dialog`, `Synthetic sample data MIT license` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 263 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `antlr4` connect `Chat parsing and calculations` to `Parser runtime and tokens`, `Package dependencies`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **What connects `Foreground synchronization with bounded retry backoff`, `Docker Compose deployment with persistent PostgreSQL volume`, `ANTLR Project redistribution license` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Go synchronization server` be split into smaller, more focused modules?**
  _Cohesion score 0.06354642313546423 - nodes in this community are weakly interconnected._
- **Why does `Rule-based ANTLR chat language pipeline` connect `Chat parsing and calculations` to `Ledger operations and merging`, `Storage and sync documentation`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Ledger operations and merging` be split into smaller, more focused modules?**
  _Cohesion score 0.09045680687471733 - nodes in this community are weakly interconnected._
- **Why does `LedgerEngine` connect `Ledger operations and merging` to `Chat parsing and calculations`, `Storage and sync documentation`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `Chat parsing and calculations` be split into smaller, more focused modules?**
  _Cohesion score 0.06912442396313365 - nodes in this community are weakly interconnected._

## Run notes

- Graphify 0.9.121 ran locally in `.tools/graphify-venv/`. The code graph was extracted with tree-sitter; document/icon concepts were extracted by Codex agents.
- `graphify-out/` was written into the working tree and appears in git status. It can be ignored or selected outputs can be committed. Application source files were unchanged.
- This is a static graph. Dynamic worker RPC dispatch and generated grammar behavior need source/runtime verification. Six code/config/test files yielded no symbols; four data/config JSON files were skipped by structural extraction. ANTLR `.g4` grammar files are not supported by this extractor.
- Browser verification passed for groceries spending, monthly comparison, and an unsupported question, using a fresh sample ledger; zero page errors.
- Graph health flags: {"dangling_endpoint_edges": 124, "self_loop_edges": 2, "undirected_same_endpoint_collapsed_edges": 26}. See `diagnostics.json` for the detailed audit.
- The automatic callflow HTML export was rejected during visual QA because it assigned unrelated generic module labels and a misleading core flow. It was removed. `response-flow.mmd` contains the source-verified chat path.
