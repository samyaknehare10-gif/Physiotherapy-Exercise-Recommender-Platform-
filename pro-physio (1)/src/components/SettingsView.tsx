import React from 'react';
import { ReminderSettings } from '../types';
import { motion } from 'motion/react';
import { Bell, Clock, Calendar, Shield, User, Globe, Moon, Sun } from 'lucide-react';

interface Props {
  settings: ReminderSettings;
  onUpdateSettings: (settings: ReminderSettings) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const SettingsView: React.FC<Props> = ({ settings, onUpdateSettings, isDarkMode, onToggleDarkMode }) => {
  const frequencies: { id: ReminderSettings['frequency']; label: string }[] = [
    { id: 'daily', label: 'Daily' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'biweekly', label: 'Every 2 Weeks' },
    { id: 'monthly', label: 'Monthly' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <div className="flex items-center gap-3 mb-4 px-4">
        <div className="w-1.5 h-8 bg-indigo-600 rounded-full" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">App Settings</h2>
      </div>

      {/* Reminders Section */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] p-10 border border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/30 dark:shadow-none space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50/50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm">
              <Bell size={28} />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Assessment Reminders</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Get notified when it's time for your next check-up.</p>
            </div>
          </div>
          <button
            onClick={() => onUpdateSettings({ ...settings, enabled: !settings.enabled })}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-all focus:outline-none shadow-inner ${
              settings.enabled ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform shadow-md ${
                settings.enabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {settings.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-8 border-t border-white/50 dark:border-slate-800/50 space-y-8"
          >
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Calendar size={14} />
                Frequency
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {frequencies.map((freq) => (
                  <button
                    key={freq.id}
                    onClick={() => onUpdateSettings({ ...settings, frequency: freq.id })}
                    className={`px-4 py-3 rounded-2xl text-xs font-black transition-all border ${
                      settings.frequency === freq.id
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200'
                        : 'bg-white/60 dark:bg-slate-800/60 border-white dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-indigo-200 shadow-sm'
                    }`}
                  >
                    {freq.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Clock size={14} />
                Preferred Time
              </label>
              <input
                type="time"
                value={settings.time}
                onChange={(e) => onUpdateSettings({ ...settings, time: e.target.value })}
                className="w-full sm:w-56 px-6 py-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 text-slate-900 dark:text-white font-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
              />
            </div>
          </motion.div>
        )}
      </section>

      {/* Appearance Section */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] p-10 border border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/30 dark:shadow-none space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-amber-50/50 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-sm">
              {isDarkMode ? <Moon size={28} /> : <Sun size={28} />}
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Appearance</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Switch between light and dark themes.</p>
            </div>
          </div>
          <button
            onClick={onToggleDarkMode}
            className="px-8 py-3.5 rounded-2xl bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-black uppercase tracking-widest hover:bg-slate-700 dark:hover:bg-white transition-all shadow-lg"
          >
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </section>

      {/* Account Section */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] p-10 border border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/30 dark:shadow-none space-y-8">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50/50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm">
            <User size={28} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Account Profile</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Manage your personal health profile and data.</p>
          </div>
        </div>
        <div className="pt-8 border-t border-white/50 dark:border-slate-800/50 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Full Name</p>
            <p className="text-base font-black text-slate-900 dark:text-white">Samyak Nehare</p>
          </div>
          <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</p>
            <p className="text-base font-black text-slate-900 dark:text-white">samyaknehare10@gmail.com</p>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] p-10 border border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/30 dark:shadow-none space-y-8">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-50/50 dark:bg-rose-900/30 flex items-center justify-center text-rose-600 dark:text-rose-400 shadow-sm">
            <Shield size={28} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Privacy & Data</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Your health data is stored locally on your device.</p>
          </div>
        </div>
        <button className="w-full py-4 rounded-2xl border-2 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 font-black text-xs uppercase tracking-widest hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all">
          Clear All Local Data
        </button>
      </section>
    </div>
  );
};
