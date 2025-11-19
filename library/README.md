# @aisql/contracts

Build APIs with Natural Language. AISQL Contracts is an agentic database for JSON contracts that allows you to prototype APIs 5x faster with deterministic mocks.

## Installation

```bash
npm install @aisql/contracts zod @google/genai
```

## Quick Start

```typescript
import { AISQLClient } from '@aisql/contracts';
import { z } from 'zod';

// 1. Initialize
const client = new AISQLClient({
  apiKey: process.env.AISQL_API_KEY
});

// 2. Define Contract
const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['admin', 'user'])
});

// 3. Query
async function main() {
  const { data, contextId } = await client.request({
    intention: "Create a new admin user named Sarah",
    contract: UserSchema
  });

  console.log(data);
  // { id: "...", name: "Sarah", email: "sarah@example.com", role: "admin" }
}

main();
```

## CLI Usage

Initialize a new project with boilerplate:

```bash
npx aisql init my-project
```

## Configuration

You can pass advanced simulation options:

```typescript
client.request({
  intention: "...",
  contract: schema,
  config: {
    latency: 500, // Simulate 500ms network delay
    errorRate: 0.1, // 10% chance of throwing an error
    temperature: 0.2 // Creativity level (0 = deterministic)
  }
});
```
