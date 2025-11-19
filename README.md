<div align="center">
<img width="1200" height="475" alt="AISQL Contracts Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# AISQL Contracts

**Build APIs with Natural Language. Prototype 5x faster with AI-powered mock generation.**

[![npm version](https://badge.fury.io/js/%40aisql%2Fcontracts.svg)](https://badge.fury.io/js/%40aisql%2Fcontracts)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Live Demo](https://ai.studio/apps/drive/1Xf3ufnIC0IDy_nsqrCTc35Ld2ToTFfVL) | [Documentation](#documentation) | [Library Package](./library/README.md)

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
git clone https://github.com/aisql/contracts.git
cd contracts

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

---

## Links

- [Library Package](./library/README.md)
- [Google AI Studio](https://aistudio.google.com) - Get your API key
- [Zod Documentation](https://zod.dev)
- [Report Issues](https://github.com/aisql/contracts/issues)

---

<div align="center">
Built with AI for developers by developers
</div>
