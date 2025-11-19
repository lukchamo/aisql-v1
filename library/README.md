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

## API Reference

### AISQLClient

#### Constructor

```typescript
const client = new AISQLClient({
  apiKey: string,              // Required: Your Gemini API key
  projectMetadata?: {          // Optional: Project context for AI
    domain?: string,
    [key: string]: any
  }
});
```

#### request()

```typescript
const response = await client.request<T extends z.ZodType>({
  intention: string,           // Natural language description
  contract: T,                 // Zod schema
  contextId?: string,          // Optional: Maintain conversation context
  config?: SimulationConfig    // Optional: Advanced configuration
});
```

**Returns:**

```typescript
{
  data: z.infer<T>,           // Validated data matching your schema
  contextId: string,          // Context ID for follow-up requests
  traceId: string,            // Unique trace ID for debugging
  metadata: {
    source: 'llm' | 'cache',
    confidence: number,
    model: string
  }
}
```

## Configuration

Pass advanced simulation options to fine-tune behavior:

```typescript
client.request({
  intention: "...",
  contract: schema,
  config: {
    latency: 500,              // Simulate network delay (ms)
    errorRate: 0.1,            // Chaos testing - 10% chance of error
    temperature: 0.2,          // Creativity level (0 = deterministic)
    model: 'gemini-2.5-flash'  // Gemini model to use
  }
});
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `latency` | number | 0 | Simulated network delay in milliseconds |
| `errorRate` | number | 0 | Probability of request failure (0-1) |
| `temperature` | number | 0.4 | AI creativity level (0 = deterministic, 1 = creative) |
| `model` | string | 'gemini-2.5-flash' | Gemini model to use |

### Available Models

- `gemini-2.5-flash` - Latest fast model (default, recommended)
- `gemini-2.0-flash` - Previous fast model
- `gemini-1.5-flash` - Stable fast model
- `gemini-1.5-pro` - More capable, slower model

## CLI Usage

Initialize a new project with boilerplate:

```bash
npx aisql init my-project
```

This creates a new directory with:
- Basic project structure
- Example contracts
- TypeScript configuration
- Package.json with dependencies

## Environment Variables

The client looks for API keys in this order:

1. `apiKey` passed to constructor
2. `AISQL_API_KEY` environment variable
3. `API_KEY` environment variable

```bash
# .env
AISQL_API_KEY=your_gemini_api_key_here
```

## Examples

### Basic Query

```typescript
const ProductSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  price: z.number().positive(),
  inStock: z.boolean()
});

const { data } = await client.request({
  intention: "Get a laptop under $1000",
  contract: ProductSchema
});
```

### With Context (Follow-up Queries)

```typescript
// Initial query
const { data, contextId } = await client.request({
  intention: "Create a shopping cart with 3 items",
  contract: CartSchema
});

// Follow-up using same context
const { data: updatedCart } = await client.request({
  intention: "Remove the most expensive item",
  contract: CartSchema,
  contextId  // Maintains conversation context
});
```

### Array Response

```typescript
const ProductListSchema = z.object({
  products: z.array(z.object({
    id: z.string().uuid(),
    name: z.string(),
    category: z.enum(['Electronics', 'Clothing', 'Home']),
    price: z.number()
  })),
  totalCount: z.number()
});

const { data } = await client.request({
  intention: "List 10 electronics under $500",
  contract: ProductListSchema
});

console.log(data.products.length); // 10
```

### Chaos Testing

```typescript
// Simulate unreliable network for testing error handling
const { data } = await client.request({
  intention: "Get user profile",
  contract: UserSchema,
  config: {
    latency: 2000,    // 2 second delay
    errorRate: 0.3    // 30% failure rate
  }
});
```

### Deterministic Mode (for Testing)

```typescript
// Use temperature 0 for consistent results in unit tests
const { data } = await client.request({
  intention: "Get test user",
  contract: UserSchema,
  config: {
    temperature: 0
  }
});
```

## Error Handling

The client throws descriptive errors:

```typescript
try {
  const { data } = await client.request({
    intention: "...",
    contract: schema
  });
} catch (error) {
  if (error.message.includes('Contract Violation')) {
    // Zod validation failed - AI generated invalid data
    console.error('Schema mismatch:', error.message);
  } else if (error.message.includes('API Key')) {
    // Missing or invalid API key
    console.error('Auth error:', error.message);
  } else {
    // Other errors (network, etc.)
    console.error('Error:', error.message);
  }
}
```

## Tips for Better Results

1. **Use `.describe()` on Zod fields** to guide the AI:
   ```typescript
   z.object({
     email: z.string().email().describe('Company email ending in @company.com')
   });
   ```

2. **Be specific in your intentions** - "Get 5 premium users from California" is better than "Get some users"

3. **Use enums for constrained values** - The AI respects enum constraints

4. **Lower temperature for consistency** - Use `temperature: 0` for deterministic results in tests

## TypeScript Support

Full TypeScript support with type inference from Zod schemas:

```typescript
const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email()
});

// Type is automatically inferred
const { data } = await client.request({
  intention: "Get a user",
  contract: UserSchema
});

// data is typed as { id: string, name: string, email: string }
console.log(data.name); // TypeScript knows this is a string
```

## License

MIT
