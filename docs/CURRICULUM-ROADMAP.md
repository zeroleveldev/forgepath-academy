# Forgepath Academy curriculum and game roadmap

This is a quality-gated plan, not a promise that every lesson already exists. A lesson is added only when it has clear teaching, original worked examples, a runnable practice task where the technology supports it, behavior-based checks, helpful failure feedback, and regression coverage.

## Target curriculum shape — 600 lessons

| Realm | Target | Progression intent |
| --- | ---: | --- |
| Python | 120 | Beginner programming through files, data structures, testing, modules, algorithms, and practical command-line projects. |
| Bash and Linux | 100 | Terminal basics, files, processes, text streams, scripts, permissions, administration, and real local labs. |
| JavaScript and backend | 120 | Language fundamentals, asynchronous work, HTTP, APIs, persistence, auth boundaries, testing, observability, and deployment concepts. |
| Networking and defensive diagnostics | 100 | Packets, DNS, TCP/UDP, TLS, routing, HTTP, logs, safe diagnostics, and incident exercises. |
| C programming | 100 | Compilation, types, control flow, pointers, memory ownership, data structures, testing, debugging, and systems projects. |
| Computer science foundations | 60 | Complexity, data structures, algorithms, operating-system ideas, protocols, security models, and architecture tradeoffs. |

## Current acceptance milestone

**First Flame: Python foundations** is the first complete chapter: 10 beginner lessons, three progressive hints each, commented examples, CodeMirror editing, actual Pyodide execution, visible tracebacks, behavior-based assertions, timeouts, functional unlocks, one debugging mission, and a cumulative camp-ledger boss.

## Game systems — gated after stable learning loops

1. **World map and storyline:** Six original regions, each tied to an engineering craft rather than a copied course sequence. Story advances only after demonstrated skills, not passive clicks.
2. **Classes and skill trees:** Classes become learning preferences (Builder, Pathfinder, Scribe), offering optional side exercises and cosmetic choices—not stronger grading or bypasses.
3. **Equipment and achievements:** Unlock for independently verified habits: passing a debugging exercise, completing a project without hints, recovering after a failing test, and consistent review.
4. **Boss battles:** Multi-file functional projects assessed with authored tests. A boss remains locked until all prerequisite concepts are functionally complete.
5. **Review and daily practice:** Spaced review pulls prior behavior contracts and presents a new input or edge case. It cannot award progress without real execution.
6. **Offline and cross-device progress:** Versioned export/import first; service-worker offline caching only after execution assets are tested against cache updates and storage limits.

## Technical sequence

- Finish and harden Python execution and project testing.
- Add the same isolated-worker execution engine for JavaScript.
- Add browser Bash exercises with explicit limitations plus optional local runners for real Linux labs.
- Keep C in the optional local runner until an audited, size-tested browser compiler has acceptable iPhone memory and download behavior.
- Expand lesson packs one reviewed chapter at a time; never pad a target count with repeated prompt variants.
