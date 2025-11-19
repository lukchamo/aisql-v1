
import React, { useState } from 'react';
import { LayoutDashboard, PlayCircle, FileJson, Settings, Sparkles, Download, Menu, Github, BookOpen, Home, X, Map } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Playground } from './components/Playground';
import { ExportModal } from './components/ExportModal';
import { ContractsManager } from './components/ContractsManager';
import { Documentation } from './components/Documentation';
import { LandingPage } from './components/LandingPage';
import { Roadmap } from './components/Roadmap';
import { View, Contract } from './types';

const SidebarItem = ({ icon: Icon, label, active, onClick }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg mb-1
      ${active 
        ? 'bg-primary/10 text-primary border border-primary/20' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

// --- MOCK DATA ---
const DEFAULT_SCHEMA = `import { z } from 'zod';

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
});`;

const DEFAULT_INTENT = "List 5 latest electronics under $500 with high stock availability.";

const INITIAL_CONTRACTS: Contract[] = [
  {
    id: 'ctr_prod001',
    name: 'Product Catalog API',
    description: 'Main product listing with search and inventory details.',
    domain: 'E-commerce',
    version: '1.0.2',
    lastUpdated: '2 hours ago',
    tags: ['core', 'public', 'inventory'],
    schema: DEFAULT_SCHEMA,
    history: [
      {
        version: '1.0.0',
        schema: `// Initial Schema v1.0.0\n${DEFAULT_SCHEMA.replace('z.string().uuid()', 'z.string()')}`,
        timestamp: '2 days ago',
        description: 'Initial release'
      },
      {
        version: '1.0.1',
        schema: DEFAULT_SCHEMA,
        timestamp: '1 day ago',
        description: 'Added UUID validation for IDs'
      }
    ]
  },
  {
    id: 'ctr_ord023',
    name: 'Order Processing',
    description: 'Checkout flow validation and order creation schema.',
    domain: 'Sales',
    version: '2.1.0',
    lastUpdated: '1 day ago',
    tags: ['transactions', 'sensitive'],
    schema: `import { z } from 'zod';

export const OrderSchema = z.object({
  orderId: z.string().uuid(),
  customer: z.object({
    id: z.string(),
    email: z.string().email(),
    tier: z.enum(['standard', 'premium', 'vip'])
  }),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().min(1),
    unitPrice: z.number()
  })),
  totalAmount: z.number(),
  status: z.enum(['pending', 'processing', 'shipped']),
  shippingAddress: z.object({
    street: z.string(),
    city: z.string(),
    postalCode: z.string(),
    country: z.string().length(2)
  })
});`,
    history: []
  },
  {
    id: 'ctr_usr105',
    name: 'User Profile',
    description: 'Customer profile data and preferences.',
    domain: 'Identity',
    version: '1.0.0',
    lastUpdated: '3 days ago',
    tags: ['gdpr', 'pii'],
    schema: `import { z } from 'zod';

export const UserProfileSchema = z.object({
  userId: z.string().uuid(),
  username: z.string().min(3),
  fullName: z.string(),
  avatarUrl: z.string().url().optional(),
  settings: z.object({
    notifications: z.boolean(),
    theme: z.enum(['light', 'dark', 'system']),
    language: z.string().default('en-US')
  }),
  lastLogin: z.date(),
  subscriptionStatus: z.boolean()
});`,
    history: []
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [showExportModal, setShowExportModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Lifted State for global access
  const [intent, setIntent] = useState(DEFAULT_INTENT);
  const [schema, setSchema] = useState(DEFAULT_SCHEMA);
  const [contracts, setContracts] = useState<Contract[]>(INITIAL_CONTRACTS);
  const [geminiApiKey, setGeminiApiKey] = useState<string>("");
  const [aisqlApiKey, setAisqlApiKey] = useState<string>("");

  // Close sidebar on navigation (mobile)
  const handleNavigation = (view: View) => {
    setCurrentView(view);
    setSidebarOpen(false);
  };

  const handleLoadContract = (contract: Contract) => {
    setSchema(contract.schema);
    // Optionally define a default intent per contract, but for now keep existing or reset
    setIntent(`Generate data for ${contract.name}...`);
    setCurrentView(View.PLAYGROUND);
  };

  const handleDeleteContract = (id: string) => {
    if (confirm('Are you sure you want to delete this contract?')) {
      setContracts(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleUpdateContract = (id: string, newSchema: string, newVersion: string, description: string) => {
    setContracts(prev => prev.map(contract => {
      if (contract.id !== id) return contract;

      // Create history entry from CURRENT state before updating
      const historyEntry = {
        version: contract.version,
        schema: contract.schema,
        timestamp: 'Just now',
        description: description || 'Update'
      };

      return {
        ...contract,
        version: newVersion,
        schema: newSchema,
        lastUpdated: 'Just now',
        history: [historyEntry, ...contract.history]
      };
    }));
  };

  return (
    <div className="min-h-screen flex bg-background text-slate-200 font-sans selection:bg-primary/30 selection:text-white">

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-[#0b101e] border-b border-slate-800 flex items-center justify-between px-4 z-30">
        <div className="flex items-center gap-3" onClick={() => handleNavigation(View.HOME)}>
          <div className="w-7 h-7 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <Sparkles className="text-white" size={14} />
          </div>
          <h1 className="font-bold text-sm text-white">AISQL</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-400 hover:text-white transition-colors"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-64 border-r border-slate-800 bg-[#0b101e] flex flex-col fixed h-full z-20
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="p-6 flex items-center gap-3 cursor-pointer hidden lg:flex" onClick={() => handleNavigation(View.HOME)}>
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="text-white" size={18} />
          </div>
          <h1 className="font-bold text-lg tracking-tight text-white">AISQL <span className="font-normal text-slate-400">Contracts</span></h1>
        </div>

        {/* Mobile spacer for header */}
        <div className="h-14 lg:hidden" />

        <div className="flex-1 px-4 py-4 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Platform</p>
          <SidebarItem
            icon={Home}
            label="Home"
            active={currentView === View.HOME}
            onClick={() => handleNavigation(View.HOME)}
          />
          <SidebarItem
            icon={LayoutDashboard}
            label="Dashboard"
            active={currentView === View.DASHBOARD}
            onClick={() => handleNavigation(View.DASHBOARD)}
          />
          <SidebarItem
            icon={PlayCircle}
            label="Playground"
            active={currentView === View.PLAYGROUND}
            onClick={() => handleNavigation(View.PLAYGROUND)}
          />
          <SidebarItem
            icon={FileJson}
            label="Contracts"
            active={currentView === View.EXPORTS}
            onClick={() => handleNavigation(View.EXPORTS)}
          />

          <div className="my-6 border-t border-slate-800" />

          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Resources</p>
          <SidebarItem
            icon={BookOpen}
            label="Documentation"
            active={currentView === View.DOCS}
            onClick={() => handleNavigation(View.DOCS)}
          />
          <SidebarItem
            icon={Map}
            label="Roadmap"
            active={currentView === View.ROADMAP}
            onClick={() => handleNavigation(View.ROADMAP)}
          />
          <SidebarItem
            icon={Download}
            label="Export Code"
            active={false}
            onClick={() => { setShowExportModal(true); setSidebarOpen(false); }}
          />
          <SidebarItem
            icon={Settings}
            label="Settings"
            active={currentView === View.SETTINGS}
            onClick={() => handleNavigation(View.SETTINGS)}
          />
        </div>

        <div className="p-4 border-t border-slate-800">
          <a href="https://github.com/lukchamo/aisql-v1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
              <Github size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">lukchamo/aisql-v1</p>
              <p className="text-xs text-slate-500">v1.0.0</p>
            </div>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen bg-background relative pt-14 lg:pt-0">
        {/* Background Gradients (visible on dashboard/playground but overridden by landing page styling) */}
        {currentView !== View.HOME && (
           <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-slate-900 via-slate-900 to-transparent opacity-50 pointer-events-none" />
        )}
        
        {currentView === View.HOME && <LandingPage onNavigate={setCurrentView} />}
        
        {currentView === View.DASHBOARD && <Dashboard />}
        
        {currentView === View.PLAYGROUND && (
          <Playground
            intent={intent}
            setIntent={setIntent}
            schema={schema}
            setSchema={setSchema}
            geminiApiKey={geminiApiKey}
            setGeminiApiKey={setGeminiApiKey}
            aisqlApiKey={aisqlApiKey}
            setAisqlApiKey={setAisqlApiKey}
          />
        )}
        
        {currentView === View.EXPORTS && (
          <ContractsManager 
            contracts={contracts}
            onLoadToPlayground={handleLoadContract}
            onDeleteContract={handleDeleteContract}
            onUpdateContract={handleUpdateContract}
          />
        )}

        {currentView === View.DOCS && <Documentation />}

        {currentView === View.ROADMAP && <Roadmap />}

        {currentView === View.SETTINGS && (
           <div className="p-8 max-w-3xl">
             <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>
             <div className="bg-surface border border-slate-700 rounded-xl p-6 space-y-6">
               <div>
                 <label className="block text-sm font-medium text-slate-300 mb-2">Default Project Context</label>
                 <textarea rows={3} placeholder="E.g., E-commerce platform for organic food..." className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary outline-none" />
               </div>
               <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors">Save Changes</button>
             </div>
           </div>
        )}
      </main>

      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        schema={schema}
        apiKey={geminiApiKey}
      />
    </div>
  );
}