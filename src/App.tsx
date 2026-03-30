import React, { useState, useEffect } from 'react';
import { Page, AnalysisResult } from './types';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { History } from './pages/History';
import { Navbar } from './components/Navbar';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [lastResult, setLastResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('glacier_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('glacier_history', JSON.stringify(history));
  }, [history]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
  };

  const handleAnalyze = async (code: string) => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language: 'typescript' })
      });

      if (!response.ok) throw new Error("Analysis failed");

      const data = await response.json();
      const result: AnalysisResult = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        filename: 'main.ts',
        language: 'TypeScript',
        timestamp: new Date().toISOString(),
        code
      };

      setLastResult(result);
      setHistory(prev => [result, ...prev]);
    } catch (error) {
      console.error("Analysis error:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDeleteHistory = (id: string) => {
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  const handleViewHistory = (result: AnalysisResult) => {
    setLastResult(result);
    setCurrentPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Global Background Decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[40%] h-[40%] bg-tertiary/5 blur-[100px] rounded-full"></div>
      </div>

      {isLoggedIn && (
        <Navbar 
          currentPage={currentPage} 
          onPageChange={setCurrentPage} 
          onLogout={handleLogout} 
        />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {currentPage === 'login' && <Login onLogin={handleLogin} />}
          {currentPage === 'dashboard' && (
            <Dashboard 
              onAnalyze={handleAnalyze} 
              isAnalyzing={isAnalyzing} 
              lastResult={lastResult} 
            />
          )}
          {currentPage === 'history' && (
            <History 
              history={history} 
              onDelete={handleDeleteHistory} 
              onView={handleViewHistory} 
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
