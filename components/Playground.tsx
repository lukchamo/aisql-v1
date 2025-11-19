
import React, { useState } from 'react';
import { Play, RefreshCw, Copy, Save, Sparkles, AlertCircle, Code, Database, Settings2, Terminal, Check, Key, Eye, EyeOff } from 'lucide-react';
import { simulateApiRequest } from '../services/geminiService';
import { SimulationResponse, SimulationConfig, AVAILABLE_MODELS } from '../types';

interface PlaygroundProps {
  intent: string;
  setIntent: (val: string) => void;
  schema: string;
  setSchema: (val: string) => void;
  apiKey: string;
  setApiKey: (val: string) => void;
}

type Tab = 'SIMULATOR' | 'INTEGRATION';

export const Playground: React.FC<PlaygroundProps> = ({ intent, setIntent, schema, setSchema, apiKey, setApiKey }) => {
  const [activeTab, setActiveTab] = useState<Tab>('SIMULATOR');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<SimulationResponse | null>(null);
  const [contextId, setContextId] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  // Simulation Configuration
  const [config, setConfig] = useState<SimulationConfig>({
    latency: 300,
    errorRate: 0,
    temperature: 0.4,
    model: 'gemini-2.5-flash'
  });

  const handleSimulate = async () => {
    if (!intent.trim() || !schema.trim()) return;

    if (!apiKey.trim()) {
      setResponse({
        contextId: 'error',
        data: null,
        traceId: 'error',
        metadata: { source: 'llm', confidence: 0, model: 'none' },
        error: "API Key is required. Please enter your Gemini API key in the Integration & Config tab."
      });
      return;
    }

    setLoading(true);
    // Pass the current configuration to the simulator
    const result = await simulateApiRequest(intent, schema, apiKey, contextId || undefined, config);
    setResponse(result);
    if (result.contextId && result.contextId !== 'error') {
      setContextId(result.contextId);
    }
    setLoading(false);
  };

  const handleClearContext = () => {
    setContextId("");
    setResponse(null);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate the code snippet for the library
  const getIntegrationCode = () => {
    return `import { AISQLClient } from '@aisql/contracts';
import { z } from 'zod';

// 1. Initialize Client
const client = new AISQLClient({
  apiKey: process.env.AISQL_API_KEY,
  projectMetadata: { domain: 'my-app' }
});

// 2. Define your Contract (Zod)
${schema.trim()}

// 3. Execute Intelligent Request
async function fetchData() {
  try {
    const response = await client.request({
      // The natural language intent validated in playground
      intention: "${intent.replace(/"/g, '\\"')}",
      
      // The schema definition
      contract: Schema, // Replace with your actual schema export name
      
      // Advanced Simulation Config (Optional)
      config: {
        latency: ${config.latency},    // Simulated network delay
        errorRate: ${config.errorRate},  // Chaos engineering (0-1)
        temperature: ${config.temperature}, // Creativity level
        model: '${config.model}' // Gemini model
      }
    });

    console.log(response.data);
    console.log('Context:', response.contextId);
  } catch (error) {
    console.error('API Simulation failed:', error);
  }
}`;
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-slate-700 bg-surface px-6 pt-4 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles size={20} className="text-secondary" />
              Playground
            </h2>
            <p className="text-slate-400 text-xs mt-1">Design, Simulate, and Integrate your Intelligent APIs</p>
          </div>
          <div className="flex items-center gap-3">
            {contextId && (
               <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
                 Context: {contextId}
               </span>
            )}
            <button 
              onClick={handleClearContext}
              className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
              title="Clear Context"
            >
              <RefreshCw size={16} />
            </button>
            <button 
              onClick={handleSimulate}
              disabled={loading}
              className={`flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-primary/20 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <Play size={16} fill="currentColor" />
              )}
              {loading ? 'Generating...' : 'Simulate Request'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveTab('SIMULATOR')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'SIMULATOR' 
                ? 'border-primary text-white' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Simulator
          </button>
          <button
            onClick={() => setActiveTab('INTEGRATION')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'INTEGRATION' 
                ? 'border-primary text-white' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Integration & Config
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        
        {/* TAB 1: SIMULATOR (Original Split View) */}
        {activeTab === 'SIMULATOR' && (
          <div className="flex h-full">
            {/* Left Column: Input */}
            <div className="w-1/2 border-r border-slate-700 flex flex-col">
              <div className="flex-1 flex flex-col border-b border-slate-700 p-4">
                <label className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Natural Language Intent</label>
                <textarea 
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  className="flex-1 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none font-sans text-lg leading-relaxed"
                  placeholder="Describe what data you want..."
                />
              </div>
              <div className="flex-1 flex flex-col p-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contract Definition (Zod)</label>
                  <div className="flex gap-2">
                    <button className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white">
                      <Code size={14} />
                    </button>
                  </div>
                </div>
                <div className="relative flex-1">
                   <textarea 
                    value={schema}
                    onChange={(e) => setSchema(e.target.value)}
                    className="absolute inset-0 w-full h-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-sm font-mono text-emerald-300 placeholder-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    spellCheck={false}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Output */}
            <div className="w-1/2 bg-[#0b101e] p-6 flex flex-col overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                 <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">JSON Response</label>
                 <div className="flex gap-2">
                    <button className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                      <Copy size={14} /> Copy
                    </button>
                    <button className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                      <Save size={14} /> Save Mock
                    </button>
                 </div>
              </div>

              <div className="flex-1 overflow-auto custom-scrollbar rounded-xl bg-[#02040a] border border-slate-800 p-4 relative group">
                {response ? (
                  <>
                    {response.error ? (
                       <div className="flex flex-col items-center justify-center h-full text-red-400 gap-4">
                          <AlertCircle size={48} />
                          <div className="text-center">
                            <p className="font-semibold">Simulation Failed</p>
                            <p className="text-sm opacity-75 mt-2">{response.error}</p>
                          </div>
                       </div>
                    ) : (
                      <pre className="font-mono text-sm text-indigo-200 whitespace-pre-wrap">
                        {JSON.stringify(response.data, null, 2)}
                      </pre>
                    )}
                    {/* Metadata Overlay */}
                    <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <div className="bg-slate-800/90 backdrop-blur text-xs text-slate-300 px-3 py-1 rounded-md border border-slate-700 shadow-lg">
                          Source: <span className={response.metadata.source === 'cache' ? 'text-emerald-400' : 'text-purple-400'}>{response.metadata.source.toUpperCase()}</span>
                       </div>
                       <div className="bg-slate-800/90 backdrop-blur text-xs text-slate-300 px-3 py-1 rounded-md border border-slate-700 shadow-lg">
                          Trace ID: {response.traceId}
                       </div>
                       <div className="bg-slate-800/90 backdrop-blur text-xs text-slate-300 px-3 py-1 rounded-md border border-slate-700 shadow-lg">
                          Conf: {Math.round(response.metadata.confidence * 100)}%
                       </div>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-4">
                    <Database size={48} strokeWidth={1} />
                    <p>Enter an intent and schema, then click Simulate.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTEGRATION (New Config & Code View) */}
        {activeTab === 'INTEGRATION' && (
          <div className="flex h-full bg-[#0b101e]">
            {/* Config Panel */}
            <div className="w-1/3 border-r border-slate-800 p-6 overflow-y-auto custom-scrollbar">
              <div className="mb-8">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <Settings2 size={20} className="text-primary" />
                  Simulation Config
                </h3>
                <p className="text-sm text-slate-400 mb-6">
                  Configure how the library behaves in your development environment. These settings can be passed directly to the <code>request()</code> method.
                </p>

                {/* Latency Slider */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300">Simulated Latency</label>
                    <span className="text-xs text-primary font-mono bg-primary/10 px-2 py-1 rounded">{config.latency}ms</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="5000" 
                    step="100"
                    value={config.latency}
                    onChange={(e) => setConfig({...config, latency: Number(e.target.value)})}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>Instant (0ms)</span>
                    <span>Slow 3G (5000ms)</span>
                  </div>
                </div>

                {/* Error Rate Slider */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300">Error Rate (Chaos Mode)</label>
                    <span className="text-xs text-red-400 font-mono bg-red-400/10 px-2 py-1 rounded">{(config.errorRate * 100).toFixed(0)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.05"
                    value={config.errorRate}
                    onChange={(e) => setConfig({...config, errorRate: Number(e.target.value)})}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500"
                  />
                  <p className="text-xs text-slate-500 mt-2">Probability that a request will fail. Useful for testing frontend error handling.</p>
                </div>

                {/* Temperature Slider */}
                <div className="mb-6">
                   <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300">Temperature (Creativity)</label>
                    <span className="text-xs text-purple-400 font-mono bg-purple-400/10 px-2 py-1 rounded">{config.temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={config.temperature}
                    onChange={(e) => setConfig({...config, temperature: Number(e.target.value)})}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>Deterministic</span>
                    <span>Creative</span>
                  </div>
                </div>

                {/* API Key Input */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                      <Key size={14} className="text-amber-400" />
                      Gemini API Key
                    </label>
                    {apiKey && (
                      <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">Configured</span>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Enter your Gemini API key..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                    <button
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                    >
                      {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Get your API key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google AI Studio</a>. Your key is stored locally and never sent to our servers.
                  </p>
                </div>

                {/* Model Selector */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300">Gemini Model</label>
                  </div>
                  <select
                    value={config.model}
                    onChange={(e) => setConfig({...config, model: e.target.value as typeof config.model})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none cursor-pointer"
                  >
                    {AVAILABLE_MODELS.map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500 mt-2">Select the Gemini model to use for generation. Flash models are faster, Pro models are more capable.</p>
                </div>
              </div>
              
              <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <h4 className="text-sm font-semibold text-white mb-2">Tips</h4>
                <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside">
                  <li>Use <b>High Latency</b> to test your loading skeletons.</li>
                  <li>Use <b>Error Rate &gt; 0</b> to ensure your error boundaries work.</li>
                  <li>Use <b>Temperature 0</b> for consistent test data (e.g. Unit Tests).</li>
                </ul>
              </div>
            </div>

            {/* Code View */}
            <div className="w-2/3 flex flex-col">
               <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Terminal size={18} />
                    <span className="font-medium">Library Integration</span>
                  </div>
                  <button 
                    onClick={() => handleCopyCode(getIntegrationCode())}
                    className="flex items-center gap-2 text-xs font-medium text-primary hover:text-white transition-colors px-3 py-1.5 rounded-md hover:bg-slate-800"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy Code'}
                  </button>
               </div>
               <div className="flex-1 p-6 overflow-auto custom-scrollbar bg-[#02040a]">
                  <pre className="font-mono text-sm text-blue-200 whitespace-pre-wrap leading-relaxed">
                    {getIntegrationCode()}
                  </pre>
               </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
