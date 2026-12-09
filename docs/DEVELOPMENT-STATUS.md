# Forgepath Academy development status

Updated for the pending **v1.2.0** release candidate. This distinguishes shipped, test-backed work from planned work. No item marked planned is represented as usable on the public site.

## Implemented and tested locally

- **Original Python First Flame chapter:** 10 sequential beginner lessons, objectives, explanations, commented examples, three hints, common-mistake explanations, a debugging task, and a cumulative functional boss.
- **Real Python learning engine:** CodeMirror editor, self-hosted Pyodide in a terminable module worker, separate Run and Submit actions, bounded source/output, visible stdout/stderr/tracebacks, eight-second timeout recovery, and behavior-based functional grading.
- **Progress safeguards:** sequential unlocks only after passing behavior contracts; automatic local drafts; validated First Flame-only import/export; malformed, unknown, duplicate, or out-of-order backups are rejected.
- **Learning usability:** readable text-size control, dyslexia-friendly reading mode, collapsible instructions, focus/full-screen fallback, mobile code-symbol buttons, review cycling, and a searchable First Flame Python reference.
- **Quality evidence:** automated Node contracts, live bundled-browser tests for every correct First Flame solution, one plausible broken solution for every contract, timeout/recovery, mobile viewport controls, import/export, and reference search.

## Verified public baseline

- Public URL: https://zeroleveldev.github.io/forgepath-academy/
- Stable tag: `v1.1.0`
- The live v1.1.0 Pages site has the interactive First Flame editor and worker-backed Python runner. v1.2.0 must not replace it until the tested artifact is published and its served bytes/browser flow are checked.

## Planned, not yet implemented

- **Python 120:** Eleven further quality-gated chapters; see [`PYTHON-120-BACKLOG.md`](PYTHON-120-BACKLOG.md). The current ten-lesson chapter is the only completed Python chapter.
- **Realm map and RPG systems:** rename/rebuild the map around six original realms — First Flame, Iron Citadel, Arcane Foundry, Stormbound Isles, Abyssal Forge, and Tower of Logic — then add meaningful classes, equipment, achievements, story gates, skill trees, and project bosses.
- **Other execution engines:** isolated JavaScript execution; constrained browser Bash with an explicit virtual environment; optional local runners for Bash/Linux and C; simulated-network labs only. None is currently advertised as live execution.
- **Cross-device/offline:** whole-academy versioned backup, then carefully tested service-worker caching. Current backups cover only First Flame, intentionally leaving unrelated saved progress alone.
- **iPhone verification:** mobile viewport coverage is automated. Physical iPhone Safari testing remains required before claiming physical-device compatibility.

## Chapter release gate

Before a new chapter ships: original curriculum review, objective/explanation/examples/hints/mistakes, multiple behavior checks, correct and incorrect solution runs, prerequisite/progress migration checks, desktop and mobile browser tests, release build, public-asset hash comparison, and a fresh-browser primary-flow check.
