import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Gauge, Sigma, Lightbulb, Copy, Trash2, FileCode, Wand2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassPanel } from '../components/GlassPanel';
import { AnalysisResult, AnalysisInsight } from '../types';
import { cn } from '../lib/utils';

interface DashboardProps {
  onAnalyze: (code: string) => Promise<void>;
  isAnalyzing: boolean;
  lastResult: AnalysisResult | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ onAnalyze, isAnalyzing, lastResult }) => {
  const [code, setCode] = useState('// Paste your code here...\n\nfunction example() {\n  if (true) {\n    console.log("Hello Glacier!");\n  }\n}');

  const handleAnalyze = () => {
    onAnalyze(code);
  };

  return (
    <main className="pt-24 pb-12 px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1600px] mx-auto w-full">
      {/* Left Side: Code Editor */}
      <section className="lg:col-span-7 flex flex-col min-h-[600px]">
        <GlassPanel className="flex flex-col flex-grow shadow-[0_0_40px_rgba(0,0,0,0.3)]">
          {/* Editor Header */}
          <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <span className="ml-4 text-xs font-mono text-on-surface-variant uppercase tracking-widest">main.ts</span>
            </div>
            <div className="flex gap-4">
              <button onClick={() => navigator.clipboard.writeText(code)} className="text-on-surface-variant hover:text-primary transition-colors">
                <Copy size={16} />
              </button>
              <button onClick={() => setCode('')} className="text-on-surface-variant hover:text-primary transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          {/* Editor Area */}
          <div className="flex-grow relative">
            <Editor
              height="100%"
              defaultLanguage="typescript"
              theme="vs-dark"
              value={code}
              onChange={(v) => setCode(v || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: 'Fira Code',
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                readOnly: false,
                automaticLayout: true,
                padding: { top: 16, bottom: 16 },
                backgroundColor: 'transparent',
              }}
            />
          </div>

          {/* Editor Footer */}
          <div className="px-4 py-2 bg-white/5 border-t border-white/5 text-[10px] text-on-surface-variant flex justify-between uppercase tracking-widest">
            <span>UTF-8</span>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
            >
              {isAnalyzing ? "Analyzing..." : "Run Analysis"}
              <Wand2 size={12} />
            </button>
          </div>
        </GlassPanel>
      </section>

      {/* Right Side: Results Panel */}
      <aside className="lg:col-span-5 flex flex-col gap-6">
        {/* Summary Grid */}
        <div className="grid grid-cols-2 gap-4">
          <GlassPanel className="p-5 border-l-4 border-l-green-400">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Complexity</span>
              <Gauge className="text-green-400" size={18} />
            </div>
            <div className="text-3xl font-bold text-on-surface">{lastResult?.complexity || '--'}</div>
            <div className="text-[10px] text-green-400/80 font-bold uppercase mt-1">
              {lastResult ? (lastResult.complexity < 5 ? 'Status: Low (Stable)' : 'Status: Moderate') : 'Waiting for input'}
            </div>
          </GlassPanel>

          <GlassPanel className="p-5 border-l-4 border-l-tertiary">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Functions</span>
              <Sigma className="text-tertiary" size={18} />
            </div>
            <div className="text-3xl font-bold text-on-surface">{lastResult?.functions || '--'}</div>
            <div className="text-[10px] text-tertiary/80 font-bold uppercase mt-1">
              {lastResult ? 'Scanning complete' : 'Idle'}
            </div>
          </GlassPanel>
        </div>

        {/* Readability Score */}
        <GlassPanel elevated className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-on-surface tracking-tight">Readability Score</h3>
            <span className="text-2xl font-extrabold text-primary">
              {lastResult?.readability || '0'}
              <span className="text-sm font-normal text-on-surface-variant">/100</span>
            </span>
          </div>
          <div className="relative w-full h-3 bg-surface-container-highest rounded-full overflow-hidden mb-6">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${lastResult?.readability || 0}%` }}
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary/40 to-primary shadow-[0_0_15px_rgba(125,211,252,0.4)] rounded-full"
            />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] uppercase font-bold tracking-tighter">
            <div className="text-on-surface-variant">Density: <span className="text-primary">Good</span></div>
            <div className="text-on-surface-variant">Naming: <span className="text-primary">Great</span></div>
            <div className="text-on-surface-variant">Comments: <span className="text-tertiary">Low</span></div>
          </div>
        </GlassPanel>

        {/* Actionable Insights */}
        <GlassPanel className="flex-grow p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="text-primary" size={20} />
            <h3 className="font-semibold text-on-surface tracking-tight">Actionable Insights</h3>
          </div>
          <div className="space-y-4 flex-grow overflow-y-auto pr-2">
            {lastResult?.insights.map((insight, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-4 rounded-lg bg-surface-container-low border border-white/5 hover:border-primary/30 transition-all cursor-pointer"
              >
                <div className="flex gap-4">
                  <div className={cn(
                    "mt-1 w-6 h-6 rounded flex items-center justify-center",
                    insight.type === 'complexity' ? "bg-primary/10 text-primary" :
                    insight.type === 'error' ? "bg-error/10 text-error" : "bg-tertiary/10 text-tertiary"
                  )}>
                    {insight.type === 'complexity' ? <Sigma size={12} /> : 
                     insight.type === 'error' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors capitalize">
                      {insight.type} Issue
                    </h4>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      {insight.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            {!lastResult && (
              <div className="text-center py-12 text-on-surface-variant opacity-50">
                <FileCode size={48} className="mx-auto mb-4" />
                <p className="text-sm">Run analysis to see insights</p>
              </div>
            )}
          </div>
          <button className="mt-6 w-full py-3 border border-outline hover:border-primary/50 text-on-surface-variant hover:text-primary rounded-lg text-xs font-bold uppercase tracking-widest transition-all">
            Generate Documentation
          </button>
        </GlassPanel>
      </aside>
    </main>
  );
};
