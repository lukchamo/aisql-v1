
import React from 'react';
import { Terminal, Code, Zap, BookOpen, Copy, Check, Server, Database, AlertTriangle, Shield, LayoutTemplate, Clock } from 'lucide-react';

const CodeBlock = ({ code, language = 'typescript', label }: { code: string, language?: string, label?: string }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative mt-4 mb-6 group">
      {label && (
        <div className="absolute top-0 left-0 px-3 py-1 bg-slate-800 rounded-br-lg border-r border-b border-slate-700 text-xs text-slate-400 font-mono">
          {label}
        </div>
      )}
      <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={handleCopy}
          className="p-2 bg-slate-700 text-slate-300 rounded-md hover:bg-slate-600 hover:text-white transition-colors border border-slate-600"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        </button>
      </div>
      <div className="bg-[#0b101e] border border-slate-800 rounded-xl p-6 pt-10 overflow-x-auto custom-scrollbar shadow-inner">
        <pre className="font-mono text-sm leading-relaxed text-blue-200">
          {code}
        </pre>
      </div>
    </div>
  );
};

const SectionHeader = ({ number, title, icon: Icon }: any) => (
  <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-6 mt-12 scroll-mt-24" id={title.toLowerCase().replace(/\s+/g, '-')}>
    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 text-primary border border-slate-700">
      {Icon ? <Icon size={20} /> : <span className="font-mono">{number}</span>}
    </div>
    {title}
  </h2>
);

