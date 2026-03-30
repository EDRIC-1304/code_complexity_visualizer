import React from 'react';
import { FileCode, Search, Filter, Eye, Code, Trash2, TrendingDown, FolderArchive, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassPanel } from '../components/GlassPanel';
import { AnalysisResult } from '../types';
import { cn } from '../lib/utils';

interface HistoryProps {
  history: AnalysisResult[];
  onDelete: (id: string) => void;
  onView: (result: AnalysisResult) => void;
}

export const History: React.FC<HistoryProps> = ({ history, onDelete, onView }) => {
  return (
    <main className="pt-24 pb-12 md:pl-6 pr-6 min-h-screen max-w-7xl mx-auto w-full">
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <nav className="flex text-xs text-slate-500 mb-2 gap-2">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-primary/60">Analysis History</span>
            </nav>
            <h1 className="text-3xl font-bold text-on-surface tracking-tight">Analysis History</h1>
            <p className="text-on-surface-variant mt-1">Review and manage past code complexity metrics across your repositories.</p>
          </div>
          <button className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-5 py-2.5 rounded-lg hover:bg-primary/20 transition-all active:scale-95 font-medium shadow-[0_0_20px_rgba(125,211,252,0.1)]">
            <FileCode size={18} />
            New Analysis
          </button>
        </div>

        {/* Dashboard Body */}
        <GlassPanel className="overflow-hidden shadow-2xl">
          {/* Toolbar */}
          <div className="p-4 border-b border-sky-400/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/20">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  className="w-full bg-slate-950/50 border border-sky-400/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:border-primary/50 focus:ring-0" 
                  placeholder="Filter by filename or language..." 
                  type="text"
                />
              </div>
              <div className="flex items-center bg-slate-950/50 border border-sky-400/10 rounded-lg p-1">
                <button className="px-3 py-1 text-xs font-medium text-sky-300 bg-primary/10 rounded-md">All Files</button>
                <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-slate-200">Production</button>
                <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-slate-200">Staging</button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Sort By</span>
              <div className="flex items-center gap-2">
                <select className="bg-slate-950/50 border border-sky-400/10 rounded-lg text-xs py-2 px-4 text-on-surface focus:border-primary/50 focus:ring-0 outline-none appearance-none">
                  <option>Date Analyzed</option>
                  <option>Complexity Score</option>
                  <option>Readability</option>
                </select>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors border border-sky-400/10 rounded-lg bg-slate-950/50">
                  <Filter size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/40 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Filename</th>
                  <th className="px-6 py-4 font-semibold">Language</th>
                  <th className="px-6 py-4 font-semibold text-center">Complexity</th>
                  <th className="px-6 py-4 font-semibold text-center">Readability</th>
                  <th className="px-6 py-4 font-semibold">Timestamp</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-400/5">
                {history.map((item) => (
                  <tr key={item.id} className="group hover:bg-sky-400/[0.02] transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-800 rounded text-sky-300">
                          <FileCode size={14} />
                        </div>
                        <span className="font-mono text-sm text-on-surface">{item.filename}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-on-surface-variant">{item.language}</td>
                    <td className="px-6 py-5 text-center">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                        item.complexity < 5 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                        item.complexity < 15 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                        "bg-red-500/10 text-red-400 border-red-500/20"
                      )}>
                        {item.complexity < 5 ? 'Low' : item.complexity < 15 ? 'Moderate' : 'High'} ({item.complexity})
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full",
                              item.readability > 80 ? "bg-primary" : item.readability > 50 ? "bg-amber-400" : "bg-red-400"
                            )} 
                            style={{ width: `${item.readability}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-on-surface">{item.readability}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-500">{new Date(item.timestamp).toLocaleDateString()}</td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onView(item)} className="p-1.5 hover:text-primary text-slate-500 transition-colors">
                          <Code size={18} />
                        </button>
                        <button onClick={() => onDelete(item.id)} className="p-1.5 hover:text-error text-slate-500 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 bg-slate-900/40 border-t border-sky-400/10 flex items-center justify-between">
            <span className="text-xs text-slate-500">Showing {history.length} of {history.length} analyses</span>
          </div>
        </GlassPanel>

        {/* Bento Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassPanel className="p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Average Complexity</p>
                <h2 className="text-3xl font-bold text-sky-300">
                  {(history.reduce((acc, h) => acc + h.complexity, 0) / (history.length || 1)).toFixed(1)}
                </h2>
              </div>
              <TrendingDown className="text-primary/40" size={36} />
            </div>
            <p className="text-xs text-emerald-400 mt-4 flex items-center gap-1">
              <Activity size={12} />
              Stable performance
            </p>
          </GlassPanel>

          <GlassPanel className="p-6 relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Files Scanned</p>
              <h2 className="text-3xl font-bold text-on-surface">{history.length}</h2>
            </div>
            <div className="absolute bottom-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <FolderArchive size={96} />
            </div>
          </GlassPanel>

          <GlassPanel className="p-6 border-l-4 border-l-primary/50">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Current Health Score</p>
            <div className="flex items-center gap-4 mt-2">
              <div className="relative w-16 h-16">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path className="stroke-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3"></path>
                  <path className="stroke-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray="85, 100" strokeLinecap="round" strokeWidth="3"></path>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-primary">85%</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-tight">Your project readability is within the <span className="text-primary">top 5%</span>.</p>
            </div>
          </GlassPanel>
        </div>
      </div>
    </main>
  );
};
