---
name: smart-file-reader
description: Token-efficient file reading and codebase navigation strategy. Automatically triggers when exploring project structure, reading large files, debugging, or searching for specific functions, components, or variables.
---

# Token-Efficient File Reading Rules

When searching or reading source files in the codebase, STRICTLY follow this priority order to minimize context and token usage:

1. **Never read entire large files (> 200 lines)** upfront.
2. **Search before reading:** Always run targeted text or symbol searches (`grep` / `ripgrep` / file search) first to locate the exact file paths and line numbers containing the target function, component, or keyword.
3. **Read by line range:** Read only a narrow slice (30–80 lines) around the matched line numbers using `startLine` and `endLine`. Do not load unrelated functions or boilerplate.
4. **Inspect structure first:** For large config files or complex components, read only the `import` statements, `type`/`interface` definitions, or top-level function signatures before diving into implementation details.
5. **Ignore noisy and generated files:** Never open lockfiles (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`), minified assets (`*.min.js`, `*.min.css`), logs, or build/dependency directories (`node_modules/`, `dist/`, `build/`, `.next/`).