import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Terminal, ShieldCheck, CloudCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassPanel } from '../components/GlassPanel';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] -right-[5%] w-[30%] h-[50%] bg-tertiary/5 rounded-full blur-[100px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 mb-6 glass-panel">
            <Terminal className="text-primary" size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface mb-2">Glacier Code Visualizer</h1>
          <p className="text-on-surface-variant max-w-[280px] mx-auto leading-relaxed">
            Access your dashboard to save and review analysis history.
          </p>
        </div>

        <GlassPanel elevated className="p-8 shadow-[0_0_40px_rgba(125,211,252,0.03)]">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-on-surface-variant ml-1" htmlFor="email">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="text-outline group-focus-within:text-primary transition-colors" size={18} />
                </div>
                <input 
                  className="glass-input block w-full pl-10 pr-4 py-3"
                  id="email" 
                  type="email" 
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="password">Password</label>
                <a className="text-xs text-primary hover:text-primary/80 transition-colors" href="#">Forgot password?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="text-outline group-focus-within:text-primary transition-colors" size={18} />
                </div>
                <input 
                  className="glass-input block w-full pl-10 pr-10 py-3"
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-outline hover:text-on-surface-variant transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button className="glass-button w-full py-3.5" type="submit">
              <span>Login</span>
              <ArrowRight size={18} />
            </button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-outline-variant/30"></div>
              <span className="flex-shrink mx-4 text-xs text-outline font-medium">OR CONTINUE WITH</span>
              <div className="flex-grow border-t border-outline-variant/30"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-2.5 px-4 glass-panel border border-outline-variant hover:bg-surface-variant/50 transition-colors rounded-lg text-sm text-on-surface" type="button">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbv3WrePbWuJawNILrQq3qm40_dkaWxLXcw6dS3EAMOwVZY21yQTC-40U4B-9BcWkJQDc1-G4z5erc7BPuCEbpLx1odO6HCJs2gp4MQ50Uwp1qFU46e8sJFSEP_GwY_jj1GSISSlro1mjqZxZJLV-bnJtJR9fnQbkvwaXqIdhxGbUa6ujvqB40X2oasG4pqcIRHWV1A19VO4zXAFZQ6TNgqNQSWlGCmieX6HUKgUW3g88P9vP4Sc-fulrmopmjOaT9y37Es2AObdk" alt="Google" className="w-4 h-4" />
                <span>Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 px-4 glass-panel border border-outline-variant hover:bg-surface-variant/50 transition-colors rounded-lg text-sm text-on-surface" type="button">
                <Terminal size={18} />
                <span>GitHub</span>
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center">
            <p className="text-sm text-on-surface-variant">
              Don't have an account? 
              <a className="text-primary font-medium hover:underline ml-1" href="#">Switch to Signup</a>
            </p>
          </div>
        </GlassPanel>

        <div className="mt-8 flex items-center justify-center gap-6 opacity-40 grayscale group hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} />
            <span className="text-[10px] uppercase tracking-widest font-semibold">Secure Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <CloudCheck size={18} />
            <span className="text-[10px] uppercase tracking-widest font-semibold">Cloud Sync</span>
          </div>
        </div>
      </motion.div>

      <footer className="mt-auto py-8 flex flex-col items-center gap-4 text-sm text-slate-500">
        <div className="flex gap-6">
          <a href="#" className="hover:text-sky-200 transition-colors">Privacy</a>
          <a href="#" className="hover:text-sky-200 transition-colors">Terms</a>
          <a href="#" className="hover:text-sky-200 transition-colors">Docs</a>
        </div>
        <p>© 2024 Glacier Code Visualizer. Built for developers.</p>
      </footer>
    </div>
  );
};
