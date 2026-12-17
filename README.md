# browser-agent-workbench

> **Local Sandbox Form Server & Browser-Agent Evaluator** — Part of Rayees Yousuf's AI Evaluation, Agentic AI & Software Engineering Portfolio.

[![Category](https://img.shields.io/badge/Category-Computer%20Use%20and%20Browser%20Automation-0EA5E9?style=flat-square)](https://rayeesyousufgenai.github.io/rayees-ai-engineering-portfolio/)
[![Stack](https://img.shields.io/badge/Stack-Node.js-339933?style=flat-square)](#technology-stack)
[![Tests](https://img.shields.io/badge/Tests-2%2F2%20Passing-10B981?style=flat-square)](#testing)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square)](LICENSE)

## 1. Problem & Relevance
Provides an isolated localhost HTML/JSON form server (`GET /`, `POST /submit`) and stuck-action loop detector for testing browser agents safely.

**Who uses this:** Browser automation engineers and QA testers.  
**Target Role Alignment:** `Browser Automation Specialist`

## 2. Key Features
- **Zero-Dependency Core:** Runs completely offline without paid API keys or external SaaS dependencies.
- **Deterministic & Reproducible:** Clear pass/fail criteria and structured JSON/dict outputs suitable for CI gates.
- **Automated Verification:** Includes unit/integration tests and GitHub Actions CI (`ci.yml`).
- **Transparent Provenance:** Built for reproducible evaluation and clearly separates synthetic fixtures from human-authored ground truth.

## 3. Architecture
```text
Input / Fixture  ──▶  Core Engine (src/sandbox-server.mjs)  ──▶  Structured Output (201 Created ticket JSON + loop detection)
                             │
                             ▼
                    Automated Tests (tests/sandbox.test.mjs)
```

## 4. Technology Stack
- **Language / Runtime:** Node.js (Node.js 20+ ESM)
- **Testing:** `node --test`
- **CI/CD:** GitHub Actions (`.github/workflows/ci.yml`)

## 5. Installation & Quick Start
```bash
git clone https://github.com/RayeesYousufGenAi/browser-agent-workbench.git
cd browser-agent-workbench
```

### Usage
```bash
npm test
```
Expected output structure: `201 Created ticket JSON + loop detection`.

## 6. Testing
Run the full automated test suite locally:
```bash
npm test
```
Verified status: **2/2 tests passing** (`0` failures).

## 7. Known Limitations
- Uses deterministic baseline heuristics so benchmarks run offline and reproducibly without paid LLM inference costs.
- Should be paired with domain-expert human review when deploying to high-stakes production workflows.

## 8. Security & Privacy
- Never commit API keys, credentials, or confidential data; see [SECURITY.md](SECURITY.md).
- All included fixtures are synthetic or isolated educational test cases.

## 9. Roadmap
- Add optional live LLM/Ollama adapter alongside the deterministic baseline.
- Expand benchmark fixture coverage and export HTML/Markdown summary reports.

## 10. License & Maintainer
- **License:** [MIT](LICENSE)
- **Maintainer:** **Rayees Yousuf** — [GitHub](https://github.com/RayeesYousufGenAi) • [LinkedIn](https://linkedin.com/in/rayeesyousuf) • [Portfolio](https://rayeesyousuf.is-a.dev)
- *Disclosure:* Engineered with AI-assisted development workflows and verified via automated test execution.
