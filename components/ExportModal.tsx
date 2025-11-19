
import React, { useState } from 'react';
import { X, FileCode, Server, Database, Check, Copy, Loader } from 'lucide-react';
import { ExportType } from '../types';
import { generateCodeExport } from '../services/geminiService';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  schema: string;
  apiKey: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, schema, apiKey }) => {
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<ExportType | null>(null);

  if (!isOpen) return null;

  const handleExport = async (type: ExportType) => {
    if (!apiKey) {
      setGeneratedCode("// Error: API Key is required. Please configure your Gemini API key in the Playground first.");
      setSelectedType(type);
      return;
    }

    setSelectedType(type);
    setLoading(true);
    setGeneratedCode(null);

    const code = await generateCodeExport(schema, type, apiKey);

    setGeneratedCode(code);
    setLoading(false);
  };

  const handleCopy = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      // Could add toast here
    }
  };

  const handleClose = () => {
    setGeneratedCode(null);
    setSelectedType(null);
    onClose();
  };

  const options = [
    {
      id: 'OPENAPI' as ExportType,
      title: "OpenAPI Specification",
      description: "Generate standard OAS 3.1 JSON for your contracts.",
      icon: FileCode,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10"
    },
    {
      id: 'PRISMA' as ExportType,
      title: "Prisma Schema",
      description: "Inferred database models and relations.",
      icon: Database,
      color: "text-blue-400",
      bg: "bg-blue-400/10"
    },
    {
      id: 'NESTJS' as ExportType,
      title: "NestJS Controller",
      description: "Boilerplate controllers and DTOs based on contracts.",
      icon: Server,
      color: "text-red-400",
      bg: "bg-red-400/10"
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-surface border border-slate-700 rounded-xl w-full max-w-4xl shadow-2xl transform transition-all max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-slate-700 flex-shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Export Configuration</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 hidden sm:block">Transform your mocks into production-ready code.</p>
          </div>
          <button onClick={handleClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} className="sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
          {/* Options Panel */}
          <div className={`p-4 sm:p-6 lg:border-r border-slate-700 overflow-y-auto ${generatedCode ? 'lg:w-1/3' : 'w-full'} transition-all duration-300`}>
             <div className="grid gap-3 sm:gap-4">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleExport(opt.id)}
                  disabled={loading}
                  className={`flex items-center justify-between p-3 sm:p-4 border rounded-lg text-left transition-all group w-full
                    ${selectedType === opt.id ? 'bg-slate-700 border-primary ring-1 ring-primary' : 'border-slate-700 hover:bg-slate-700/30 hover:border-slate-600'}
                  `}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`p-2 sm:p-3 rounded-lg ${opt.bg}`}>
                      <opt.icon className={opt.color} size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-medium group-hover:text-primary transition-colors text-sm sm:text-base">{opt.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 hidden sm:block">{opt.description}</p>
                    </div>
                  </div>
                  {loading && selectedType === opt.id && <Loader className="animate-spin text-primary" size={18} />}
                </button>
              ))}
            </div>
          </div>

          {/* Code View Panel */}
          {generatedCode && (
            <div className="lg:w-2/3 flex flex-col bg-[#0b101e] border-t lg:border-t-0 border-slate-800 min-h-[200px] lg:min-h-0">
               <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 border-b border-slate-800 bg-slate-900/50">
                  <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase">{selectedType}</span>
                  <button onClick={handleCopy} className="flex items-center gap-1.5 sm:gap-2 text-xs font-medium text-primary hover:text-white transition-colors">
                    <Copy size={14} /> <span className="hidden sm:inline">Copy Code</span><span className="sm:hidden">Copy</span>
                  </button>
               </div>
               <div className="flex-1 overflow-auto p-3 sm:p-4 custom-scrollbar">
                  <pre className="font-mono text-xs sm:text-sm text-blue-300 whitespace-pre-wrap">
                    {generatedCode}
                  </pre>
               </div>
            </div>
          )}
        </div>

        {!generatedCode && (
          <div className="p-6 bg-slate-900/50 rounded-b-xl border-t border-slate-700 flex justify-end gap-3 flex-shrink-0">
            <button onClick={handleClose} className="px-4 py-2 text-slate-400 hover:text-white transition-colors">Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
};
