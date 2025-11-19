import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Activity, Database, Zap, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Trace } from '../types';

const data = [
  { name: '00:00', requests: 40, latency: 240 },
  { name: '04:00', requests: 30, latency: 139 },
  { name: '08:00', requests: 200, latency: 980 },
  { name: '12:00', requests: 278, latency: 390 },
  { name: '16:00', requests: 189, latency: 480 },
  { name: '20:00', requests: 239, latency: 380 },
  { name: '23:59', requests: 349, latency: 430 },
];

const recentTraces: Trace[] = [
  { id: 'trc_89sfd', timestamp: '10:23 AM', intent: 'List active users', latency: 230, status: 'success', contextId: 'ctx_users', confidence: 0.98, source: 'cache' },
  { id: 'trc_23kja', timestamp: '10:25 AM', intent: 'Get product details ID 55', latency: 890, status: 'success', contextId: 'ctx_prods', confidence: 0.92, source: 'llm' },
  { id: 'trc_11las', timestamp: '10:28 AM', intent: 'Create new order', latency: 1200, status: 'error', contextId: 'ctx_orders', confidence: 0.40, source: 'llm' },
  { id: 'trc_99asd', timestamp: '10:30 AM', intent: 'Search invoices > $500', latency: 450, status: 'success', contextId: 'ctx_inv', confidence: 0.95, source: 'llm' },
];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-surface border border-slate-700 p-3 sm:p-6 rounded-xl shadow-sm">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-400 text-xs sm:text-sm font-medium">{title}</p>
        <h3 className="text-lg sm:text-2xl font-bold text-white mt-1 sm:mt-2">{value}</h3>
      </div>
      <div className={`p-2 sm:p-3 rounded-lg bg-opacity-10 ${color}`}>
        <Icon size={16} className={`sm:w-5 sm:h-5 ${color.replace('bg-', 'text-').replace('/10', '')}`} />
      </div>
    </div>
    <div className="mt-2 sm:mt-4 flex items-center">
      <span className="text-emerald-400 text-[10px] sm:text-xs font-medium flex items-center">
        {trend}
      </span>
      <span className="text-slate-500 text-[10px] sm:text-xs ml-1 sm:ml-2 hidden sm:inline">vs last 24h</span>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 animate-fade-in max-w-7xl mx-auto">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mt-1 text-sm sm:text-base">Real-time metrics for your AISQL Contracts</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <StatCard title="Total Requests" value="14,203" icon={Activity} trend="+12.5%" color="bg-primary/10 text-primary" />
        <StatCard title="Avg Latency" value="342ms" icon={Clock} trend="-8.1%" color="bg-accent/10 text-accent" />
        <StatCard title="Cache Hit Rate" value="68.4%" icon={Database} trend="+2.4%" color="bg-emerald-500/10 text-emerald-500" />
        <StatCard title="Validation Success" value="99.1%" icon={CheckCircle} trend="+0.2%" color="bg-secondary/10 text-secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 bg-surface border border-slate-700 rounded-xl p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6">Request Volume & Latency</h3>
          <div className="h-[200px] sm:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="requests" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-slate-700 rounded-xl p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Recent Traces</h3>
          <div className="space-y-3 sm:space-y-4">
            {recentTraces.map((trace) => (
              <div key={trace.id} className="flex items-center justify-between p-2 sm:p-3 hover:bg-slate-700/50 rounded-lg transition-colors border border-transparent hover:border-slate-600">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${trace.status === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-white font-medium truncate max-w-[100px] sm:max-w-[120px]">{trace.intent}</p>
                    <div className="flex gap-1 sm:gap-2 text-[10px] sm:text-xs text-slate-500">
                      <span>{trace.timestamp}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="uppercase hidden sm:inline">{trace.source}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs sm:text-sm text-slate-300">{trace.latency}ms</p>
                  <p className="text-[10px] sm:text-xs text-slate-500">{Math.round(trace.confidence * 100)}%</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 sm:mt-6 py-2 text-xs sm:text-sm text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
            View all traces
          </button>
        </div>
      </div>
    </div>
  );
};