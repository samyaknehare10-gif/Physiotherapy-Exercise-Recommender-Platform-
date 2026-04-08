import React, { useState } from 'react';
import { HistoryItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, ChevronRight, Trash2, Activity, Heart, Ruler, Weight, MessageSquare, Plus, CheckCircle, Star, Send, TrendingUp } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';

interface Props {
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
  onDeleteItem: (id: string) => void;
  onAddProgressLog: (historyId: string, log: { feedback: string; painLevel: number; completedExercises: boolean }) => void;
}

export const HistoryView: React.FC<Props> = ({ history, onSelectItem, onDeleteItem, onAddProgressLog }) => {
  const [loggingId, setLoggingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [painLevel, setPainLevel] = useState(0);
  const [completed, setCompleted] = useState(true);

  const handleLogSubmit = (e: React.FormEvent, historyId: string) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    
    onAddProgressLog(historyId, {
      feedback,
      painLevel,
      completedExercises: completed
    });
    setLoggingId(null);
    setFeedback('');
    setPainLevel(0);
    setCompleted(true);
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-20 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none transition-all duration-300">
        <div className="inline-flex bg-slate-50 dark:bg-slate-800 p-8 rounded-[2rem] mb-6 shadow-inner">
          <Calendar size={64} className="text-slate-300 dark:text-slate-600" />
        </div>
        <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">No history yet</h3>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Your generated prescriptions will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-indigo-600 rounded-full" />
          <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
            Past Assessments
          </h3>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white/40 dark:bg-slate-900/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/50 dark:border-slate-800/50 shadow-sm">
          {history.length} {history.length === 1 ? 'Record' : 'Records'}
        </span>
      </div>

      <div className="grid gap-6">
        {history.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-800/50 hover:border-indigo-200 dark:hover:border-indigo-500 shadow-xl shadow-slate-200/30 dark:shadow-none transition-all cursor-pointer relative overflow-hidden"
            onClick={() => onSelectItem(item)}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center flex-wrap gap-3">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 dark:text-slate-500 bg-white/60 dark:bg-slate-800/60 px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-sm">
                    <Clock size={14} />
                    {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-sm">
                    BMI: {item.bmi}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-400">
                    <Activity size={18} className="text-indigo-400" />
                    <span className="text-sm font-black tracking-tight">{item.healthData.age}y, {item.healthData.gender}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-400">
                    <Heart size={18} className="text-rose-400" />
                    <span className="text-sm font-black tracking-tight">{item.healthData.bloodPressure} mmHg</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-400">
                    <Ruler size={18} className="text-emerald-400" />
                    <span className="text-sm font-black tracking-tight">{item.healthData.height}cm</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-400">
                    <Weight size={18} className="text-amber-400" />
                    <span className="text-sm font-black tracking-tight">{item.healthData.weight}kg</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLoggingId(loggingId === item.id ? null : item.id);
                  }}
                  className={`h-12 px-6 rounded-2xl transition-all flex items-center gap-3 font-black text-xs uppercase tracking-widest shadow-lg ${
                    loggingId === item.id 
                      ? 'bg-indigo-600 text-white shadow-indigo-200' 
                      : 'text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'
                  }`}
                >
                  <Plus size={20} />
                  Log Progress
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteItem(item.id);
                  }}
                  className="w-12 h-12 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-2xl transition-all"
                  title="Delete record"
                >
                  <Trash2 size={20} />
                </button>
                <div className="w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-800 group-hover:bg-indigo-600 group-hover:text-white rounded-2xl transition-all shadow-sm">
                  <ChevronRight size={20} />
                </div>
              </div>
            </div>

            <AnimatePresence>
              {loggingId === item.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800"
                  onClick={(e) => e.stopPropagation()}
                >
                  <form onSubmit={(e) => handleLogSubmit(e, item.id)} className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity size={18} className="text-indigo-600" />
                      <h4 className="font-bold text-slate-800 dark:text-white">Log Your Progress</h4>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pain Level (0-10)</label>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" min="0" max="10" 
                            value={painLevel} 
                            onChange={(e) => setPainLevel(Number(e.target.value))}
                            className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                          />
                          <span className="text-lg font-bold text-indigo-600 w-6">{painLevel}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Exercises Completed?</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setCompleted(true)}
                            className={`flex-1 py-2 rounded-xl text-sm font-bold border transition-all ${completed ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-800' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'}`}
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setCompleted(false)}
                            className={`flex-1 py-2 rounded-xl text-sm font-bold border transition-all ${!completed ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-900/20 dark:border-rose-800' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'}`}
                          >
                            No
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Feedback / Notes</label>
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="How did the exercises feel? Any new symptoms?"
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white text-sm min-h-[100px]"
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setLoggingId(null)}
                        className="px-6 py-2 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all flex items-center gap-2"
                      >
                        <Send size={16} /> Save Progress
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress Chart Section */}
            {item.progressLogs && item.progressLogs.length >= 2 && (
              <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={18} className="text-indigo-600" />
                    <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">Progress Visualization</h4>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-600" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Pain Level</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Completion</span>
                    </div>
                  </div>
                </div>
                
                <div className="h-[240px] w-full bg-white/30 dark:bg-slate-800/30 rounded-[2rem] p-6 border border-white/40 dark:border-slate-700/40">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={item.progressLogs
                        .map(log => ({
                          date: new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }),
                          pain: log.painLevel,
                          completed: log.completedExercises ? 10 : 0,
                          timestamp: new Date(log.timestamp).getTime()
                        }))
                        .sort((a, b) => a.timestamp - b.timestamp)
                      }
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="colorPain" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                      <XAxis 
                        dataKey="date" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                        dy={10}
                      />
                      <YAxis 
                        domain={[0, 10]} 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                          borderRadius: '16px', 
                          border: 'none',
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="pain" 
                        stroke="#4f46e5" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorPain)" 
                        name="Pain Level"
                      />
                      <Area 
                        type="stepAfter" 
                        dataKey="completed" 
                        stroke="#10b981" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorComp)" 
                        name="Exercises Done"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Display existing logs */}
            {item.progressLogs && item.progressLogs.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" />
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Progress History</h4>
                </div>
                <div className="space-y-3">
                  {item.progressLogs.map((log) => (
                    <div key={log.id} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/50">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${log.completedExercises ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30'}`}>
                            {log.completedExercises ? 'Completed' : 'Incomplete'}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30">
                            Pain: {log.painLevel}/10
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-400">
                          {new Date(log.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 italic">"{log.feedback}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Subtle progress indicator or preview snippet */}
            <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                {item.prescription.substring(0, 150)}...
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
