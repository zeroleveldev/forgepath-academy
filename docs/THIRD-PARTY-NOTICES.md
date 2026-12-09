# Third-party notices

Forgepath Academy's browser artifact contains original course material plus these third-party components:

- **Pyodide 314.0.8** — MPL-2.0; source and license: https://github.com/pyodide/pyodide. The runtime includes CPython and its standard library; see the CPython license at https://docs.python.org/3/license.html.
- **CodeMirror 6** (`@codemirror/state` 6.7.6, `@codemirror/view` 6.44.2, `@codemirror/lang-python` 6.2.1, `@codemirror/theme-one-dark` 6.1.3) — MIT; source and license: https://github.com/codemirror/dev.
- **esbuild 0.28.2** — MIT; build tool only: https://github.com/evanw/esbuild.
- **Playwright 1.65.0** — Apache-2.0; test tool only: https://github.com/microsoft/playwright.

The browser deploy copies the Pyodide loader, assembly module, WASM, standard-library ZIP, and lockfile from the pinned npm package. No Python packages are downloaded at run time, and no third-party Python wheels are bundled by Forgepath.
