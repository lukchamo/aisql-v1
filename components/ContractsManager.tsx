
import React, { useState, useEffect } from 'react';
import { Search, Plus, FileCode, Trash2, PlayCircle, Calendar, Tag, Copy, Check, Hash, History, Edit2, Save, X, RotateCcw } from 'lucide-react';
import { Contract, ContractVersion } from '../types';

interface ContractsManagerProps {
  contracts: Contract[];
  onLoadToPlayground: (contract: Contract) => void;
  onDeleteContract: (id: string) => void;
  onUpdateContract: (id: string, schema: string, version: string, desc: string) => void;
}

export const ContractsManager: React.FC<ContractsManagerProps> = ({ contracts, onLoadToPlayground, onDeleteContract, onUpdateContract }) => {
  const [selectedId, setSelectedId] = useState<string | null>(contracts.length > 0 ? contracts[0].id : null);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Edit Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [editedSchema, setEditedSchema] = useState('');
  const [newVersion, setNewVersion] = useState('');
  const [versionDesc, setVersionDesc] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const filteredContracts = contracts.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const selectedContract = contracts.find(c => c.id === selectedId);

  // Reset state when changing selection
  useEffect(() => {
    setIsEditing(false);
    setShowSaveDialog(false);
    setShowHistory(false);
    if (selectedContract) {
      setEditedSchema(selectedContract.schema);
    }
  }, [selectedId, selectedContract]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStartEdit = () => {
    if (selectedContract) {
      setEditedSchema(selectedContract.schema);
      setIsEditing(true);
      setNewVersion(incrementVersion(selectedContract.version));
      setVersionDesc('');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setShowSaveDialog(false);
    if (selectedContract) {
      setEditedSchema(selectedContract.schema);
    }
  };

  const handleSaveClick = () => {
    setShowSaveDialog(true);
  };

  const handleConfirmSave = () => {
    if (selectedContract && newVersion) {
      onUpdateContract(selectedContract.id, editedSchema, newVersion, versionDesc);
      setIsEditing(false);
      setShowSaveDialog(false);
    }
  };

  const incrementVersion = (v: string) => {
    const parts = v.split('.').map(Number);
    if (parts.length === 3) {
      return `${parts[0]}.${parts[1]}.${parts[2] + 1}`;
    }
    return v + '.1';
  };

  const handleRestoreVersion = (v: ContractVersion) => {
    if (confirm(`Load version ${v.version} into editor? Unsaved changes will be lost.`)) {
      setEditedSchema(v.schema);
      setIsEditing(true);
      setShowHistory(false);
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row bg-background overflow-hidden">
      {/* Sidebar List */}
      <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#0b101e] flex flex-col flex-shrink-0 max-h-[40vh] lg:max-h-full">
        <div className="p-3 sm:p-4 border-b border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Search contracts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:ring-1 focus:ring-primary outline-none transition-all"
            />
          </div>
          <button className="w-full mt-3 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors border border-slate-700 hover:border-slate-600">
            <Plus size={16} />
            New Contract
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
          <div className="space-y-1">
            {filteredContracts.map((contract) => (
              <button
                key={contract.id}
                onClick={() => setSelectedId(contract.id)}
                className={`w-full text-left p-3 rounded-lg border transition-all group relative
                  ${selectedId === contract.id 
                    ? 'bg-primary/10 border-primary/30 shadow-sm' 
                    : 'bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-700'
                  }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`text-sm font-medium ${selectedId === contract.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                    {contract.name}
                  </h3>
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">
                    v{contract.version}
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-1 mb-2">{contract.description}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 
                    ${selectedId === contract.id ? 'bg-primary/20 text-primary-300' : 'bg-slate-800 text-slate-500'}`}>
                    <Hash size={10} /> {contract.domain}
                  </span>
                </div>
              </button>
            ))}
            
            {filteredContracts.length === 0 && (
              <div className="text-center py-8 text-slate-500 text-sm">
                No contracts found matching "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-background relative">
        {selectedContract ? (
          <>
            {/* Header */}
            <div className="min-h-[4rem] sm:h-16 border-b border-slate-800 bg-surface px-3 sm:px-6 py-3 sm:py-0 flex flex-col sm:flex-row sm:items-center sm:justify-between flex-shrink-0 z-20 relative gap-2 sm:gap-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                  <h2 className="text-base sm:text-xl font-bold text-white truncate">{selectedContract.name}</h2>
                  <div className="flex gap-1 sm:gap-2 flex-wrap">
                    {selectedContract.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-xs bg-slate-700 text-slate-300 border border-slate-600">
                        {tag}
                      </span>
                    ))}
                    {selectedContract.tags.length > 2 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] sm:text-xs bg-slate-700 text-slate-400 border border-slate-600">
                        +{selectedContract.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-4 mt-1 text-[10px] sm:text-xs text-slate-400 flex-wrap">
                  <span className="flex items-center gap-1"><Calendar size={10} className="sm:w-3 sm:h-3" /> {selectedContract.lastUpdated}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block" />
                  <span className={`font-mono ${isEditing ? 'text-amber-400' : 'text-slate-500'}`}>
                     v{selectedContract.version} {isEditing ? '(Edit)' : ''}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                {isEditing ? (
                  <>
                     <button
                      onClick={handleCancelEdit}
                      className="px-2 sm:px-3 py-1.5 text-slate-400 hover:text-white text-xs sm:text-sm font-medium transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveClick}
                      className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors shadow-lg shadow-emerald-500/20"
                    >
                      <Save size={14} className="sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">Save Version</span>
                      <span className="sm:hidden">Save</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setShowHistory(!showHistory)}
                      className={`p-1.5 sm:p-2 rounded-lg transition-colors ${showHistory ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                      title="Version History"
                    >
                      <History size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </button>
                    <button
                      onClick={handleStartEdit}
                      className="p-1.5 sm:p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      title="Edit Contract"
                    >
                      <Edit2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </button>
                    <button
                      onClick={() => onDeleteContract(selectedContract.id)}
                      className="p-1.5 sm:p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                      title="Delete Contract"
                    >
                      <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </button>
                    <div className="h-6 w-px bg-slate-700 mx-0.5 sm:mx-1 hidden sm:block" />
                    <button
                      onClick={() => onLoadToPlayground(selectedContract)}
                      className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors shadow-lg shadow-primary/20"
                    >
                      <PlayCircle size={14} className="sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">Load to Simulator</span>
                      <span className="sm:hidden">Load</span>
                    </button>
                  </>
                )}
              </div>

              {/* Save Dialog Popover */}
              {showSaveDialog && (
                <div className="absolute top-16 right-6 w-80 bg-surface border border-slate-600 shadow-2xl rounded-xl p-4 animate-fade-in z-50">
                   <div className="flex justify-between items-start mb-3">
                      <h3 className="text-sm font-bold text-white">Save New Version</h3>
                      <button onClick={() => setShowSaveDialog(false)} className="text-slate-400 hover:text-white">
                        <X size={14} />
                      </button>
                   </div>
                   <div className="space-y-3">
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Next Version</label>
                        <input 
                          type="text" 
                          value={newVersion}
                          onChange={(e) => setNewVersion(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-sm text-white focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Description of changes</label>
                        <textarea 
                          rows={2}
                          value={versionDesc}
                          onChange={(e) => setVersionDesc(e.target.value)}
                          placeholder="e.g., Added UUID validation"
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-sm text-white focus:ring-1 focus:ring-primary outline-none resize-none"
                        />
                      </div>
                      <button 
                        onClick={handleConfirmSave}
                        className="w-full py-2 bg-primary hover:bg-primary/90 text-white text-sm rounded-lg font-medium mt-2"
                      >
                        Confirm Save
                      </button>
                   </div>
                </div>
              )}
            </div>

            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              {/* Content Body */}
              <div className="flex-1 flex flex-col p-3 sm:p-6 overflow-hidden">
                <div className="bg-[#02040a] rounded-xl border border-slate-800 flex flex-col h-full shadow-inner overflow-hidden relative">
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 border-b border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-2 text-slate-400">
                      <FileCode size={14} className="sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm font-medium">Schema</span>
                    </div>
                    {!isEditing && (
                      <button
                        onClick={() => handleCopy(selectedContract.schema)}
                        className="text-xs flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors px-2 py-1 hover:bg-slate-800 rounded"
                      >
                        {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                    )}
                  </div>
                  
                  <div className="flex-1 relative min-h-[200px]">
                    {isEditing ? (
                      <textarea
                        value={editedSchema}
                        onChange={(e) => setEditedSchema(e.target.value)}
                        className="absolute inset-0 w-full h-full bg-slate-900/30 p-3 sm:p-4 text-emerald-300 font-mono text-xs sm:text-sm focus:outline-none resize-none"
                        spellCheck={false}
                      />
                    ) : (
                      <div className="absolute inset-0 overflow-auto custom-scrollbar p-3 sm:p-4">
                         <pre className="font-mono text-xs sm:text-sm text-emerald-300 whitespace-pre-wrap leading-relaxed">
                          {selectedContract.schema}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* History Sidebar */}
              {showHistory && (
                <div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-slate-800 bg-[#0b101e] overflow-y-auto custom-scrollbar animate-slide-in-right max-h-[40vh] lg:max-h-full">
                  <div className="p-3 sm:p-4 border-b border-slate-800 flex justify-between items-center">
                    <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      <History size={14} className="sm:w-4 sm:h-4 text-slate-400"/> History
                    </h3>
                    <button onClick={() => setShowHistory(false)} className="text-slate-500 hover:text-white">
                      <X size={16} />
                    </button>
                  </div>
                  <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
                    {/* Current Version */}
                     <div className="relative pl-4 border-l-2 border-primary">
                        <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-primary" />
                        <p className="text-sm font-medium text-white">v{selectedContract.version} (Current)</p>
                        <p className="text-xs text-slate-400 mt-1">Latest version</p>
                        <p className="text-xs text-slate-500 mt-1">{selectedContract.lastUpdated}</p>
                     </div>

                    {/* Past Versions */}
                    {selectedContract.history && selectedContract.history.map((hist, idx) => (
                      <div key={idx} className="relative pl-4 border-l-2 border-slate-700 hover:border-slate-500 transition-colors group">
                         <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-700 group-hover:bg-slate-500 transition-colors" />
                         <div className="flex justify-between items-start">
                            <p className="text-sm font-medium text-slate-300">v{hist.version}</p>
                            <button 
                              onClick={() => handleRestoreVersion(hist)}
                              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-all"
                              title="Load into editor"
                            >
                              <RotateCcw size={14} />
                            </button>
                         </div>
                         <p className="text-xs text-slate-400 mt-1 italic">"{hist.description}"</p>
                         <p className="text-xs text-slate-500 mt-1">{hist.timestamp}</p>
                      </div>
                    ))}
                    {(!selectedContract.history || selectedContract.history.length === 0) && (
                       <div className="text-center py-4 text-slate-500 text-xs">
                         No history available
                       </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500">
            <div className="text-center">
              <FileCode size={48} className="mx-auto mb-4 opacity-20" />
              <p>Select a contract to view details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};