# Software Requirements Specification (SRS)
## Project: ContextTree

---

## 1. Project Scope & Objective

ContextTree addresses the gap between local codebases and the finite context windows of Large Language Models (LLMs). Developers frequently need to provide an LLM with a structured, token-efficient snapshot of a project's file tree and source content for tasks such as code review, onboarding, refactoring, or documentation generation.

The objective is to build a CLI/web utility that recursively scans a target directory, applies exclusion rules, and serializes the folder structure and file contents into a single, AI-optimized text artifact suitable for direct ingestion into an LLM prompt.

---

## 2. Tech Stack & Delivery Methods

| Method | Stack | Package/Entry Point | Install Requirement |
|---|---|---|---|
| `npx` | TypeScript | `npx contexttree` | None (zero-install) |
| `npm` | TypeScript | `npm i -g contexttree` | Global Node install |
| `pip` | Python | `pip install contexttree` | Python environment |
| Web Dashboard | Next.js | Browser-based, drag-and-drop | None (client-side only, via File System Access API for local-only processing) |

---

## 3. Core Features

### 3.1 Automated `.gitignore` Parsing and Exclusion
- Must parse and honor `.gitignore` rules (including nested `.gitignore` files) without manual configuration.
- Must support an optional supplementary `.aiignore` (or equivalent) file for tool-specific exclusions.

### 3.2 Output Formatting Options
- **Markdown**: Directory tree plus fenced code blocks per file, annotated with relative file paths.
- **XML/AI Tags**: Structured tags (e.g., `<file path="...">...</file>`) optimized for models that parse structured delimiters more reliably than Markdown.

### 3.3 Token Estimation Integration
- Must compute and display an estimated token count (per-file and total) prior to or alongside output generation, using a standard tokenizer library, to help users stay within target model context limits.

---

## 4. Security & Privacy

- **Local-Only Execution**: All scanning, parsing, and serialization must occur entirely on the user's machine (CLI) or within the browser sandbox (web dashboard, via File System Access API). No file contents are transmitted to any external server.
- **Zero-Permission Credential Syncing**: The tool must not request, store, or transmit any credentials, API keys, or authentication tokens. No network calls are required for core functionality.
- **Automatic Redaction of Sensitive Files**: The tool must maintain a default-exclude list of known sensitive file patterns (e.g., `.env`, `.env.*`, `id_rsa`, `id_rsa.pub`, `*.pem`, `*.key`) and exclude or redact their contents by default, regardless of `.gitignore` status.

---

## 5. Architecture Setup

The project will be organized as a unified, cross-platform monorepo containing:

- **TypeScript Core**: Node-based scanning/serialization engine and CLI, published to npm (consumed via `npx` or global install).
- **Python Package**: A parallel implementation or binding layer, published to PyPI (`pip`), sharing core logic/specification with the TypeScript core where feasible.
- **Next.js Web Dashboard**: Client-side web application (drag-and-drop UI) sharing the same core parsing/formatting logic, compiled/bundled for browser execution.

A shared internal specification (exclusion rules, output schema, redaction list) must be maintained as a single source of truth consumed by all three surfaces to prevent behavioral drift between implementations.
