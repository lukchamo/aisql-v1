<div align="center">

# AISQL Contracts

**Build APIs with Natural Language. Prototype 5x faster with AI-powered mock generation.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Live Demo](https://aisql-v1.vercel.app/) | [Documentation](#documentation) | [Library Package](./library/README.md)

</div>

---

## What is AISQL Contracts?

AISQL Contracts is an AI-powered platform that simulates APIs from natural language intents and typed contracts. Instead of manually writing mock data, developers define Zod schemas and describe what data they want in plain English. The AI (Google Gemini) generates realistic, schema-compliant JSON responses.

### Key Features

- **Natural Language Queries**: Describe your data needs in plain English
- **Zod Schema Validation**: Define strongly-typed contracts with runtime validation
- **Multi-Model Support**: Choose from various Gemini models (Flash, Pro)
- **Simulation Controls**: Configure latency, error rates, and creativity levels
- **Export to Production Code**: Generate OpenAPI specs, Prisma schemas, or NestJS controllers
- **No Server Setup Required**: Your API key stays local and secure

---

## Why AISQL Contracts? The BFF Approach

AISQL Contracts is designed with the **Backend for Frontend (BFF)** pattern in mind, making it an essential tool for modern frontend development.

### What is BFF?

The BFF pattern creates dedicated backend services tailored to specific frontend needs. Instead of a generic API serving all clients, each frontend (web, mobile, desktop) gets its own optimized backend layer.

### Why This Matters for Frontend Developers

1. **Rapid Prototyping Without Backend Dependencies**
   - Start building your UI immediately without waiting for backend APIs
   - Define your ideal data contracts and simulate responses instantly
   - Iterate on data structures without backend coordination

2. **Contract-First Development**
   - Define Zod schemas that serve as contracts between frontend and backend
   - Ensure type safety from API response to UI component
   - Export contracts to share with backend teams (OpenAPI, Prisma, NestJS)

3. **Realistic Mock Data for Testing**
   - Generate contextually relevant data based on natural language
   - Test edge cases with configurable error rates and latencies
   - No more Lorem Ipsum - get realistic, domain-specific data

4. **Frontend-Driven API Design**
   - Design APIs based on what your UI actually needs
   - Avoid over-fetching or under-fetching data
   - Create optimized payloads for your specific use case

### The BFF Workflow with AISQL

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Define Zod    │ --> │  Simulate with   │ --> │  Export to      │
│   Contract      │     │  Natural Language│     │  Production     │
└─────────────────┘     └──────────────────┘     └─────────────────┘
        │                        │                        │
   Type Safety           Realistic Data            OpenAPI/Prisma
   Frontend-First        Instant Testing          Backend Ready
```

---

## Use Cases

### 1. Frontend Development & Prototyping

**Scenario**: You're building a new e-commerce feature but the backend API isn't ready yet.

```typescript
// Define what you need
const intent = "Get 10 trending products with reviews and ratings";
const schema = ProductListSchema;

// Get realistic mock data instantly
const { data } = await simulate(intent, schema);
```

**Benefits**: Start UI development immediately, test with realistic data, validate UX before backend is complete.

### 2. API Design & Documentation

**Scenario**: You need to propose a new API endpoint to your backend team.

```typescript
// Design the contract
const OrderSchema = z.object({
  orderId: z.string().uuid(),
  items: z.array(ProductSchema),
  shipping: ShippingSchema,
  payment: PaymentSchema
});

// Export to OpenAPI
exportToOpenAPI(OrderSchema);
```

**Benefits**: Create clear API specifications, generate documentation automatically, align frontend and backend teams.

### 3. Testing & QA

**Scenario**: You need to test how your app handles various data states.

```typescript
// Test happy path
simulate("Get 5 orders with delivered status", OrderSchema);

// Test edge cases
simulate("Get empty cart for new user", CartSchema);
simulate("Get order with failed payment", OrderSchema, { errorRate: 0.5 });
```

**Benefits**: Test real-world scenarios, validate error handling, ensure UI resilience.

### 4. Demo & Presentations

**Scenario**: You need to demo a feature to stakeholders but don't have production data.

```typescript
// Generate compelling demo data
simulate("Get top 10 enterprise customers with high revenue", CustomerSchema);
simulate("Show analytics dashboard with growth trends", AnalyticsSchema);
```

**Benefits**: Create impressive demos, show realistic scenarios, validate product concepts.

### 5. Education & Learning

**Scenario**: Teaching API concepts or learning new frameworks.

```typescript
// Learn API patterns with instant feedback
simulate("Create a REST-like user resource", UserSchema);
simulate("Paginated list with cursor-based pagination", PaginatedSchema);
```

**Benefits**: Instant feedback loop, experiment with data structures, learn without infrastructure setup.

### 6. Hackathons & MVPs

**Scenario**: Building a product quickly with limited time and resources.

```typescript
// Rapid development without backend setup
const mvpSchemas = {
  users: UserSchema,
  products: ProductSchema,
  orders: OrderSchema
};

// Simulate entire backend in minutes
Object.entries(mvpSchemas).forEach(([name, schema]) => {
  simulate(`Get sample ${name} data`, schema);
});
```

**Benefits**: Ship faster, focus on user experience, validate ideas quickly.

---

## Quick Start

### Using the Web Playground

The Playground allows you to test AISQL Contracts without any installation:

1. **Open the app** and navigate to the **Playground**
2. **Configure your API key**: Go to the "Integration & Config" tab and enter your [Google Gemini API key](https://aistudio.google.com/apikey)
3. **Write your intent**: Describe the data you want in natural language
4. **Define your schema**: Write a Zod schema that defines your data structure
5. **Click "Simulate Request"**: Get realistic mock data instantly

#### Example

**Intent:**
```
List 5 latest electronics under $500 with high stock availability
```

**Schema:**
```typescript
import { z } from 'zod';

export const ProductSchema = z.object({
  products: z.array(z.object({
    id: z.string().uuid(),
    name: z.string(),
    category: z.enum(['Electronics', 'Clothing', 'Home']),
    price: z.number().min(0),
    stock: z.number().int().min(0),
    inStock: z.boolean(),
    features: z.array(z.string()).optional()
  })),
  totalCount: z.number(),
  lastUpdated: z.string().datetime()
});
```

### Running Locally

**Prerequisites:** Node.js 18+

```bash
# Clone the repository
git clone https://github.com/lukchamo/aisql-v1.git
cd aisql-v1

# Install dependencies
npm install

# Start development server
npm run dev
```

The app runs on `http://localhost:3000`.

> **Note**: The Playground requires you to enter your Gemini API key directly in the UI. No environment variables are needed for the web app.

---

## Using the Library

For programmatic use in your projects, install the `@aisql/contracts` package:

```bash
npm install @aisql/contracts zod @google/genai
```

```typescript
import { AISQLClient } from '@aisql/contracts';
import { z } from 'zod';

const client = new AISQLClient({
  apiKey: process.env.AISQL_API_KEY,
  projectMetadata: { domain: 'my-app' }
});

const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['admin', 'user'])
});

const { data, contextId } = await client.request({
  intention: "Create a new admin user named Sarah",
  contract: UserSchema,
  config: {
    latency: 500,
    errorRate: 0.1,
    temperature: 0.4,
    model: 'gemini-2.5-flash'
  }
});

console.log(data);
// { id: "...", name: "Sarah", email: "sarah@example.com", role: "admin" }
```

See the [Library README](./library/README.md) for full documentation.

---

## Simulation Configuration

The Playground provides several configuration options:

| Parameter | Range | Description |
|-----------|-------|-------------|
| **Latency** | 0-5000ms | Simulated network delay for testing loading states |
| **Error Rate** | 0-100% | Probability of request failure (chaos testing) |
| **Temperature** | 0-1 | AI creativity level (0 = deterministic, 1 = creative) |
| **Model** | Multiple | Gemini model selection (Flash for speed, Pro for capability) |

### Available Models

- `gemini-2.5-flash` - Latest fast model (recommended)
- `gemini-2.0-flash` - Previous fast model
- `gemini-1.5-flash` - Stable fast model
- `gemini-1.5-pro` - More capable, slower model

---

## Export to Production Code

Transform your contracts into production-ready code:

- **OpenAPI 3.1**: Generate standard API specifications
- **Prisma Schema**: Inferred database models and relations
- **NestJS**: Controllers and DTOs with class-validator decorators

Access export functionality from the sidebar menu by clicking "Export Code".

---

## Architecture

```
aisql-v1/
├── App.tsx                    # Main app with routing and global state
├── index.tsx                  # React entry point
├── types.ts                   # Shared TypeScript types
├── components/
│   ├── Playground.tsx         # Main simulation interface
│   ├── Dashboard.tsx          # Analytics dashboard
│   ├── ContractsManager.tsx   # Contract CRUD
│   ├── LandingPage.tsx        # Marketing page
│   ├── Documentation.tsx      # In-app docs
│   └── ExportModal.tsx        # Code export
├── services/
│   └── geminiService.ts       # Gemini AI integration
└── library/                   # NPM package
    └── src/
        ├── client.ts          # AISQLClient class
        └── cli.ts             # CLI tool
```

---

## Tech Stack

- **Frontend**: React 19.2 + TypeScript 5.8
- **Build**: Vite 6.2
- **Styling**: Tailwind CSS
- **Schemas**: Zod
- **AI**: Google Gemini (`@google/genai`)
- **Charts**: Recharts
- **Icons**: Lucide React

---

## Security

- **API keys are never stored on servers** - They remain in your browser's memory
- **Direct client-to-Gemini communication** - No intermediary backend
- **No tracking or analytics** - Your queries stay private

---

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Library Development

```bash
cd library
npm install
npm run build    # Compile TypeScript
```

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License - see [LICENSE](LICENSE) for details.

Copyright (c) 2025 Luis Carlos Charris Molina (Lucho con IA)

---

## Terms of Use

By using AISQL Contracts, you agree to the following terms:

1. **API Key Responsibility**: You are responsible for securing your own Google Gemini API keys
2. **Usage Limits**: Respect Google's API usage policies and rate limits
3. **Content**: You are responsible for the content generated through this tool
4. **No Warranty**: This software is provided without any warranty or guarantee

---

## Privacy Policy

AISQL Contracts respects your privacy:

- **No Data Collection**: We do not collect, store, or transmit any user data
- **Local Processing**: All API keys and queries remain in your browser
- **No Cookies**: We do not use cookies or tracking technologies
- **Third-Party Services**: When using Google Gemini, your queries are subject to Google's privacy policy

---

## Developer

**Luis Carlos Charris Molina** (Lucho con IA)

- GitHub: [@lukchamo](https://github.com/lukchamo)

---

## Roadmap

Our development roadmap for AISQL Contracts. Last updated: November 19, 2025.

### Completed (Q3-Q4 2025)

- [x] Core simulation engine with Gemini AI
- [x] Zod schema validation and parsing
- [x] Web Playground interface
- [x] Export to OpenAPI, Prisma, and NestJS
- [x] Multi-model support (Flash, Pro)
- [x] Simulation configuration (latency, error rate, temperature)
- [x] Contract management with version history
- [x] Mobile responsive design
- [x] In-app documentation

### In Progress (Q4 2025)

- [ ] **Caching System** - Cache responses for faster repeated queries
- [ ] **Batch Requests** - Simulate multiple endpoints simultaneously
- [ ] **Custom Prompts** - User-defined system instructions for AI
- [ ] **Response History** - View and compare previous simulations

### Planned (Q1 2026)

- [ ] **Team Collaboration** - Share contracts and configurations
- [ ] **GraphQL Support** - Generate GraphQL schemas and resolvers
- [ ] **VS Code Extension** - Simulate APIs directly from your editor
- [ ] **CI/CD Integration** - Automated contract testing in pipelines
- [ ] **Webhook Simulation** - Test webhook payloads and events

### Future (2026+)

- [ ] **Self-hosted Option** - Deploy your own AISQL instance
- [ ] **Multiple AI Providers** - Support for OpenAI, Anthropic, Mistral
- [ ] **API Marketplace** - Share and discover community contracts
- [ ] **Real-time Collaboration** - Live contract editing with teams
- [ ] **Analytics Dashboard** - Track usage patterns and popular schemas

### Feature Requests

Have an idea? [Open an issue](https://github.com/lukchamo/aisql-v1/issues) with the `enhancement` label.

---

## Links

- [Live Demo](https://aisql-v1.vercel.app/)
- [Library Package](./library/README.md)
- [Google AI Studio](https://aistudio.google.com) - Get your API key
- [Zod Documentation](https://zod.dev)
- [Report Issues](https://github.com/lukchamo/aisql-v1/issues)

---

<div align="center">

**AISQL Contracts** - Built with AI for developers

Developed by **Luis Carlos Charris Molina** (Lucho con IA)

[Demo](https://aisql-v1.vercel.app/) · [GitHub](https://github.com/lukchamo/aisql-v1) · [Issues](https://github.com/lukchamo/aisql-v1/issues)

</div>
