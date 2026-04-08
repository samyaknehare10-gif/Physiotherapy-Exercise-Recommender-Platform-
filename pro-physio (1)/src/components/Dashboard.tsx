import React from 'react';
import { HistoryItem } from '../types';
import { motion } from 'motion/react';
import { Activity, TrendingUp, Calendar, ArrowRight, Clipboard, Heart, Scale, Zap, Shield, CheckCircle2, Clock, PlusCircle } from 'lucide-react';

interface Props {
  history: HistoryItem[];
  onNewPlan: () => void;
  onViewHistory: () => void;
  onSelectItem: (item: HistoryItem) => void;
}

export const Dashboard: React.FC<Props> = ({ history, onNewPlan, onViewHistory, onSelectItem }) => {
  const lastItem = history[0];
  const totalPlans = history.length;
  const lastBmi = lastItem?.bmi || 'N/A';
  const latestPrescription = lastItem?.structuredPrescription;
  
  // Stats for health status
  const stats = [
    { label: 'Total Assessments', value: totalPlans, icon: Clipboard, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { label: 'Latest BMI', value: lastBmi, icon: Scale, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Heart Rate', value: lastItem ? `${lastItem.healthData.heartRate} bpm` : 'N/A', icon: Heart, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' },
    { label: 'Blood Pressure', value: lastItem?.healthData.bloodPressure || 'N/A', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  ];

  return (
    <div className="space-y-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black text-slate-800 dark:text-white tracking-tight"
          >
            Welcome back, <span className="text-indigo-600 dark:text-indigo-400">Samyak</span>
          </motion.h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Your recovery journey is progressing beautifully.</p>
        </div>
        <button 
          onClick={onNewPlan}
          className="bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-black flex items-center gap-3 shadow-xl shadow-slate-200/50 dark:shadow-none transition-all active:scale-95 hover:bg-slate-700 dark:hover:bg-white"
        >
          <PlusCircle size={24} />
          New Assessment
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-[2rem] border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none"
          >
            <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-sm`}>
              <stat.icon size={24} />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-12">
          {/* Current Prescription Overview */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-indigo-600 rounded-full" />
              <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Current Prescription</h2>
            </div>
            
            {latestPrescription ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[3rem] p-8 sm:p-12 border border-white/50 dark:border-slate-800/50 shadow-2xl shadow-slate-200/50 dark:shadow-none relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-200">
                      {latestPrescription.riskStratification.category} Risk
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      Generated {new Date(lastItem.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-8 leading-tight">
                    {latestPrescription.summary.length > 150 
                      ? latestPrescription.summary.substring(0, 150) + '...' 
                      : latestPrescription.summary}
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                    {latestPrescription.exercises.slice(0, 4).map((ex, idx) => (
                      <div key={idx} className="bg-white/60 dark:bg-slate-800/60 p-5 rounded-2xl border border-white dark:border-slate-700 shadow-sm flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                          <Activity size={20} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 truncate">{ex.category.replace('_', ' ')}</p>
                          <p className="text-sm font-bold text-slate-800 dark:text-white truncate">{ex.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => onSelectItem(lastItem)}
                    className="mt-10 w-full sm:w-auto bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 px-10 py-4 rounded-2xl font-black hover:bg-slate-700 dark:hover:bg-white transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-200/50 dark:shadow-none"
                  >
                    View Full Plan
                    <ArrowRight size={20} />
                  </button>
                </div>
                
                {/* Decorative background */}
                <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-100/50 dark:bg-indigo-900/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
              </motion.div>
            ) : (
              <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] p-16 text-center">
                <Shield className="mx-auto text-slate-300 mb-6" size={64} />
                <p className="text-xl font-bold text-slate-500 dark:text-slate-400">No prescription active.</p>
                <button onClick={onNewPlan} className="mt-6 text-indigo-600 font-black hover:underline text-lg">Get your first plan</button>
              </div>
            )}
          </section>

          {/* Recent Activity */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-emerald-500 rounded-full" />
                <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Recent Activity</h2>
              </div>
              <button 
                onClick={onViewHistory}
                className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                View all <ArrowRight size={14} />
              </button>
            </div>

            <div className="space-y-4">
              {history.length > 0 ? (
                history.slice(0, 3).map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    onClick={() => onSelectItem(item)}
                    className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-3xl border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none hover:border-indigo-200 dark:hover:border-indigo-800 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-5">
                        <div className="bg-white dark:bg-slate-800 w-14 h-14 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 group-hover:text-indigo-600 transition-colors shadow-sm">
                          <Clipboard size={24} />
                        </div>
                        <div>
                          <p className="text-lg font-black text-slate-800 dark:text-white">
                            {item.structuredPrescription?.riskStratification.category || 'Health Assessment'}
                          </p>
                          <p className="text-sm font-bold text-slate-400">
                            {new Date(item.timestamp).toLocaleDateString(undefined, { dateStyle: 'long' })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-right hidden sm:block">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">BMI</p>
                          <p className="text-lg font-black text-slate-700 dark:text-slate-200">{item.bmi}</p>
                        </div>
                        <div className="bg-indigo-50 dark:bg-indigo-900/30 p-3 rounded-xl text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                          <ArrowRight size={24} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-16 text-center">
                  <Clipboard className="mx-auto text-slate-300 mb-6" size={64} />
                  <p className="text-lg font-bold text-slate-500 dark:text-slate-400">No assessments yet.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-12">
          {/* Health Insights */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-amber-500 rounded-full" />
              <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Insights</h2>
            </div>
            <div className="bg-slate-800 dark:bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Zap size={24} />
                </div>
                <h3 className="text-xl font-black">Daily Tip</h3>
              </div>
              <p className="text-slate-300 font-medium leading-relaxed relative z-10">
                Consistency is key. Even 10 minutes of light stretching daily can significantly improve joint mobility and reduce chronic pain.
              </p>
              <div className="mt-10 pt-8 border-t border-white/10 relative z-10">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">
                  <span>Weekly Goal</span>
                  <span className="text-emerald-400">60%</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '60%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-emerald-500 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)]" 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none">
            <h3 className="text-xl font-black text-slate-800 dark:text-white mb-6">Quick Actions</h3>
            <div className="space-y-4">
              <button onClick={onNewPlan} className="w-full text-left p-5 rounded-2xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all flex items-center gap-5 group border border-transparent hover:border-white dark:hover:border-slate-700 shadow-sm hover:shadow-md">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <PlusCircle size={24} />
                </div>
                <div>
                  <p className="font-black text-slate-800 dark:text-white">New Assessment</p>
                  <p className="text-xs font-bold text-slate-400">Update your vitals</p>
                </div>
              </button>
              
              <button className="w-full text-left p-5 rounded-2xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all flex items-center gap-5 group border border-transparent hover:border-white dark:hover:border-slate-700 shadow-sm hover:shadow-md">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-900/30 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Heart size={24} />
                </div>
                <div>
                  <p className="font-black text-slate-800 dark:text-white">Log Pain</p>
                  <p className="text-xs font-bold text-slate-400">Track your recovery</p>
                </div>
              </button>
            </div>
          </section>

          {/* Health Status Summary */}
          {lastItem && (
            <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none">
              <h3 className="text-xl font-black text-slate-800 dark:text-white mb-6">Health Status</h3>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Age / Gender</span>
                  <span className="text-sm font-black text-slate-700 dark:text-slate-200">{lastItem.healthData.age} / {lastItem.healthData.gender}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Weight / Height</span>
                  <span className="text-sm font-black text-slate-700 dark:text-slate-200">{lastItem.healthData.weight}kg / {lastItem.healthData.height}cm</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">SpO2</span>
                  <span className="text-sm font-black text-emerald-600">{lastItem.healthData.spo2}%</span>
                </div>
                <div className="pt-6 border-t border-white/50 dark:border-slate-800/50">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Clock size={14} />
                    Last updated {new Date(lastItem.timestamp).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