export const Documentation: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto bg-background p-8 max-w-5xl mx-auto custom-scrollbar animate-fade-in pb-32">
      <header className="mb-12 border-b border-slate-800 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-lg shadow-primary/5">
             <BookOpen size={32} className="text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Documentation</h1>
            <p className="text-sm text-slate-500 mt-1 font-mono">v1.0.0-beta</p>
          </div>
        </div>
        <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
          The complete guide to <strong>@aisql/contracts</strong>. Learn how to simulate intelligent APIs, manage stateful contexts, and export your prototypes to production code.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Table of Contents */}
        <nav className="hidden lg:block col-span-1 space-y-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Contents</p>
          {[
            'Getting Started',
            'CLI Reference',
            'Client API',
            'Schema Design',
            'Simulation Config',
            'Production Export'
          ].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="block text-sm text-slate-400 hover:text-primary py-1 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="col-span-1 lg:col-span-3">
          {/* Section 1: Getting Started */}
          <section>
            <SectionHeader title="Getting Started" icon={Terminal} />
            <p className="text-slate-400 mb-4 leading-relaxed">
              AISQL Contracts is designed to live alongside your application code. It acts as a sophisticated mock server that resides entirely within your runtime.
            </p>
            
            <h3 className="text-lg font-semibold text-white mb-3 mt-6">Installation</h3>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex items-center gap-4 font-mono text-sm text-slate-300 mb-6">
              <Terminal size={18} className="text-slate-500" />
              <span>npm install <span className="text-primary">@aisql/contracts</span> zod @google/genai</span>
            </div>

            <h3 className="text-lg font-semibold text-white mb-3">Basic Usage</h3>
            <p className="text-slate-400 mb-4">
              The core of the library is the <code>AISQLClient</code>. It connects to the LLM backend to generate data satisfying your Zod schemas.
            </p>
            <CodeBlock label="src/mocks/api.ts" code={`import { AISQLClient } from '@aisql/contracts';
import { z } from 'zod';

const client = new AISQLClient({
  apiKey: process.env.AISQL_API_KEY, // or process.env.API_KEY
  projectMetadata: { domain: 'E-commerce' }
});

const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  role: z.enum(['admin', 'user'])
});

// Simulates: GET /users/current
export async function getCurrentUser() {
  const { data } = await client.request({
    intention: "Get the currently logged in admin user",
    contract: UserSchema
  });
  return data; 
}`} />
          </section>

          {/* Section 2: CLI Reference */}
          <section>
            <SectionHeader title="CLI Reference" icon={LayoutTemplate} />
            <p className="text-slate-400 mb-6">
              The CLI helps you scaffold new projects and manage your contract definitions.
            </p>

            <div className="space-y-6">
              <div className="border border-slate-800 rounded-xl p-6 bg-[#0b101e]">
                <h4 className="font-mono text-primary font-bold mb-2">npx aisql init &lt;project-name&gt;</h4>
                <p className="text-slate-400 text-sm mb-4">Scaffolds a new directory with a configured AISQL environment, including TypeScript config and example schemas.</p>
                <div className="bg-black/30 rounded p-3 font-mono text-xs text-slate-300">
                  $ npx aisql init my-shop<br/>
                  ✓ Creating project structure...<br/>
                  ✓ Installing dependencies...<br/>
                  ✨ Ready!
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Client API */}
          <section>
            <SectionHeader title="Client API" icon={Code} />
            
            <h3 className="text-lg font-semibold text-white mb-3 font-mono">new AISQLClient(config)</h3>
            <ul className="list-disc list-inside text-slate-400 space-y-2 mb-6 text-sm">
              <li><code>apiKey</code> (string): Your Gemini API key. Defaults to <code>process.env.API_KEY</code>.</li>
              <li><code>projectMetadata</code> (object): Global context sent with every request (e.g., domain, tone).</li>
            </ul>

            <h3 className="text-lg font-semibold text-white mb-3 font-mono">client.request(params)</h3>
            <p className="text-slate-400 mb-4 text-sm">The main method to generate data.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-400 border border-slate-800 rounded-lg overflow-hidden">
                <thead className="text-xs text-slate-300 uppercase bg-slate-900/50">
                  <tr>
                    <th className="px-6 py-3">Parameter</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr className="bg-[#0b101e]">
                    <td className="px-6 py-4 font-mono text-primary">intention</td>
                    <td className="px-6 py-4 font-mono">string</td>
                    <td className="px-6 py-4">Natural language description of the data you need.</td>
                  </tr>
                  <tr className="bg-[#0b101e]">
                    <td className="px-6 py-4 font-mono text-primary">contract</td>
                    <td className="px-6 py-4 font-mono">z.ZodSchema</td>
                    <td className="px-6 py-4">The Zod schema defining the shape of the response.</td>
                  </tr>
                  <tr className="bg-[#0b101e]">
                    <td className="px-6 py-4 font-mono text-primary">contextId</td>
                    <td className="px-6 py-4 font-mono">string (opt)</td>
                    <td className="px-6 py-4">Pass a string to maintain state/memory across requests.</td>
                  </tr>
                  <tr className="bg-[#0b101e]">
                    <td className="px-6 py-4 font-mono text-primary">config</td>
                    <td className="px-6 py-4 font-mono">SimulationConfig</td>
                    <td className="px-6 py-4">Control latency, errors, and creativity.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Schema Design */}
          <section>
            <SectionHeader title="Schema Design" icon={Shield} />
            <p className="text-slate-400 mb-4">
              To get the best results from the AI, make your Zod schemas descriptive. The engine uses <code>z.describe()</code> to understand semantic nuances.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                 <h4 className="text-sm font-bold text-red-400 mb-2 flex items-center gap-2"><AlertTriangle size={16}/> Basic Schema</h4>
                 <div className="bg-red-900/10 border border-red-900/30 rounded-lg p-4 font-mono text-xs text-red-200">
                   {`z.object({
  status: z.string(),
  data: z.any()
})`}
                 </div>
                 <p className="text-xs text-slate-500 mt-2">Ambiguous. The AI might generate random strings for status.</p>
              </div>
              <div>
                 <h4 className="text-sm font-bold text-emerald-400 mb-2 flex items-center gap-2"><Check size={16}/> Optimized Schema</h4>
                 <div className="bg-emerald-900/10 border border-emerald-900/30 rounded-lg p-4 font-mono text-xs text-emerald-200">
                   {`z.object({
  status: z.enum(['pending', 'active'])
    .describe('The current subscription state'),
  amount: z.number().min(0)
    .describe('Monthly cost in cents')
})`}
                 </div>
                 <p className="text-xs text-slate-500 mt-2">Clear constraints and descriptions guide the AI.</p>
              </div>
            </div>
          </section>

          {/* Section 5: Simulation Config */}
          <section>
            <SectionHeader title="Simulation Config" icon={Zap} />
            <p className="text-slate-400 mb-6">
              Real APIs aren't perfect. AISQL Contracts allows you to inject realism into your development environment to build resilient UIs.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <Clock size={18} className="text-yellow-400" /> Latency Simulation
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  Use <code>latency</code> to ensure your loading states (skeletons, spinners) look good and don't flicker.
                </p>
                <CodeBlock label="Loading State Test" code={`await client.request({
  intention: "Get dashboard stats",
  contract: StatsSchema,
  config: { latency: 2000 } // Forces a 2s delay
});`} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <AlertTriangle size={18} className="text-red-400" /> Chaos Mode (Error Rate)
                </h3>
                <p className="text-slate-400 text-sm mb-3">
                  Use <code>errorRate</code> to verify your Error Boundaries and retry logic handle failures gracefully.
                </p>
                 <CodeBlock label="Resilience Test" code={`await client.request({
  intention: "Process payment",
  contract: ResultSchema,
  config: { errorRate: 0.1 } // 10% of requests will throw
});`} />
              </div>
            </div>
          </section>

          {/* Section 6: Production Export */}
          <section>
            <SectionHeader title="Production Export" icon={Server} />
            <p className="text-slate-400 mb-6">
              Once you have validated your contracts and frontend interactions, use the Dashboard's <strong>Export Code</strong> feature to generate production assets.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-surface border border-slate-700 p-6 rounded-xl">
                 <div className="p-3 bg-blue-500/10 rounded-lg w-fit mb-4">
                   <Database className="text-blue-400" size={24} />
                 </div>
                 <h3 className="text-white font-bold mb-2">Prisma Schema</h3>
                 <p className="text-slate-400 text-sm mb-4">
                   The AI infers relationships (1:1, 1:N) and data types (Int, String, DateTime) to generate a <code>schema.prisma</code> file ready for your database.
                 </p>
              </div>
              <div className="bg-surface border border-slate-700 p-6 rounded-xl">
                 <div className="p-3 bg-emerald-500/10 rounded-lg w-fit mb-4">
                   <LayoutTemplate className="text-emerald-400" size={24} />
                 </div>
                 <h3 className="text-white font-bold mb-2">OpenAPI (Swagger)</h3>
                 <p className="text-slate-400 text-sm mb-4">
                   Generates a standard OAS 3.1 JSON spec. Perfect for importing into Postman or generating client SDKs for other teams.
                 </p>
              </div>
            </div>
          </section>

        </div>
      </div>
      
      <footer className="border-t border-slate-800 pt-8 mt-20 text-center text-slate-600 text-sm">
        <p>Documentation generated for AISQL Contracts v1.0.0</p>
      </footer>
    </div>
  );
};
