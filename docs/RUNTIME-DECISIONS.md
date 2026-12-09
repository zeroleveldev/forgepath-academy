# Runtime decisions — Phase 1

## Verified constraints

Forgepath is a static GitHub Pages site. It has no server process, user accounts, secret store, or control over response headers. The engine therefore must run learner code in the browser and must never represent a browser worker as a hardened hostile-code sandbox.

- **Python:** Use self-hosted **Pyodide 314.0.8** in a dedicated module worker. Pyodide documents worker use for long-running synchronous computations. The app will terminate a worker after a fixed wall-clock deadline and recreate it for the next run. This is the reliable cancellation path on GitHub Pages.
- **Why not Python interrupts:** Pyodide's interrupt support needs a `SharedArrayBuffer` and cross-origin isolation headers. GitHub Pages does not offer application-controlled COOP/COEP headers, so the first release cannot depend on it.
- **JavaScript:** Use a separate module worker per run. User code cannot access the page DOM from a worker, and a timeout terminates the worker. This remains a responsiveness boundary, not a security boundary: browser APIs can still be available to JavaScript code.
- **Bash/Linux:** `just-bash` offers a JavaScript Bash-like interpreter and in-memory virtual filesystem. It is appropriate for browser exercises with an explicit command allowlist, but it is not a real Linux kernel, host filesystem, network stack, package manager, or process manager. Real Linux assignments will use a downloadable optional local runner.
- **C:** A complete in-browser compiler requires a large WASM toolchain and an audited WASI host. It would delay the Python acceptance milestone and add significant iPhone download/memory pressure. Phase 1 provides an optional local C runner; browser C compilation remains an evaluated later milestone, not a promised feature.

## Operational limits for the Python chapter

- Dedicated Python worker; terminate and replace it after **8 seconds** of learner execution.
- A separate **90-second** startup allowance covers the first Pyodide load only.
- Maximum learner source: **32 KiB**; combined captured stdout/stderr: **16 KiB**.
- Grading executes the learner source with real behavioral assertions in a clean worker state. It never awards a quest for source keywords.
- The app shows ordinary program output, tracebacks, and test feedback separately. Functional tests use only course-authored test code.
- Python can access browser interoperability APIs through Pyodide. Never enter passwords, tokens, private files, or untrusted third-party code into an exercise. The page makes no claim of secure sandboxing.

## Sources

- Pyodide worker guidance: https://pyodide.org/en/stable/usage/webworker.html
- Pyodide interruption requirements: https://pyodide.org/en/stable/usage/keyboard-interrupts.html
- just-bash package description: https://www.npmjs.com/package/just-bash
- MDN C/WASM compilation overview: https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Compiling_to_Wasm

## Build note

The minified `assets/app.js` bundle contains a CodeMirror Python completion template with a deliberate tab followed by a newline. Git's generic trailing-whitespace diagnostic therefore reports that one generated artifact line. Release validation preserves the exact bundle and applies whitespace checks to every other staged public file; it does not trim bundled program data.

## Phase 1 scope

Complete one beginner Python chapter before expanding content: plain-language teaching, commented examples, editor practice, Run output, real Python tests, hints, a debugging exercise, and a cumulative mini-project. JavaScript, Bash, C, networking, broader game systems, and the 600-lesson plan expand only after the Python engine passes browser and regression checks.
