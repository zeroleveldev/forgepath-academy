# Python realm: 120-lesson quality-gated backlog

**Status key:** ✅ implemented + browser-tested · 🟡 authored/tested before release · ⚪ planned only. A planned lesson is not counted as curriculum until it has original teaching, three hints, two explained mistakes, a reference solution, multiple behavioral tests, an incorrect-solution regression, and a browser execution test.

## Chapter 1 — First Flame (10 lessons) ✅

Prerequisite: none. Functions, numeric values, Boolean choices, loops, list filtering, defensive guard clauses, debugging, formatted strings, empty collections, and the Camp Ledger project. The current runtime and every reference path are browser-tested.

## Chapter 2 — Ledger of Names: Variables and Data Types (10 lessons) ✅

Prerequisite: First Flame. Variables, assignment, integers, floats, strings, Booleans, `type`, numeric conversion, arithmetic, and f-string formatting. **Boss:** the Quartermaster Ledger, which produces an exact decimal supply label from item, count, and price inputs. Every reference solution and one plausible broken solution per lesson run through the browser grader.

## Chapter 3 — Watchtower Judgement: Conditions and Boolean Logic (10 lessons) ✅

Prerequisite: Ledger of Names. Ordered `if`/`elif`/`else` decisions, comparisons, Boolean `and`/`or`/`not`, threshold boundaries, overnight ranges, defensive port validation, log status, and command exit-code decisions. **Boss:** an ordered watchtower report that prioritizes intrusion alarms, then a lighting request, then all-clear status. Every reference solution and one plausible broken solution per lesson run through the browser grader.

## Chapter 4 — March of the Lanterns: Loops and Iteration (10 lessons) ✅

Prerequisite: Watchtower Judgement. `for`, `range`, accumulators, `break`, `continue`, `while`, `enumerate`, and ordered list output. **Boss:** a patrol summary that ignores damaged dispatches, stops at a trail marker, and reports only usable callsigns. Every reference solution and one plausible broken solution per lesson run through the browser grader.

## Chapter 5 — Whispers in the Archive: Strings and Text Processing (10 lessons) ✅

Prerequisite: March of the Lanterns. Trimming, case normalization, character counts, splitting, replacing, searching, joining, ordered text cleanup, and a debugging repair. **Boss:** a comma-separated archive reporter that preserves order, skips blank fields, and formats a truthful count. Every reference solution and one plausible broken solution per lesson run through the browser grader.

## Chapter 6 — Supply Lines: Lists and Tuples (10 lessons) ✅

Prerequisite: Whispers in the Archive. Creating lists; indexing, negative indexing, slices, mutation, updates, iteration, sorting/searching, tuples, nested collections, and debugging. **Boss:** an independent inventory manager that reports sorted shortages from requested supplies and stock counts. Guided contracts and distinct empty-editor independent assessments are browser-tested.

## Chapter 7 — Gatehouse Registers: Dictionaries and Sets (10 lessons) ✅

Prerequisite: Supply Lines. Dictionary creation, lookup, safe `get`, updates, iteration, counting, sets, deduplication, set operations, and nested-data debugging. **Boss:** an independent gatehouse shortage register. Guided and distinct empty-editor assessment contracts run through the browser grader.

## Chapter 8 — Workshop Keep: Errors and Debugging (10 lessons) ✅

Prerequisite: Gatehouse Registers. Tracebacks, exceptions, safe recovery, validation, assertions, edge cases, debugging output, and defensive record parsing. **Boss:** independently repair a damaged keep-log parser. Guided and distinct empty-editor assessment contracts run through the browser grader.

## Chapter 9 — Archive Engines: Files, JSON and Modules (10 lessons) ✅

Prerequisite: Workshop Keep. Browser-safe file concepts, JSON encode/decode, record validation, deterministic transformations, module/import concepts, and defensive parsing. **Boss:** independently restore a structured archive report. Guided and distinct empty-editor assessment contracts run through the browser grader.

## Chapter 10 — Clockwork Hall: Object-Oriented Programming (10 lessons) ✅

Prerequisite: Archive Engines. Classes, instances, attributes, constructors, methods, `__repr__`, equality, composition, invariants, and selecting classes versus dictionaries. **Boss:** independently build a clockwork workshop inventory model. Guided and distinct empty-editor assessment contracts run through the browser grader.

## Chapter 11 — Routeforge: Algorithms and Data Structures (10 lessons) ✅

Prerequisite: Clockwork Hall. Linear search, frequency maps, sort keys, stack/queue behavior, traversal, algorithm choice, Big-O intuition, bounded recursion, and debugging correctness. **Boss:** independently build a route-priority planner. Guided and distinct empty-editor assessment contracts run through the browser grader.

## Chapter 12 — Last Light: Practical Automation and Final Projects (10 lessons) ✅

Prerequisite: Routeforge. Browser-local automation boundaries, command-line/data-processing concepts without false native-access claims, JSON record decoding, defensive validation, normalization, dry-run planning, behavioral test design, focused refactoring, project checklists, and the final independent safe-automation planner. **Boss:** an empty-editor realm mastery project with written requirements, five executable behavioral rubric criteria, detailed grade breakdown, persisted separate realm-mastery state, and a gate that records mastery only when every mandatory criterion passes. It returns reviewable preview data only; it does not claim native OS, network, or browser-control execution.

## Release gates

- Each chapter is its own release candidate with a published test summary.
- At least one correct reference solution and two plausible broken submissions are run through every lesson contract.
- New chapters cannot overwrite existing browser progress; schema migration, import/export, and prior completed drafts are regression-tested before publish.
- Bosses require functionally passing projects. They never use multiple-choice or source-keyword evidence as certification.
