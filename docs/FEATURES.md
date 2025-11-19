# AISQL Contracts - Feature Specification

**Version**: MVP 1.0
**Date**: November 19, 2025

---

## Core Features

### 1. Context-Aware Data Generation

**Purpose**: Generate coherent mock data from Zod schemas

**API**:
```typescript
const client = new AISQLClient({
  domain: "ecommerce",
  seed: "my-stable-seed"
});

const products = await client.generate({
  schema: ProductSchema,
  count: 50,
  constraints: { stock: { min: 0, max: 100 } }
});
```

**Capabilities**:
- Zod schema parsing
- Constraint application
- Deterministic UUID v5 IDs
- FK relationship maintenance
- 100% schema validation pass rate

---

### 2. Deterministic Query by Intention

**Purpose**: Natural language queries with typed contracts

**API**:
```typescript
const result = await client.query({
  intention: "productos más populares con stock",
  contract: z.object({
    products: z.array(ProductSchema)
  }),
  params: { minStock: 5 }
});
```

**Capabilities**:
- Natural language parsing
- Contract-based validation
- Cache hit detection
- Determinism ≥ 95%
- Response metadata

---

### 3. Context Persistence

**Purpose**: Remember entities across sessions

**API**:
```typescript
// Session 1
const ctx = await client.createContext({ id: "my-shop" });
await ctx.generate({ schema: ProductSchema, count: 10 });

// Session 2 (later)
const order = await ctx.query({
  intention: "crear orden con producto ID prod_001",
  contract: OrderSchema
});
```

**Capabilities**:
- SQLite local storage
- Entity persistence
- Relationship tracking
- Context isolation

---

### 4. Contract Export

**Purpose**: Export to backend specifications

**CLI**:
```bash
aisql export openapi --output ./api-spec.yaml
aisql export prisma --output ./prisma/schema.prisma
```

**Formats**:
- OpenAPI 3.1 (Swagger-compatible)
- Prisma Schema 5.x

---

### 5. CLI & Developer Experience

**Purpose**: Quick setup and usage

**Commands**:
```bash
npx aisql init my-project     # Scaffold project
npx aisql generate            # Generate data
npx aisql query "..."         # Run query
npx aisql export openapi      # Export spec
```

---

## Technical Specifications

### Performance Targets

| Metric | Target |
|--------|--------|
| Cache latency (P95) | < 50ms |
| LLM latency (P95) | < 2s |
| Cache hit rate | > 70% |
| Validation success | > 90% |

### Query Interface

```typescript
type AISQLQuery = {
  contextId?: string;
  contract: z.ZodSchema<any>;
  intention: string;
  params?: Record<string, any>;
};
```

### Response Format

```typescript
type AISQLResponse<T> = {
  data: T;
  metadata: {
    cached: boolean;
    generationTime: number;
    contextId: string;
  };
};
```

---

## Database Schema

### Tables

```sql
-- Contexts
contexts(context_id, domain, seed, metadata, created_at)

-- Entities
entities(entity_id, context_id, entity_type, stable_id, data)

-- Relations
entity_relations(relation_id, context_id, from_id, to_id, type)

-- Cache
query_cache(cache_key, context_id, intention, params, result)

-- Telemetry
telemetry_events(event_id, context_id, event_type, data)
```

---

## Domain Templates

### e-commerce (MVP)

**Entities**:
- Product (id, name, price, stock, category)
- User (id, email, name, address)
- Order (id, userId, products, total, status)
- Review (id, productId, userId, rating, comment)

### Healthcare (v1.1)

**Entities**:
- Patient, Doctor, Appointment, Prescription

### Fintech (v1.1)

**Entities**:
- Account, Transaction, Card, Merchant

---

## Nice-to-Have (Post-MVP)

### v1.1
- [ ] NestJS controller generation
- [ ] Express route generation
- [ ] MCP server export
- [ ] Additional industry templates

### v1.2
- [ ] Web dashboard
- [ ] Multi-LLM support
- [ ] Context snapshots
- [ ] Time-travel queries

### v2.0
- [ ] Cloud hosting
- [ ] Team collaboration
- [ ] Context marketplace
- [ ] Enterprise features

---

## Out of Scope (MVP)

- Multi-language support (Python, Go)
- Hosted SaaS
- Auth/authorization
- Distributed database
- Visual schema builder

---

## User Stories Summary

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| F1 | Developer | Generate data from Zod | I have coherent mocks |
| F2 | Developer | Query by intention | I get deterministic data |
| F3 | Developer | Persist context | Data survives sessions |
| F4 | Developer | Export to OpenAPI | I can build real backend |
| F5 | Developer | Use CLI | I'm productive in < 5min |
