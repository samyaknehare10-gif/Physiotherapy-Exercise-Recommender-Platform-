import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Footprints, Mail, Lock, ArrowRight, Github, Chrome, Sun, Moon } from 'lucide-react';

interface Props {
  onLogin: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const LoginPage: React.FC<Props> = ({ onLogin, isDarkMode, onToggleDarkMode }) => {
  const [email, setEmail] = useState(() => localStorage.getItem('pro_physio_remembered_email') || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(!!localStorage.getItem('pro_physio_remembered_email'));
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (rememberMe) {
      localStorage.setItem('pro_physio_remembered_email', email);
    } else {
      localStorage.removeItem('pro_physio_remembered_email');
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-300 relative overflow-hidden">
      <div className="network-bg" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-8 sm:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-white/50 dark:border-slate-800/50 relative z-10"
      >
        <div className="flex justify-end">
          <button 
            onClick={onToggleDarkMode}
            className="p-2 text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-all"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.5, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-indigo-900/20 mb-2"
          >
            <Footprints className="text-white" size={32} />
          </motion.div>
          <h2 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Access your personalized health dashboard</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                <Mail size={20} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-12 pr-5 py-4 bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                placeholder="Email address"
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                <Lock size={20} />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-12 pr-5 py-4 bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer font-bold">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 dark:bg-slate-800" 
              />
              Remember me
            </label>
            <a href="#" className="font-black text-indigo-600 dark:text-indigo-400 hover:underline">Forgot password?</a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full flex justify-center py-5 px-4 border border-transparent text-lg font-black rounded-2xl text-white bg-slate-800 dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-xl shadow-slate-200/50 dark:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span className="flex items-center gap-2">
                Sign in <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </form>

        <div className="relative mt-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-4 bg-transparent text-slate-400 font-black uppercase tracking-widest">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button className="flex items-center justify-center gap-3 py-4 px-4 bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all font-black text-slate-700 dark:text-slate-300 shadow-sm">
            <Chrome size={20} /> Google
          </button>
          <button className="flex items-center justify-center gap-3 py-4 px-4 bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all font-black text-slate-700 dark:text-slate-300 shadow-sm">
            <Github size={20} /> GitHub
          </button>
        </div>

        <p className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400 font-medium">
          Don't have an account?{' '}
          <a href="#" className="font-black text-indigo-600 dark:text-indigo-400 hover:underline">Sign up for free</a>
        </p>
      </motion.div>
    </div>
  );
};
