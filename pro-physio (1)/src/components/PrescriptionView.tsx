import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, Download, Share2, Copy, Check, Zap, Heart, Activity, Thermometer, Save } from 'lucide-react';

interface Props {
  prescription: string;
  bmi?: string;
}

export const PrescriptionView: React.FC<Props> = ({ prescription, bmi }) => {
  const [copied, setCopied] = useState(false);
  const [vitals, setVitals] = useState({
    heartRate: '',
    bloodPressure: '',
    temperature: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleVitalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setVitals(prev => ({ ...prev, [name]: value }));
    if (saveSuccess) setSaveSuccess(false);
  };

  const handleSaveVitals = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 800);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prescription);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-white/50 dark:border-slate-800/50 overflow-hidden transition-all duration-300"
    >
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border-b border-white/50 dark:border-slate-800/50 px-8 sm:px-12 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center flex-wrap gap-6">
          <div className="flex items-center gap-4 text-slate-800 dark:text-white font-black tracking-tight">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-xl shadow-indigo-200">
              <ClipboardList size={24} className="text-white" />
            </div>
            <span className="text-xl sm:text-2xl">Your Personalized Plan</span>
          </div>
          {bmi && (
            <div className="flex items-center gap-3 bg-white/80 dark:bg-slate-800/80 px-5 py-2 rounded-2xl border border-white dark:border-slate-700 text-[10px] sm:text-xs font-black shadow-sm">
              <span className="text-slate-400 dark:text-slate-500 uppercase tracking-widest">BMI Analysis</span>
              <span className="text-indigo-600 dark:text-indigo-400 text-sm">{bmi}</span>
            </div>
          )}
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleCopy}
            className="flex items-center gap-3 px-6 py-3 bg-white/80 dark:bg-slate-800/80 border border-white dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-2xl transition-all text-slate-600 dark:text-slate-400 font-black text-xs uppercase tracking-widest shadow-sm active:scale-95"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Check size={18} className="text-emerald-500" />
                  <span>Copied!</span>
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Copy size={18} />
                  <span>Copy Plan</span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          <button className="w-12 h-12 flex items-center justify-center bg-white/80 dark:bg-slate-800/80 border border-white dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-2xl transition-all text-slate-500 dark:text-slate-400 shadow-sm" title="Download PDF">
            <Download size={20} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center bg-white/80 dark:bg-slate-800/80 border border-white dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-2xl transition-all text-slate-500 dark:text-slate-400 shadow-sm" title="Share">
            <Share2 size={20} />
          </button>
        </div>
      </div>
      
      <div className="p-8 sm:p-16">
        <div className="markdown-body prose prose-slate dark:prose-invert max-w-none">
          <Markdown
            components={{
              h1: ({ node, ...props }) => (
                <h1 {...props} className="text-4xl font-black text-slate-900 dark:text-white mt-16 mb-8 pb-6 border-b-2 border-slate-100 dark:border-slate-800 tracking-tight" />
              ),
              h2: ({ node, ...props }) => (
                <h2 {...props} className="text-3xl font-black text-slate-800 dark:text-white mt-12 mb-6 flex items-center gap-4 before:content-[''] before:w-2 before:h-10 before:bg-indigo-600 before:rounded-full tracking-tight" />
              ),
              h3: ({ node, ...props }) => (
                <h3 {...props} className="text-xl font-black text-slate-800 dark:text-white mt-10 mb-5 bg-white/60 dark:bg-slate-800/60 px-6 py-3 rounded-2xl inline-block shadow-sm border border-white dark:border-slate-700" />
              ),
              p: ({ node, ...props }) => (
                <p {...props} className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 text-xl font-medium" />
              ),
              ul: ({ node, ...props }) => (
                <ul {...props} className="space-y-6 mb-10 text-slate-600 dark:text-slate-400" />
              ),
              li: ({ node, ...props }) => (
                <li {...props} className="flex items-start gap-4 text-xl font-medium">
                  <div className="mt-2.5 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] shrink-0" />
                  <span>{props.children}</span>
                </li>
              ),
              strong: ({ node, ...props }) => (
                <strong {...props} className="font-black text-slate-900 dark:text-white bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-lg" />
              ),
              hr: ({ node, ...props }) => (
                <hr {...props} className="my-16 border-slate-100 dark:border-slate-800" />
              ),
              blockquote: ({ node, ...props }) => (
                <blockquote {...props} className="border-l-8 border-indigo-100 dark:border-indigo-900/50 pl-8 italic text-slate-500 dark:text-slate-400 my-10 text-2xl font-medium bg-slate-50/50 dark:bg-slate-800/30 py-6 rounded-r-[2rem]" />
              )
            }}
          >
            {prescription}
          </Markdown>
        </div>
      </div>

      {/* Manual Vitals Input Section */}
      <div className="px-8 sm:px-16 pb-12">
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-[3rem] p-8 sm:p-12 border border-white dark:border-slate-700 shadow-xl">
          <div className="flex items-center gap-5 mb-10">
            <div className="bg-rose-100 dark:bg-rose-900/30 p-3 rounded-2xl text-rose-600 dark:text-rose-400 shadow-sm">
              <Activity size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Track Current Vitals</h3>
              <p className="text-base text-slate-500 dark:text-slate-400 font-medium">Log your vitals during your exercise session.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Heart size={14} className="text-rose-500" /> Heart Rate (bpm)
              </label>
              <input
                type="number"
                name="heartRate"
                value={vitals.heartRate}
                onChange={handleVitalChange}
                placeholder="e.g. 72"
                className="w-full px-6 py-4 rounded-2xl border border-white dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white/80 dark:bg-slate-700/80 text-slate-700 dark:text-white font-black shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Activity size={14} className="text-indigo-500" /> Blood Pressure
              </label>
              <input
                type="text"
                name="bloodPressure"
                value={vitals.bloodPressure}
                onChange={handleVitalChange}
                placeholder="e.g. 120/80"
                className="w-full px-6 py-4 rounded-2xl border border-white dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white/80 dark:bg-slate-700/80 text-slate-700 dark:text-white font-black shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Thermometer size={14} className="text-amber-500" /> Temperature (°C)
              </label>
              <input
                type="number"
                step="0.1"
                name="temperature"
                value={vitals.temperature}
                onChange={handleVitalChange}
                placeholder="e.g. 36.6"
                className="w-full px-6 py-4 rounded-2xl border border-white dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white/80 dark:bg-slate-700/80 text-slate-700 dark:text-white font-black shadow-sm"
              />
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <button
              onClick={handleSaveVitals}
              disabled={isSaving}
              className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
                saveSuccess 
                  ? 'bg-emerald-500 text-white shadow-emerald-200' 
                  : 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-white shadow-slate-200'
              }`}
            >
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : saveSuccess ? (
                <>
                  <Check size={20} />
                  <span>Vitals Saved</span>
                </>
              ) : (
                <>
                  <Save size={20} />
                  <span>Save Vitals</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-10 sm:p-16 relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="flex items-start gap-6 bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl relative z-10">
          <div className="bg-amber-400 p-3 rounded-2xl text-slate-900 shadow-lg">
            <Zap size={24} />
          </div>
          <div className="space-y-2">
            <span className="font-black text-white uppercase tracking-[0.2em] text-[10px] block opacity-60">Medical Disclaimer</span>
            <p className="text-lg text-white font-medium leading-relaxed">
              This prescription is AI-generated based on the data provided. Always consult with a medical professional before starting a new exercise regimen, especially if you have pre-existing conditions.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
