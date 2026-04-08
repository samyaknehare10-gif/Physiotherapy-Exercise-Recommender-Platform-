import { useState, useEffect } from 'react';
import { HealthData, HistoryItem, StructuredPrescription } from './types';
import { generateExercisePrescription } from './services/gemini';
import { HealthForm } from './components/HealthForm';
import { PrescriptionView } from './components/PrescriptionView';
import { PrescriptionDisplay } from './components/PrescriptionDisplay';
import { LoadingState } from './components/LoadingState';
import { LoginPage } from './components/LoginPage';
import { HistoryView } from './components/HistoryView';
import { Dashboard } from './components/Dashboard';
import { SettingsView } from './components/SettingsView';
import { AboutView } from './components/AboutView';
import { Footprints, History, Settings, Bell, LogOut, PlusCircle, Sun, Moon, LayoutDashboard, Menu, X as CloseIcon, Activity, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ReminderSettings } from './types';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('pro_physio_isLoggedIn') === 'true';
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('pro_physio_theme') === 'dark';
  });
  const [isLoading, setIsLoading] = useState(false);
  const [prescription, setPrescription] = useState<StructuredPrescription | string | null>(null);
  const [currentBmi, setCurrentBmi] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'new' | 'history' | 'settings' | 'about'>('dashboard');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>(() => {
    const saved = localStorage.getItem('pro_physio_reminders');
    return saved ? JSON.parse(saved) : { enabled: false, frequency: 'weekly', time: '09:00' };
  });

  // Save reminder settings
  useEffect(() => {
    localStorage.setItem('pro_physio_reminders', JSON.stringify(reminderSettings));
  }, [reminderSettings]);

  // Check for reminders
  useEffect(() => {
    if (!reminderSettings.enabled) return;

    const checkReminders = () => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      if (currentTime === reminderSettings.time) {
        const lastNotified = reminderSettings.lastNotified ? new Date(reminderSettings.lastNotified) : null;
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        let shouldNotify = false;
        if (!lastNotified) {
          shouldNotify = true;
        } else {
          const lastDate = new Date(lastNotified.getFullYear(), lastNotified.getMonth(), lastNotified.getDate());
          const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
          
          if (reminderSettings.frequency === 'daily' && diffDays >= 1) shouldNotify = true;
          if (reminderSettings.frequency === 'weekly' && diffDays >= 7) shouldNotify = true;
          if (reminderSettings.frequency === 'biweekly' && diffDays >= 14) shouldNotify = true;
          if (reminderSettings.frequency === 'monthly' && diffDays >= 30) shouldNotify = true;
        }

        if (shouldNotify) {
          // In a real app, we'd use the Notification API, but for this demo we'll use a state-based alert
          setError(`Reminder: It's time for your ${reminderSettings.frequency} health assessment!`);
          setReminderSettings(prev => ({ ...prev, lastNotified: now.toISOString() }));
        }
      }
    };

    const interval = setInterval(checkReminders, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [reminderSettings]);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('pro_physio_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('pro_physio_history', JSON.stringify(history));
  }, [history]);

  // Persist login state
  useEffect(() => {
    localStorage.setItem('pro_physio_isLoggedIn', isLoggedIn.toString());
  }, [isLoggedIn]);

  // Handle theme changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pro_physio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('pro_physio_theme', 'light');
    }
  }, [isDarkMode]);

  const handleFormSubmit = async (data: HealthData) => {
    setIsLoading(true);
    setError(null);
    try {
      const bmi = (data.weight / ((data.height / 100) * (data.height / 100))).toFixed(1);
      setCurrentBmi(bmi);
      const result = await generateExercisePrescription(data);
      setPrescription(result);
      
      // Add to history
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        healthData: data,
        prescription: result.summary, // Use summary as fallback for old view
        structuredPrescription: result,
        bmi: bmi,
      };
      setHistory(prev => [newItem, ...prev]);

      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError('Failed to generate prescription. Please check your connection and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectItem = (item: HistoryItem) => {
    setPrescription(item.structuredPrescription || item.prescription);
    setCurrentBmi(item.bmi);
    setActiveView('new');
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDeleteItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleAddProgressLog = (historyId: string, log: { feedback: string; painLevel: number; completedExercises: boolean }) => {
    setHistory(prev => prev.map(item => {
      if (item.id === historyId) {
        const newLog = {
          ...log,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        };
        return {
          ...item,
          progressLogs: [...(item.progressLogs || []), newLog]
        };
      }
      return item;
    }));
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'new', label: 'New Assessment', icon: PlusCircle },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300 relative">
      <div className="network-bg" />
      <AnimatePresence>
        {isLoading && <LoadingState />}
      </AnimatePresence>

      {/* Sidebar Overlay (Mobile) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl border-r border-white/50 dark:border-slate-800/50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <Activity size={24} />
              </div>
              <span className="text-xl font-black text-slate-800 dark:text-white tracking-tighter">PRO PHYSIO</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-slate-600">
              <CloseIcon size={20} />
            </button>
          </div>

          <nav className="flex-grow px-4 space-y-2 mt-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id as any);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all group ${
                  activeView === item.id 
                    ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-none' 
                    : 'text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <item.icon size={20} className={activeView === item.id ? 'text-indigo-400 dark:text-indigo-600' : 'group-hover:text-indigo-500'} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-8 mt-auto">
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden relative z-10">
        {/* Top Header */}
        <header className="bg-transparent h-24 flex items-center justify-between px-8 shrink-0">
          <div className="md:hidden">
            <button onClick={() => setIsSidebarOpen(true)} className="w-12 h-12 flex items-center justify-center bg-white/40 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm text-slate-500">
              <Menu size={24} />
            </button>
          </div>
          
          <div className="hidden md:flex items-center gap-8 ml-auto">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-12 h-12 flex items-center justify-center bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-2xl border border-white/50 dark:border-slate-800/50 shadow-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-all"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="flex items-center gap-4 pl-8 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Client</p>
                <p className="text-sm font-black text-slate-900 dark:text-white">Samyak Nehare</p>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100" 
                  alt="Profile" 
                  className="w-12 h-12 rounded-2xl border-2 border-white dark:border-slate-700 shadow-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-grow overflow-y-auto p-4 sm:p-8 md:p-12">
          <div className="max-w-5xl mx-auto">
            {activeView === 'dashboard' && (
              <Dashboard 
                history={history} 
                onNewPlan={() => setActiveView('new')} 
                onViewHistory={() => setActiveView('history')} 
                onSelectItem={handleSelectItem}
              />
            )}

            {activeView === 'new' && (
              <div className="space-y-8">
                <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-8 sm:p-12 rounded-[3rem] border border-white/50 dark:border-slate-800/50 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                  <div className="flex items-center gap-6 mb-12">
                    <div className="relative">
                      <div className="bg-white rounded-2xl p-1 shadow-xl">
                        <img 
                          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150" 
                          alt="Profile" 
                          className="w-24 h-24 rounded-xl object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-3 py-1 rounded-lg shadow-sm border border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Profile</span>
                      </div>
                    </div>
                    <div>
                      <h1 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight">Health Assessment</h1>
                    </div>
                  </div>

                  <HealthForm onSubmit={handleFormSubmit} isLoading={isLoading} />
                </div>

                <AnimatePresence>
                  {prescription && (
                    <motion.section 
                      id="results" 
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pt-12 border-t border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-1.5 h-8 bg-emerald-500 rounded-full" />
                          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">AI Analysis & Prescription</h2>
                        </div>
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => setActiveView('dashboard')}
                            className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2"
                          >
                            <LayoutDashboard size={16} />
                            Back to Dashboard
                          </button>
                          <button 
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            Back to top
                          </button>
                        </div>
                      </div>
                      {typeof prescription === 'string' ? (
                        <PrescriptionView prescription={prescription} bmi={currentBmi || undefined} />
                      ) : (
                        <PrescriptionDisplay prescription={prescription} />
                      )}
                    </motion.section>
                  )}
                </AnimatePresence>
              </div>
            )}

            {activeView === 'history' && (
              <div className="space-y-12">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                  <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-black text-slate-900 dark:text-white tracking-tight sm:text-5xl"
                  >
                    Health <span className="text-indigo-600 dark:text-indigo-400">Journey</span>
                  </motion.h1>
                  <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
                    Review your past assessments and track your progress over time.
                  </p>
                </div>
                <HistoryView 
                  history={history} 
                  onSelectItem={handleSelectItem} 
                  onDeleteItem={handleDeleteItem} 
                  onAddProgressLog={handleAddProgressLog}
                />
              </div>
            )}

            {activeView === 'settings' && (
              <SettingsView 
                settings={reminderSettings} 
                onUpdateSettings={setReminderSettings}
                isDarkMode={isDarkMode}
                onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
              />
            )}

            {activeView === 'about' && (
              <AboutView />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
