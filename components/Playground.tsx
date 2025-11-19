
import React, { useState } from 'react';
import { Play, RefreshCw, Copy, Save, Sparkles, AlertCircle, Code, Database, Settings2, Terminal, Check, Key, Eye, EyeOff, Wand2, X, Loader2 } from 'lucide-react';
import { simulateApiRequest, generateZodSchema } from '../services/geminiService';
import { SimulationResponse, SimulationConfig, AVAILABLE_MODELS } from '../types';

interface PlaygroundProps {
  intent: string;
  setIntent: (val: string) => void;
  schema: string;
  setSchema: (val: string) => void;
  geminiApiKey: string;
  setGeminiApiKey: (val: string) => void;
  aisqlApiKey: string;
  setAisqlApiKey: (val: string) => void;
}

type Tab = 'SIMULATOR' | 'INTEGRATION';

export const Playground: React.FC<PlaygroundProps> = ({ intent, setIntent, schema, setSchema, geminiApiKey, setGeminiApiKey, aisqlApiKey, setAisqlApiKey }) => {
  const [activeTab, setActiveTab] = useState<Tab>('SIMULATOR');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<SimulationResponse | null>(null);
  const [contextId, setContextId] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [showAisqlKey, setShowAisqlKey] = useState(false);

  // Schema Generator State
  const [showSchemaGenerator, setShowSchemaGenerator] = useState(false);
  const [schemaPrompt, setSchemaPrompt] = useState("");
  const [generatingSchema, setGeneratingSchema] = useState(false);
  const [schemaError, setSchemaError] = useState<string | null>(null);

  // Simulation Configuration
  const [config, setConfig] = useState<SimulationConfig>({
    latency: 300,
    errorRate: 0,
    temperature: 0.4,
    model: 'gemini-2.5-flash'
  });

  const handleSimulate = async () => {
    if (!intent.trim() || !schema.trim()) return;

    if (!geminiApiKey.trim()) {
      setResponse({
        contextId: 'error',
        data: null,
        traceId: 'error',
        metadata: { source: 'llm', confidence: 0, model: 'none' },
        error: "Gemini API Key is required. Please enter your Gemini API key in the Integration & Config tab."
      });
      return;
    }

    setLoading(true);
    // Pass the current configuration to the simulator
    const result = await simulateApiRequest(intent, schema, geminiApiKey, contextId || undefined, config);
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

  const handleGenerateSchema = async () => {
    if (!schemaPrompt.trim()) return;

    if (!geminiApiKey.trim()) {
      setSchemaError("Gemini API Key is required. Please enter your Gemini API key in the Integration & Config tab.");
      return;
    }

    setGeneratingSchema(true);
    setSchemaError(null);

    try {
      const generatedSchema = await generateZodSchema(schemaPrompt, geminiApiKey, config.model);
      setSchema(generatedSchema);
      setShowSchemaGenerator(false);
      setSchemaPrompt("");
    } catch (error: any) {
      setSchemaError(error.message || "Failed to generate schema");
    } finally {
      setGeneratingSchema(false);
    }
  };

  // Generate the code snippet for the library
  const getIntegrationCode = () => {
    return `import { AISQLClient } from '@aisql/contracts';
import { z } from 'zod';

// 1. Initialize Client
const client = new AISQLClient({
  // Option A: Use Gemini directly
  geminiApiKey: process.env.GEMINI_API_KEY,

  // Option B: Use AISQL backend (coming soon - requires license)
  // aisqlApiKey: process.env.AISQL_API_KEY,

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
      <div className="border-b border-slate-700 bg-surface px-4 sm:px-6 pt-4 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-secondary" />
              Playground
            </h2>
            <p className="text-slate-400 text-xs mt-1 hidden sm:block">Design, Simulate, and Integrate your Intelligent APIs</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {contextId && (
               <span className="px-2 sm:px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] sm:text-xs font-mono border border-emerald-500/20 truncate max-w-[100px] sm:max-w-none">
                 {contextId}
               </span>
            )}
            <button
              onClick={handleClearContext}
              className="p-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
              title="Clear Context"
            >
              <RefreshCw size={16} />
            </button>
            <button
              onClick={handleSimulate}
              disabled={loading}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs sm:text-sm font-medium transition-all shadow-lg shadow-primary/20 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : (
                <Play size={14} fill="currentColor" />
              )}
              <span className="hidden sm:inline">{loading ? 'Generating...' : 'Simulate Request'}</span>
              <span className="sm:hidden">{loading ? '...' : 'Run'}</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('SIMULATOR')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'SIMULATOR'
                ? 'border-primary text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Simulator
          </button>
          <button
            onClick={() => setActiveTab('INTEGRATION')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'INTEGRATION'
                ? 'border-primary text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Config
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        
        {/* TAB 1: SIMULATOR (Original Split View) */}
        {activeTab === 'SIMULATOR' && (
          <div className="flex flex-col lg:flex-row h-full">
            {/* Left Column: Input */}
            <div className="lg:w-1/2 lg:border-r border-slate-700 flex flex-col min-h-0 lg:min-h-full">
              <div className="flex-1 flex flex-col border-b border-slate-700 p-3 sm:p-4 min-h-[150px] lg:min-h-0">
                <label className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Natural Language Intent</label>
                <textarea
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  className="flex-1 bg-slate-900/50 border border-slate-700 rounded-lg p-3 sm:p-4 text-white placeholder-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none font-sans text-base sm:text-lg leading-relaxed min-h-[80px]"
                  placeholder="Describe what data you want..."
                />
              </div>
              <div className="flex-1 flex flex-col p-3 sm:p-4 min-h-[200px] lg:min-h-0">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contract (Zod)</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowSchemaGenerator(true)}
                      className="flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-secondary hover:text-white hover:bg-slate-800 rounded transition-colors"
                      title="Generate schema with AI"
                    >
                      <Wand2 size={14} />
                      <span className="hidden sm:inline">Generate</span>
                    </button>
                  </div>
                </div>
                <div className="relative flex-1 min-h-[120px]">
                   <textarea
                    value={schema}
                    onChange={(e) => setSchema(e.target.value)}
                    className="absolute inset-0 w-full h-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-emerald-300 placeholder-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    spellCheck={false}
                    placeholder="z.object({&#10;  // Your schema here...&#10;})"
                  />
                </div>

              </div>
            </div>

            {/* Right Column: Output */}
            <div className="lg:w-1/2 bg-[#0b101e] p-3 sm:p-6 flex flex-col overflow-hidden min-h-[250px] lg:min-h-full">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                 <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">JSON Response</label>
                 <div className="flex gap-2">
                    <button className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                      <Copy size={14} /> <span className="hidden sm:inline">Copy</span>
                    </button>
                    <button className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors hidden sm:flex">
                      <Save size={14} /> Save
                    </button>
                 </div>
              </div>

              <div className="flex-1 overflow-auto custom-scrollbar rounded-xl bg-[#02040a] border border-slate-800 p-3 sm:p-4 relative group">
                {response ? (
                  <>
                    {response.error ? (
                       <div className="flex flex-col items-center justify-center h-full text-red-400 gap-3 sm:gap-4 p-4">
                          <AlertCircle size={36} className="sm:w-12 sm:h-12" />
                          <div className="text-center">
                            <p className="font-semibold text-sm sm:text-base">Simulation Failed</p>
                            <p className="text-xs sm:text-sm opacity-75 mt-2">{response.error}</p>
                          </div>
                       </div>
                    ) : (
                      <pre className="font-mono text-xs sm:text-sm text-indigo-200 whitespace-pre-wrap">
                        {JSON.stringify(response.data, null, 2)}
                      </pre>
                    )}
                    {/* Metadata Overlay */}
                    <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 flex flex-col items-end gap-1 sm:gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                       <div className="bg-slate-800/90 backdrop-blur text-[10px] sm:text-xs text-slate-300 px-2 sm:px-3 py-1 rounded-md border border-slate-700 shadow-lg">
                          <span className={response.metadata.source === 'cache' ? 'text-emerald-400' : 'text-purple-400'}>{response.metadata.source.toUpperCase()}</span>
                       </div>
                       <div className="bg-slate-800/90 backdrop-blur text-[10px] sm:text-xs text-slate-300 px-2 sm:px-3 py-1 rounded-md border border-slate-700 shadow-lg">
                          {Math.round(response.metadata.confidence * 100)}%
                       </div>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-3 sm:gap-4 p-4">
                    <Database size={36} strokeWidth={1} className="sm:w-12 sm:h-12" />
                    <p className="text-xs sm:text-sm text-center">Enter an intent and schema, then click Simulate.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTEGRATION (New Config & Code View) */}
        {activeTab === 'INTEGRATION' && (
          <div className="flex flex-col lg:flex-row h-full bg-[#0b101e] overflow-auto lg:overflow-hidden">
            {/* Config Panel */}
            <div className="lg:w-1/3 lg:border-r border-slate-800 p-4 sm:p-6 overflow-y-auto custom-scrollbar">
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

                {/* Gemini API Key Input */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                      <Key size={14} className="text-amber-400" />
                      Gemini API Key
                    </label>
                    {geminiApiKey && (
                      <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">Configured</span>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type={showGeminiKey ? "text" : "password"}
                      value={geminiApiKey}
                      onChange={(e) => setGeminiApiKey(e.target.value)}
                      placeholder="Enter your Gemini API key..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                    <button
                      onClick={() => setShowGeminiKey(!showGeminiKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                    >
                      {showGeminiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Get your API key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google AI Studio</a>. Required for direct Gemini usage.
                  </p>
                </div>

                {/* AISQL API Key Input */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                      <Key size={14} className="text-secondary" />
                      AISQL API Key
                      <span className="text-[10px] bg-secondary/20 text-secondary px-1.5 py-0.5 rounded">Coming Soon</span>
                    </label>
                    {aisqlApiKey && (
                      <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">Configured</span>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type={showAisqlKey ? "text" : "password"}
                      value={aisqlApiKey}
                      onChange={(e) => setAisqlApiKey(e.target.value)}
                      placeholder="Enter your AISQL license key..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none"
                    />
                    <button
                      onClick={() => setShowAisqlKey(!showAisqlKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                    >
                      {showAisqlKey ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    For AISQL backend with knowledge base features and managed infrastructure. License required (coming soon).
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
            <div className="lg:w-2/3 flex flex-col min-h-[300px] lg:min-h-0 border-t lg:border-t-0 border-slate-800">
               <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-800 bg-slate-900/50">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Terminal size={16} className="sm:w-[18px] sm:h-[18px]" />
                    <span className="font-medium text-sm sm:text-base">Integration</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(getIntegrationCode())}
                    className="flex items-center gap-1.5 sm:gap-2 text-xs font-medium text-primary hover:text-white transition-colors px-2 sm:px-3 py-1.5 rounded-md hover:bg-slate-800"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    {copied ? 'Copied!' : <span><span className="hidden sm:inline">Copy </span>Code</span>}
                  </button>
               </div>
               <div className="flex-1 p-4 sm:p-6 overflow-auto custom-scrollbar bg-[#02040a]">
                  <pre className="font-mono text-xs sm:text-sm text-blue-200 whitespace-pre-wrap leading-relaxed">
                    {getIntegrationCode()}
                  </pre>
               </div>
            </div>
          </div>
        )}

      </div>

      {/* Schema Generator Modal */}
      {showSchemaGenerator && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-surface border border-slate-700 rounded-xl shadow-2xl w-full max-w-lg mx-4">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
              <div className="flex items-center gap-2">
                <Wand2 size={18} className="text-secondary" />
                <h3 className="text-lg font-semibold text-white">Generate Zod Schema</h3>
              </div>
              <button
                onClick={() => {
                  setShowSchemaGenerator(false);
                  setSchemaError(null);
                }}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              <label className="text-sm font-medium text-slate-300 mb-2 block">
                Describe the data structure you need
              </label>
              <textarea
                value={schemaPrompt}
                onChange={(e) => setSchemaPrompt(e.target.value)}
                placeholder="e.g., A user object with name, email, age, and an array of posts with title and content..."
                className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none resize-none"
              />

              {schemaError && (
                <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-2">
                  <AlertCircle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-400">{schemaError}</p>
                </div>
              )}

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => {
                    setShowSchemaGenerator(false);
                    setSchemaError(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerateSchema}
                  disabled={generatingSchema || !schemaPrompt.trim()}
                  className={`flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/90 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-secondary/20 ${
                    generatingSchema || !schemaPrompt.trim() ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {generatingSchema ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Generate Schema
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
