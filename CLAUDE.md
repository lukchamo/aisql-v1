# CLAUDE.md - AISQL Contracts

## Project Overview

AISQL Contracts is an AI-powered platform that simulates APIs from natural language intents and typed contracts. It enables developers to prototype APIs 5x faster by generating realistic mock data based on Zod schemas and natural language queries.

**Core Concept**: Instead of manually writing mock data, developers define Zod contracts and describe what data they want in natural language. The AI (Google Gemini) generates realistic, schema-compliant JSON responses.

## Architecture

The project consists of two main parts:

### 1. Web Application (Root)
A React-based dashboard for managing contracts, simulating API requests, and exporting code.

### 2. Library Package (`/library`)
A publishable npm package (`@aisql/contracts`) for programmatic use and CLI tooling.

## Directory Structure

```
aisql-v1/
├── App.tsx                    # Main application component with routing and state
├── index.tsx                  # React entry point
├── index.html                 # HTML template with Tailwind config
├── types.ts                   # Shared TypeScript types and interfaces
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
├── components/
│   ├── Dashboard.tsx          # Analytics dashboard with charts (recharts)
│   ├── Playground.tsx         # Main simulation interface
│   ├── ContractsManager.tsx   # Contract CRUD and version history
│   ├── LandingPage.tsx        # Marketing landing page
│   ├── Documentation.tsx      # In-app documentation
│   └── ExportModal.tsx        # Export to OpenAPI/Prisma/NestJS
├── services/
│   └── geminiService.ts       # Gemini AI integration for simulation
└── library/                   # Publishable npm package
    ├── package.json           # Library package config
    ├── tsconfig.json          # Library TypeScript config
    └── src/
        ├── index.ts           # Library exports
        ├── client.ts          # AISQLClient class
        ├── cli.ts             # CLI tool (npx aisql)
        └── types.ts           # Library-specific types
```

## Tech Stack

- **Frontend Framework**: React 19.2
- **Build Tool**: Vite 6.2
- **Language**: TypeScript 5.8
- **Styling**: Tailwind CSS (via CDN in index.html)
- **Schema Validation**: Zod
- **AI Backend**: Google Gemini (`@google/genai`)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Fonts**: Inter (sans), Fira Code (mono)

## Development Workflow

### Running Locally

```bash
# Install dependencies
npm install

# Set API key in .env.local
GEMINI_API_KEY=your_api_key_here

# Start development server
npm run dev
```

The app runs on `http://localhost:3000`.

### Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Library Development

```bash
cd library
npm install
npm run build  # Compile TypeScript
```

## Key Conventions

### TypeScript

- **Target**: ES2022
- **Module System**: ESNext with bundler resolution
- **Path Aliases**: `@/*` maps to root directory
- **JSX**: react-jsx transform
- **No explicit emit** - Vite handles compilation

### React Patterns

1. **Functional Components**: All components use React.FC with explicit props interfaces
2. **State Management**: Local state with useState, state lifted to App.tsx for cross-component sharing
3. **Component Props**: Always define explicit interfaces (e.g., `PlaygroundProps`, `ContractsManagerProps`)

### Styling

- **Tailwind CSS**: Utility-first classes
- **Dark Theme**: `dark` class on HTML element
- **Custom Colors** (defined in index.html):
  - `background`: #0f172a (slate-900)
  - `surface`: #1e293b (slate-800)
  - `primary`: #6366f1 (indigo-500)
  - `secondary`: #8b5cf6 (violet-500)
  - `accent`: #38bdf8 (sky-400)

### Code Style

- No semicolons required (TypeScript handles it)
- Arrow functions for event handlers
- Descriptive variable names
- Component files match export names

## Key Types

### Core Types (types.ts)

```typescript
// Navigation
enum View { HOME, DASHBOARD, PLAYGROUND, EXPORTS, SETTINGS, DOCS }

// API Simulation
interface SimulationResponse {
  contextId: string;
  data: any;
  traceId: string;
  metadata: {
    source: 'llm' | 'cache';
    confidence: number;
    model: string;
  };
  error?: string;
}

// Configuration
interface SimulationConfig {
  latency: number;   // 0-5000ms
  errorRate: number; // 0.0-1.0
  temperature: number; // 0.0-1.0
}

// Contract Management
interface Contract {
  id: string;
  name: string;
  description: string;
  schema: string;
  version: string;
  lastUpdated: string;
  tags: string[];
  domain: string;
  history: ContractVersion[];
}
```

