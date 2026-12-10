# Forgepath Academy development status

Updated for the verified **v1.13.0** public release. This distinguishes shipped, test-backed work from planned work. No item marked planned is represented as usable on the public site.

## Implemented and tested locally

- **Original Python curriculum:** 120 sequential interactive beginner lessons across twelve chapters, adding Last Light (Practical Automation and Final Projects). Every lesson includes an objective, explanation, commented example, three hints, common-mistake explanations, functional tests, an empty independent assessment, and chapter boss. Last Light ends with a separate persisted realm-mastery state and a detailed executable behavioral rubric.
- **Independent assessment:** guided practice and independent mastery are tracked separately. Assessments open with an empty editor, use behavior-based grading, preserve their own drafts, retain guided progress, and record whether mastery followed any opened guided hint.
- **Real Python learning engine:** CodeMirror editor, self-hosted Pyodide in a terminable module worker, separate Run and Submit actions, bounded source/output, visible stdout/stderr/tracebacks, eight-second timeout recovery, and behavior-based functional grading.
- **Progress safeguards:** sequential unlocks only after passing behavior contracts; automatic local drafts; validated First Flame-only import/export; malformed, unknown, duplicate, or out-of-order backups are rejected.
- **Learning usability:** readable text-size control, dyslexia-friendly reading mode, collapsible instructions, focus/full-screen fallback, mobile code-symbol buttons, review cycling, and a searchable First Flame Python reference.
- **Quality evidence:** automated Node contracts plus live bundled-browser tests for every correct and one plausible broken solution across all twelve Python chapters; independent-assessment failure/pass persistence, final realm-mastery broken/pass and persisted grade breakdown, timeout/recovery, progress migration, mobile viewport controls, import/export, and reference search are also covered.

## Verified public baseline

- Public URL: https://zeroleveldev.github.io/forgepath-academy/
- Stable predecessor tag: `v1.12.0`
- The v1.12.0 Pages artifact remains an immutable fallback. v1.13.0 completes the verified 120-lesson Python realm, including the final independent mastery project.

## Planned, not yet implemented

- **Python realm:** 120 interactive lessons, 120 distinct independent assessments, 12 cumulative chapter projects, and one executable final realm-mastery project are implemented and publicly verified in this release.
- **Realm map and RPG systems:** rename/rebuild the map around six original realms — First Flame, Iron Citadel, Arcane Foundry, Stormbound Isles, Abyssal Forge, and Tower of Logic — then add meaningful classes, equipment, achievements, story gates, skill trees, and project bosses.
- **Other execution engines:** isolated JavaScript execution; constrained browser Bash with an explicit virtual environment; optional local runners for Bash/Linux and C; simulated-network labs only. None is currently advertised as live execution.
- **Cross-device/offline:** whole-academy versioned backup, then carefully tested service-worker caching. Current backups cover only First Flame, intentionally leaving unrelated saved progress alone.
- **iPhone verification:** mobile viewport coverage is automated. Physical iPhone Safari testing remains required before claiming physical-device compatibility.

## Chapter release gate

Before a new chapter ships: original curriculum review, objective/explanation/examples/hints/mistakes, multiple behavior checks, correct and incorrect solution runs, prerequisite/progress migration checks, desktop and mobile browser tests, release build, public-asset hash comparison, and a fresh-browser primary-flow check.
