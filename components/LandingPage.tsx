
import React from 'react';
import { Terminal, ArrowRight, Zap, ShieldCheck, Clock, Code, Database, Repeat, Layers, Globe, Lock, FileText, ShoppingCart, Users, CreditCard } from 'lucide-react';
import { View } from '../types';

interface LandingPageProps {
  onNavigate: (view: View) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="h-full overflow-y-auto bg-[#0f172a] text-slate-200 font-sans custom-scrollbar">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              MVP-ready in 8 weeks
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
              Build APIs with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Natural Language</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
              AISQL Contracts is an agentic database for JSON contracts. Prototype APIs 5x faster with deterministic mocks that evolve into production backends.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => onNavigate(View.PLAYGROUND)}
                className="px-8 py-4 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-200 transition-colors flex items-center gap-2 shadow-lg shadow-white/10"
              >
                Get Started <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => onNavigate(View.DOCS)}
                className="px-8 py-4 bg-slate-800 text-white rounded-lg font-medium border border-slate-700 hover:bg-slate-700 transition-colors"
              >
                See How It Works
              </button>
            </div>
          </div>

          {/* Terminal Graphic */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#0b101e] rounded-xl border border-slate-800 shadow-2xl overflow-hidden font-mono text-sm">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#0f172a] border-b border-slate-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
                </div>
                <div className="flex-1 text-center text-slate-500 text-xs">bash — 80x24</div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-slate-400">$ npx aisql init my-ecommerce</p>
                  <p className="text-emerald-400">✓ Creating project structure...</p>
                  <p className="text-emerald-400">✓ Installing dependencies...</p>
                  <p className="text-emerald-400">✓ Generating example schemas...</p>
                  <p className="text-white mt-2">✨ Ready! Your API prototype is live at <span className="underline">http://localhost:3000</span></p>
                </div>
                <div>
                  <p className="text-slate-400">$ aisql query "top 10 products by price"</p>
                  <p className="text-blue-400">✓ Generated 10 products (cached for consistency)</p>
                  <div className="mt-2 pl-2 border-l-2 border-slate-700 text-slate-300 opacity-70">
                    <p>&#123;</p>
                    <p>&nbsp;&nbsp;"id": "prod_89x...",</p>
                    <p>&nbsp;&nbsp;"name": "Premium Noise Cancelling...",</p>
                    <p>&nbsp;&nbsp;"price": 299.99</p>
                    <p>&#125;, ...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-800">
          {[
            { label: 'Faster Prototyping', value: '5x', sub: 'From weeks to days' },
            { label: 'Determinism', value: '95%+', sub: 'Reproducible results' },
            { label: 'Time to Value', value: '<15min', sub: 'Setup to first API call' },
            { label: 'Type Safety', value: '100%', sub: 'Zod-powered contracts' },
          ].map((stat, i) => (
            <div key={i} className="p-8 text-center group hover:bg-slate-800/50 transition-colors">
              <h3 className="text-4xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{stat.value}</h3>
              <p className="text-white font-medium">{stat.label}</p>
              <p className="text-sm text-slate-500 mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Built for Modern Development</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to prototype APIs without the backend complexity.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Layers, title: "Context-Aware Generation", desc: "Generate data that respects your Zod contracts with realistic, coherent relationships. No more fake data that makes no sense." },
              { icon: Repeat, title: "Deterministic by Design", desc: "Same query, same result. Every time. Perfect for demos, tests, and reproducible development workflows." },
              { icon: Database, title: "Persistent Context", desc: "Your generated entities are stored locally and reused across sessions. Build on what you already created." },
              { icon: Code, title: "Export to Production", desc: "One command to export your contracts to OpenAPI specs and Prisma schemas. Go from prototype to production seamlessly." },
              { icon: Zap, title: "Natural Language Queries", desc: "Query your data with plain English. 'Top 10 products by price' just works. No SQL, no filters, no hassle." },
              { icon: Globe, title: "Relation Intelligence", desc: "Automatically infers and maintains relationships between entities. Orders reference real products, users have valid addresses." },
            ].map((feat, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-primary/30 transition-all group hover:shadow-2xl hover:shadow-primary/5">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <feat.icon size={24} className="text-slate-300 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-[#0b101e] border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
             <p className="text-slate-400">From idea to API in four simple steps</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              {[
                { step: '01', title: 'Define Your Contracts', desc: 'Use Zod schemas to define your API contracts. Type-safe and developer-friendly.' },
                { step: '02', title: 'Generate with Intent', desc: 'Query your data using natural language. The AI understands context and relationships.' },
                { step: '03', title: 'Build Your Frontend', desc: 'Use the generated data to build and test your UI. Data stays consistent across sessions.' },
                { step: '04', title: 'Export to Production', desc: 'One command to generate OpenAPI specs and Prisma schemas. Ready for backend implementation.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-lg font-mono font-bold text-slate-500 bg-slate-900">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl blur-xl"></div>
              <div className="relative bg-[#0f172a] rounded-xl border border-slate-800 p-6 shadow-2xl font-mono text-sm">
                <div className="flex gap-2 mb-4">
                   <span className="px-3 py-1 rounded bg-slate-800 text-slate-300 text-xs">example.ts</span>
                </div>
                <div className="space-y-4 text-slate-300">
                  <div>
                    <span className="text-purple-400">const</span> <span className="text-blue-400">ProductSchema</span> = <span className="text-yellow-400">z</span>.object(&#123;
                    <br />&nbsp;&nbsp;id: <span className="text-yellow-400">z</span>.string().uuid(),
                    <br />&nbsp;&nbsp;name: <span className="text-yellow-400">z</span>.string(),
                    <br />&nbsp;&nbsp;price: <span className="text-yellow-400">z</span>.number().positive(),
                    <br />&nbsp;&nbsp;stock: <span className="text-yellow-400">z</span>.number().int()
                    <br />&#125;);
                  </div>
                  <div className="pt-4 border-t border-slate-800">
                    <span className="text-purple-400">await</span> client.query(&#123;
                    <br />&nbsp;&nbsp;intention: <span className="text-emerald-400">"top products on sale"</span>,
                    <br />&nbsp;&nbsp;contract: <span className="text-blue-400">ProductListSchema</span>
                    <br />&#125;);
                  </div>
                  <div className="pt-4 border-t border-slate-800">
                    <span className="text-slate-500">// Output:</span>
                    <br /><span className="text-purple-400">const</span> products = <span className="text-purple-400">await</span> api.getProducts();
                    <br /><span className="text-slate-500">// Data is stable and realistic 🎉</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deterministic Section */}
      <section className="py-24 px-6">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <h2 className="text-4xl font-bold text-white mb-6">Deterministic.<br/>Every Single Time.</h2>
               <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                 The same query always returns the same data. Perfect for reproducible demos, consistent tests, and predictable development.
               </p>
               <ul className="space-y-4">
                 {[
                   'Stable UUIDs with seed control',
                   'Cached responses for instant queries',
                   'Coherent relationships between entities',
                   'Schema validation on every generation'
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-slate-300">
                     <ShieldCheck className="text-emerald-400" size={20} /> {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#0b101e] rounded-xl border border-slate-800 p-6 shadow-lg font-mono text-sm overflow-x-auto">
                 <pre className="text-blue-200">
{`// First call
const result1 = await client.query({
  intention: "top 5 products",
  contract: ProductListSchema
});

// Second call (identical)
const result2 = await client.query({
  intention: "top 5 products",
  contract: ProductListSchema
});

// ✅ result1.data === result2.data
// ✅ Same IDs, same values, always`}
                 </pre>
              </div>
            </div>
         </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 px-6 bg-slate-900/30 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white mb-4">Perfect for Any Domain</h2>
             <p className="text-slate-400">From e-commerce to fintech, AISQL Contracts adapts to your use case</p>
           </div>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { icon: ShoppingCart, title: 'E-commerce', desc: 'Product catalogs, Order workflows, Inventory management' },
               { icon: Users, title: 'SaaS Apps', desc: 'User authentication, Subscription tiers, Team collaboration' },
               { icon: CreditCard, title: 'Fintech', desc: 'Transaction history, Balance tracking, Audit trails' },
               { icon: FileText, title: 'CMS', desc: 'Content creation, Media libraries, Comment threads' },
             ].map((uc, i) => (
               <div key={i} className="bg-surface p-6 rounded-xl border border-slate-700 hover:border-primary/50 transition-colors">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-primary">
                    <uc.icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{uc.title}</h3>
                  <p className="text-sm text-slate-400">{uc.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Build Faster?</h2>
           <p className="text-xl text-slate-400 mb-12">Join the beta program and be among the first to experience API prototyping reimagined.</p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => onNavigate(View.PLAYGROUND)}
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold transition-all shadow-lg shadow-primary/25"
              >
                Get Started Now
              </button>
              <button 
                onClick={() => onNavigate(View.DOCS)}
                className="w-full sm:w-auto px-8 py-4 bg-[#0b101e] text-slate-300 border border-slate-700 hover:bg-slate-800 hover:text-white rounded-lg font-medium transition-colors"
              >
                Read Documentation
              </button>
           </div>
           <div className="mt-12 p-4 bg-slate-900/50 rounded-lg inline-block border border-slate-800">
             <code className="text-sm text-slate-400 font-mono">
               $ npx aisql init my-project
             </code>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-16 px-6 bg-[#0b101e]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
           <div className="col-span-2">
             <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg"></div>
               <span className="text-xl font-bold text-white">AISQL</span>
             </div>
             <p className="text-slate-500 max-w-xs">
               Build APIs with natural language. From prototype to production in minutes.
             </p>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4">Product</h4>
             <ul className="space-y-2 text-sm">
               <li>
                 <button onClick={() => onNavigate(View.PLAYGROUND)} className="text-slate-400 hover:text-white transition-colors">
                   Features
                 </button>
               </li>
               <li>
                 <button onClick={() => onNavigate(View.DOCS)} className="text-slate-400 hover:text-white transition-colors">
                   Pricing
                 </button>
               </li>
               <li>
                 <button onClick={() => onNavigate(View.ROADMAP)} className="text-slate-400 hover:text-white transition-colors">
                   Roadmap
                 </button>
               </li>
               <li>
                 <a href="https://github.com/lukchamo/aisql-v1/releases" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                   Changelog
                 </a>
               </li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4">Resources</h4>
             <ul className="space-y-2 text-sm">
               <li>
                 <button onClick={() => onNavigate(View.DOCS)} className="text-slate-400 hover:text-white transition-colors">
                   Documentation
                 </button>
               </li>
               <li>
                 <button onClick={() => onNavigate(View.DOCS)} className="text-slate-400 hover:text-white transition-colors">
                   API Reference
                 </button>
               </li>
               <li>
                 <a href="https://github.com/lukchamo/aisql-v1/issues" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                   Community
                 </a>
               </li>
               <li>
                 <a href="https://github.com/lukchamo/aisql-v1" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                   GitHub
                 </a>
               </li>
             </ul>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>© 2025 AISQL Contracts. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://github.com/lukchamo/aisql-v1#privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors cursor-pointer">
              Privacy Policy
            </a>
            <a href="https://github.com/lukchamo/aisql-v1#terms-of-use" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors cursor-pointer">
              Terms of Service
            </a>
            <a href="https://github.com/lukchamo/aisql-v1#privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors cursor-pointer">
              Cookie Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
