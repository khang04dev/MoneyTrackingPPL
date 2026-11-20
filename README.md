# Pocket Ledger

Pocket Ledger is a personal money tracker with a rule-based chat. It starts with 149 fictional transactions. Switch the **Active ledger** to **My ledger** to start recording your own.

## Run locally

Use Node.js 22.12 or later and a current browser such as Chrome, Edge, Firefox, or Safari. From the `pocket-ledger` folder on Windows:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local app](http://127.0.0.1:5173). Run `npm.cmd test` for the grammar and calculation tests, or `npm.cmd run build` to prepare a static site in `dist/`. On macOS or Linux, use `npm` in place of `npm.cmd`.

The lexer and parser are checked in. Java is needed only when you change the grammar and want to regenerate them. Install Java 11 or later, place [the ANTLR 4.13.2 JAR](https://www.antlr.org/download.html) at `.tools/antlr-4.13.2-complete.jar` (or set `MONEY_CHAT_ANTLR_JAR` to its path), and run `npm.cmd run grammar`.

## Build plan

1. Set up a small sample ledger and transaction entry form.
2. Build a dashboard that summarizes income, spending, and savings and groups expenses by category.
3. Generate an ANTLR4 parser from the grammar, connect parsed questions to the ledger, and verify the answers against the sample.

## Functional requirements

| Requirement | Expected behavior |
| --- | --- |
| Record transactions | Add, edit, and delete income and expenses. An entry has a description, date, category, type, and positive amount in USD. |
| View the ledger | See recent entries on the overview or open Transactions to browse the full list. Filter by month or all dates, and by income or expense in Transactions. |
| See totals | Show recorded income, spending, and net savings for the selected period. Net savings equals income minus expenses and can be negative. |
| See spending categories | Group expenses by category and show each category’s amount and share of total spending. |
| Ask a spending question | Return the expense total for a specific day, month, or year, with an optional category. |
| Ask a savings question | Return net savings for the requested period, or all dates when the question has no period. Show the income and expenses behind it. |
| Ask for the top spending category | Rank categories by total expenses during the requested period, or across all dates when the question has no period. Report a tie when multiple categories share the highest total. |
| Compare monthly spending | Show the recorded expense totals for two calendar months and how much higher or lower the first total was. |
| Inspect matching transactions | Open the entries used for a chat answer. A comparison lists the expense entries separately for each month. |
| Handle unsupported questions | Show an example when the grammar cannot read a question. Explain when a date is invalid or the period has no matching entries. |
| Start with sample data | Load 149 fictional entries in a dedicated sample ledger. Personal entries use a separate ledger and stay in the browser that recorded them. |

## Technical requirements

- The browser runs JavaScript and the ANTLR4 runtime. [MoneyChat.g4](grammar/MoneyChat.g4) defines the English question patterns. The generated lexer and parser identify the question and date, and the ledger code calculates the answer.
- Amounts are stored in integer cents. Dates are stored as `YYYY-MM-DD`. Relative dates use the browser’s local calendar.
- Transactions are stored in browser local storage, scoped to the site address and browser profile. Clearing site data removes saved entries. The app uses browser-side calculations and requires no database or AI API key.

## Example questions

| Ask in the sample ledger | Answer |
| --- | --- |
| How much did I spend on November 13, 2026? | $180.85 |
| How much did I spend in October 2026? | $1,415.75 |
| How much did I spend in 2025? | $1,404.95 |
| How much did I spend on food in November 2026? | $375.20 |
| How much did I save? | $26,704.00 across all dates |
| How much did I save in November 2026? | $2,589.55 |
| What did I spend the most on? | Housing at $10,800.00 across all dates |
| What did I spend the most on in November 2026? | Housing at $900.00 |
| Compare November 2026 to October 2026 | $1,661.95 versus $1,415.75, or $246.20 more in November |

Spending totals without a period use the dashboard selection. Savings and top-category questions without a period use all dates in the active ledger. A month or named date without a year uses the selected month’s year, or the current year if **All dates** is selected. The chat accepts year-first dates such as `2026-11-9` and `2026-11-09`, months such as `2026-9` and `2026-09`, and phrases such as **today**, **yesterday**, **this month**, **last year**, and **all time**.

You can also ask “Did I spend more this month than last month?” The chat compares recorded calendar-month totals, so the current month’s total reflects entries so far. A comparison such as “Compare October and November 2025” applies the stated year to both named months. Select **View matching transactions** under an answer to inspect the entries it used.

## Sample data

[sample-transactions.json](web/sample-transactions.json) contains 149 USD demo entries from November 2025 and every month from January through November 2026. The added months include recurring income and bills, along with expenses such as groceries, transport, entertainment, and healthcare. The entries were curated from the open-source synthetic generator, with dates and categories arranged for the demo and amounts scaled to illustrative USD values. [Upstream source](https://github.com/esaipavan/synthetic-finance-data/tree/b62a4ca4253d0595bff51a810db3e45357bcb597) · [MIT license](web/sample-data-license.txt)
