# AISQL Contracts - Project Planning

**Version**: MVP 1.0
**Date**: November 19, 2025
**Status**: Ready for Implementation

---

## Project Overview

**Product**: @aisql/contracts
**Type**: NPM Library (TypeScript/Node.js)
**Timeline**: 8 weeks
**Goal**: Validate 5x faster API prototyping with 95% determinism

---

## Success Criteria

| Metric | Target | Measure |
|--------|--------|---------|
| Adoption | 20 active projects | npm downloads + telemetry |
| Time to Value | < 15 min | First query completion |
| Determinism | ≥ 95% | Automated tests |
| NPS | > 40 | Beta user survey |
| Tutorial Completion | > 60% | CLI telemetry |

---

## Team & Roles

| Role | Responsibility |
|------|----------------|
| Product/Tech Lead | Architecture, roadmap decisions |
| Core Developer | Engine implementation |
| DX Engineer | CLI, docs, examples |
| QA | Testing, determinism validation |

---

## Technical Decisions

### Stack
- **Runtime**: Node.js 20+ (Bun compatible)
- **Language**: TypeScript 5+
- **Validation**: Zod 3+
- **Storage**: SQLite (better-sqlite3)
- **LLM**: OpenAI GPT-4o (JSON mode)
- **CLI**: Commander.js
- **Tests**: Vitest

### Architecture Principles
1. Local-first (no cloud dependency for MVP)
2. Deterministic by default
3. Contract-driven development
4. Minimal dependencies

---

## Development Phases

### Phase 1: Foundation (Weeks 1-2)
**Focus**: Core engine

Tasks:
- [ ] Project setup (monorepo structure)
- [ ] SQLite storage layer
- [ ] Context Manager
- [ ] UUID v5 deterministic ID generation
- [ ] OpenAI integration
- [ ] Basic entity generation from Zod

Deliverable: `client.generate()` working

---

### Phase 2: Intelligence (Weeks 3-4)
**Focus**: Query system

Tasks:
- [ ] Intention Parser v1
- [ ] Query cache system
- [ ] Relational inference (FK detection)
- [ ] LLM repair loop
- [ ] Determinism tests

Deliverable: `client.query()` with cache

---

### Phase 3: Developer Experience (Weeks 5-6)
**Focus**: Usability

Tasks:
- [ ] CLI commands (init, generate, query, export)
- [ ] e-commerce example project
- [ ] README documentation
- [ ] Error message improvements
- [ ] TypeScript types polish

Deliverable: `npx aisql init` working

---

### Phase 4: Export & Launch (Weeks 7-8)
**Focus**: Production ready

Tasks:
- [ ] OpenAPI 3.1 export
- [ ] Prisma schema export
- [ ] E2E test suite
- [ ] npm publish
- [ ] Beta launch (20 users)
- [ ] Feedback collection

Deliverable: Published @aisql/contracts

---

## Risk Management

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| High LLM costs | Medium | High | Aggressive caching, Faker fallback |
| Poor determinism | Medium | Critical | Seed, temp=0, JSON mode |
| Low adoption | Medium | High | Beta onboarding, quick iteration |
| Export bugs | Low | Medium | Strict validation, manual QA |

---

## Resource Requirements

### Infrastructure
- OpenAI API key (GPT-4o)
- npm organization (@aisql)
- GitHub repository
- Discord server (community)

### Budget Estimate (MVP)
- LLM API: ~$500/month
- Infrastructure: $0 (local-first)
- Domain/hosting: ~$50/month

---

## Quality Gates

### Week 2 Gate
- [ ] Generate 50 products from schema
- [ ] All pass Zod validation
- [ ] Consistent IDs with same seed

### Week 4 Gate
- [ ] Same query returns same result
- [ ] Cache hit rate > 70%
- [ ] FK relationships work

### Week 6 Gate
- [ ] npx aisql init creates valid project
- [ ] Example runs without errors
- [ ] < 15 min to first query

### Week 8 Gate
- [ ] OpenAPI export validates
- [ ] Prisma export generates
- [ ] 20 beta users onboarded

---

## Communication Plan

### Weekly
- Progress update (internal)
- Todo list review

### Bi-weekly
- Demo to stakeholders
- Risk assessment

### End of Sprint
- Retrospective
- Next sprint planning

---

## Post-MVP Planning

### v1.1 (Month 3)
- NestJS/Express scaffolding
- MCP server export
- Additional industry templates

### v1.2 (Month 4-5)
- Web dashboard
- Multi-LLM support
- Context snapshots

### v2.0 (Month 6+)
- Cloud hosting option
- Marketplace (industry contexts)
- Enterprise features
