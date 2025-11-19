# AISQL Contracts - Product Roadmap

**Start Date**: November 19, 2025
**MVP Release**: January 14, 2026

---

## Timeline Overview

```
Nov 2025     Dec 2025     Jan 2026     Feb 2026     Mar 2026
|------------|------------|------------|------------|
  Foundation   Intelligence   DX + Export   Growth      Scale
  (Weeks 1-2)  (Weeks 3-4)   (Weeks 5-8)   (Post-MVP)  (v1.1+)
```

---

## MVP Phase (8 Weeks)

### Weeks 1-2: Foundation
**Nov 19 - Dec 3, 2025**

| Day | Milestone |
|-----|-----------|
| 1-3 | Project structure, SQLite layer |
| 4-6 | Context Manager, UUID v5 system |
| 7-10 | OpenAI integration |
| 11-14 | Entity generation from Zod |

**Deliverable**: Working `client.generate()`

---

### Weeks 3-4: Intelligence
**Dec 4 - Dec 17, 2025**

| Day | Milestone |
|-----|-----------|
| 1-4 | Intention Parser |
| 5-7 | Query cache system |
| 8-10 | FK relational inference |
| 11-14 | LLM repair loop, determinism tests |

**Deliverable**: Working `client.query()` with 95% determinism

---

### Weeks 5-6: Developer Experience
**Dec 18 - Dec 31, 2025**

| Day | Milestone |
|-----|-----------|
| 1-3 | CLI scaffold (init, generate) |
| 4-6 | CLI commands (query, export) |
| 7-10 | e-commerce example project |
| 11-14 | Documentation, error messages |

**Deliverable**: `npx aisql init my-project`

---

### Weeks 7-8: Export & Launch
**Jan 1 - Jan 14, 2026**

| Day | Milestone |
|-----|-----------|
| 1-4 | OpenAPI 3.1 exporter |
| 5-7 | Prisma schema exporter |
| 8-10 | E2E tests, bug fixes |
| 11-12 | npm publish |
| 13-14 | Beta launch, feedback |

**Deliverable**: Published @aisql/contracts on npm

---

## Post-MVP Roadmap

### v1.1 - Backend Generation
**Target**: February 2026

Features:
- [ ] NestJS controller scaffolding
- [ ] Express route generation
- [ ] MCP server export (Claude Code, Cursor)
- [ ] Healthcare industry template
- [ ] Fintech industry template

Success Metric: 50 active projects

---

### v1.2 - Visualization
**Target**: March 2026

Features:
- [ ] Web dashboard (context explorer)
- [ ] Entity relationship viewer
- [ ] Query history & analytics
- [ ] Multi-LLM support (Claude, Gemini)
- [ ] Context snapshots & time-travel

Success Metric: 100 active projects

---

### v2.0 - Platform
**Target**: Q2 2026

Features:
- [ ] Cloud hosting option
- [ ] Team collaboration
- [ ] Context marketplace
- [ ] Enterprise SSO
- [ ] Advanced analytics

Success Metric: Seed funding pursuit

---

## Growth Targets

| Month | Active Projects | npm Downloads/Week |
|-------|-----------------|-------------------|
| Jan 2026 | 20 | 500 |
| Feb 2026 | 50 | 2,000 |
| Mar 2026 | 100 | 5,000 |
| Jun 2026 | 500 | 20,000 |
| Dec 2026 | 2,000 | 100,000 |

---

## Key Milestones

### 2025
- [x] PRD completed (Nov 19)
- [ ] MVP development start (Nov 19)
- [ ] Foundation complete (Dec 3)
- [ ] Intelligence complete (Dec 17)
- [ ] DX complete (Dec 31)

### 2026 Q1
- [ ] MVP launch (Jan 14)
- [ ] 20 beta users (Jan 21)
- [ ] v1.1 release (Feb)
- [ ] 50 active projects (Feb)
- [ ] v1.2 release (Mar)

### 2026 Q2-Q4
- [ ] 500 active projects
- [ ] Seed funding
- [ ] v2.0 platform launch
- [ ] 2,000 active projects

---

## Technical Debt Schedule

### During MVP
- Minimal refactoring
- Focus on features

### Post-MVP
- Week 9-10: Code cleanup
- Week 11-12: Performance optimization
- Monthly: Dependency updates

---

## Dependencies & Blockers

### External Dependencies
- OpenAI API stability
- npm registry access
- Zod v3 compatibility

### Potential Blockers
- LLM cost overruns → Implement usage limits
- Determinism issues → Additional caching layers
- Low adoption → Increase marketing, improve DX

---

## Review Schedule

| Date | Review Type |
|------|-------------|
| Dec 3 | Week 2 Gate |
| Dec 17 | Week 4 Gate |
| Dec 31 | Week 6 Gate |
| Jan 14 | MVP Launch Gate |
| Jan 28 | Post-launch review |
| Feb 28 | v1.1 planning |