## Environment Variables

- `GEMINI_API_KEY` - Google Gemini API key (required)
- `API_KEY` - Alternative name for Gemini API key

Vite exposes these via `process.env.API_KEY` and `process.env.GEMINI_API_KEY`.

## AI Integration

### Gemini Service (`services/geminiService.ts`)

Two main functions:

1. **`simulateApiRequest(intent, schema, contextId?, config?)`**
   - Generates JSON data from natural language intent
   - Uses `gemini-2.5-flash` model
   - Returns `SimulationResponse`

2. **`generateCodeExport(schema, type)`**
   - Converts Zod schemas to production code
   - Supports: OpenAPI, Prisma, NestJS
   - Uses `gemini-3-pro-preview` model

### System Prompt Pattern

The AI is instructed to:
- Strictly adhere to provided Zod schemas
- Generate realistic, diverse data
- Return only JSON (no markdown)
- Maintain consistency with contextId

## Component Guide

### App.tsx
- Manages global state (intent, schema, contracts)
- Handles routing between views
- Sidebar navigation

### Playground.tsx
- Main simulation interface
- Two tabs: Simulator (input/output) and Integration (config/code)
- Controls: latency, error rate, temperature sliders

### ContractsManager.tsx
- CRUD operations for contracts
- Version history with restore capability
- Search and filter functionality

### Dashboard.tsx
- Displays mock analytics (static data currently)
- Uses Recharts for visualizations

### ExportModal.tsx
- Generates production code from schemas
- Three export types: OpenAPI, Prisma, NestJS

## Library Package

### AISQLClient

```typescript
import { AISQLClient } from '@aisql/contracts';
import { z } from 'zod';

const client = new AISQLClient({
  apiKey: process.env.AISQL_API_KEY,
  projectMetadata: { domain: 'my-app' }
});

const { data, contextId } = await client.request({
  intention: "Get latest products",
  contract: ProductSchema,
  config: { latency: 500, temperature: 0.4 }
});
```

### CLI

```bash
npx aisql init <project-name>  # Scaffold new project
```

## Common Tasks

### Adding a New Component

1. Create file in `/components`
2. Export named component with explicit props interface
3. Import in App.tsx
4. Add to view routing in main content area

### Modifying AI Behavior

Edit `services/geminiService.ts`:
- `systemInstruction` - Adjust AI personality/rules
- `temperature` - Control creativity (0 = deterministic)
- `responseMimeType` - Keep as "application/json"

### Adding a New Contract Type

Update `types.ts`:
- Add new interface
- Update related types
- Export from types file

### Styling Guidelines

- Use Tailwind utility classes
- Follow existing color scheme (primary, secondary, accent)
- Use `bg-surface` for card backgrounds
- Use `border-slate-700` or `border-slate-800` for borders
- Transitions: `transition-colors` or `transition-all`

## Important Notes

### Security
- Never commit API keys to git
- API keys should be in `.env.local` (gitignored)

### Performance
- Components are not memoized - add React.memo for expensive renders
- Charts use ResponsiveContainer for proper sizing

### State Persistence
- All state is in-memory (localStorage not implemented)
- Contracts are mock data in App.tsx

### Browser Support
- Uses ES2022 features
- Requires modern browser with ESM support
- Import maps in index.html load dependencies from CDN

## Testing

No tests are currently implemented. Consider adding:
- Unit tests for utility functions
- Component tests with React Testing Library
- E2E tests for simulation flow

## Deployment

Build the project:
```bash
npm run build
```

Output goes to `/dist`. Deploy to any static hosting (Vercel, Netlify, etc.).

## Resources

- [Zod Documentation](https://zod.dev)
- [Google Gemini AI](https://ai.google.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Lucide Icons](https://lucide.dev)
