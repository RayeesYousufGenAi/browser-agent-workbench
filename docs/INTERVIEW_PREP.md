# Interview Preparation — `browser-agent-workbench`

- **Category:** Computer Use and Browser Automation
- **Target Role:** Browser Automation Specialist
- **Architecture:** Local HTTP mock form server and stuck-action loop detector.
- **Key Design Decision:** Testing browser-agent flows against an isolated localhost form rather than live external sites.
- **Testing & Quality:** Automated unit/integration tests run offline without paid API keys (`2/2` passing).
- **Limitations:** Baseline deterministic heuristics are designed for reproducible benchmarking and should be paired with human expert review in production.
- **Common Interview Question:** *How would you extend `browser-agent-workbench` for production scale?* Add persistent storage (PostgreSQL), async worker queues, configurable rubric weights, and human-in-the-loop audit logs.
