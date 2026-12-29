# TIVO — Fitness app portfolio showcase

TIVO is an Android and web product in development for bodyweight training, calisthenics skills, workout planning and nutrition tracking. This repository is a small, independent public demonstration prepared for portfolio review. **It is not the production application or its source tree.** All examples and figures in the demo are synthetic.

## What to explore

- A mobile-first workout catalogue with search and movement categories.
- A demo workout with set tracking and a countdown rest timer.
- A sample nutrition log with portion selection and an explicit unknown-nutrition state.
- Free skill previews and locked premium placeholders (no premium content or purchase flow).

Open `index.html` in a browser. No installation, credentials, connection to the private backend, or external services are required.

## Product engineering

The full project is being developed with a Kotlin Android client, a web client, and a FastAPI backend backed by PostgreSQL and Redis. Main engineering considerations include consistent mobile/web workflows, user-specific data isolation, a structured exercise/food catalogue, secure account and entitlement handling, and offline-friendly workout tracking. Camera-based counting is an experimental feature and requires further device evaluation.

```mermaid
flowchart LR
  A[Android client] --> B[Backend API]
  W[Web client] --> B
  B --> C[(PostgreSQL)]
  B --> D[(Redis)]
```

My work on the project includes product requirements, system design, planning the backend/client boundaries, development coordination with AI-assisted tooling, and reviewing implementation and test results. The main product is still under development.

## Privacy and scope

This repository contains only newly written showcase code and hand-curated synthetic examples. It contains no production database, account information, secrets, private media, proprietary source history or paid training material. The public demo does not authenticate users, perform payments, or transmit personal data. Nutrition amounts are illustrative, not dietary advice.

**Maintainer:** [Morteza Hasanzadeh](https://github.com/staticonair1) · [LinkedIn](https://www.linkedin.com/in/morteza-hasanzadeh-94360b2a2/).
