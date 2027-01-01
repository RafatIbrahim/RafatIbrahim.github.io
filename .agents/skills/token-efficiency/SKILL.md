---
name: token-efficiency
description: Use for software development tasks to limit context, searches, edits and output while preserving correctness, security and necessary verification.
---

# Token-efficient development

## Scope the work

- Implement small tasks directly. For complex tasks, give a short actionable plan covering the change and how to verify it.
- Reuse established project knowledge and relevant documentation. Use subagents only when the user explicitly requests them.
- Never trade correctness, security or necessary verification for fewer tokens. Expand scope when evidence shows a dependency, risk or verification gap.

## Gather only relevant context

- Start with targeted `rg` searches for symbols, strings or paths before opening files. Search the narrowest likely directory. Scan the whole repository only when necessary.
- Exclude `node_modules`, `vendor`, `build`, `dist`, generated files, lockfiles and binary assets from general searches. Inspect them directly only when relevant.
- Prefer positive file filters and bounded output. For example, adapt this PowerShell search to the actual task and stack.

  ```powershell
  rg -n -M 180 -g '*.{ts,tsx,scss}' -g '!**/{node_modules,vendor,build,dist,generated}/**' -g '!*.generated.*' 'SymbolName' src/components | Select-Object -First 20
  ```

- Open only directly relevant files. Read specific ranges in large files and reuse unchanged excerpts. Avoid complete file dumps and large JSON responses. Select only needed fields.
- Filter noisy terminal logs to failures, useful context and summaries. Preserve exit status and inspect additional output when a result is ambiguous.

## Change and verify

- Prefer the smallest complete change that fits existing patterns. Avoid unrelated refactoring, speculative abstractions and documentation unless requested or necessary.
- Run focused tests during development. Broaden verification for shared behavior, integration risks, release requirements or explicit requests.
- Use browser checks when visual or interactive behavior matters. Reuse observations and repeat screenshots only for changed states, relevant variants or unresolved issues.
- Keep progress updates and final summaries concise. Report material changes, verification results and any remaining limitations.
