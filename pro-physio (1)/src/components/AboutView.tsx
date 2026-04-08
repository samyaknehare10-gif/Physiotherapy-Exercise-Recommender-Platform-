import React from 'react';
import { motion } from 'motion/react';
import { Info, Users, ShieldCheck, FileText, Github, Twitter, Globe, Heart, Footprints } from 'lucide-react';

export const AboutView: React.FC = () => {
  const team = [
    { name: 'Dr. Sarah Chen', role: 'Lead Physiotherapist', bio: 'Specializing in sports rehabilitation with 15+ years of clinical experience.' },
    { name: 'Marcus Thorne', role: 'AI Research Lead', bio: 'Expert in medical machine learning and health data analytics.' },
    { name: 'Elena Rodriguez', role: 'UX Designer', bio: 'Focused on creating accessible and intuitive health monitoring interfaces.' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-12 pb-12">
      {/* App Branding */}
      <div className="text-center space-y-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-600/20 mb-4"
        >
          <Footprints className="text-white" size={40} />
        </motion.div>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">PRO PHYSIO</h1>
        <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.3em]">Version 2.1.0</p>
      </div>

      {/* Purpose Section */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[3rem] p-10 border border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/30 dark:shadow-none space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50/50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm">
            <Info size={28} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Our Purpose</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-lg">
          PRO PHYSIO was born from a simple vision: to make professional-grade physiotherapy guidance accessible to everyone, anywhere. By combining clinical expertise with advanced AI, we empower users to take control of their physical health through personalized monitoring and exercise prescriptions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          <div className="flex items-start gap-4 p-6 rounded-[2rem] bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 shadow-sm">
            <ShieldCheck className="text-emerald-500 shrink-0" size={24} />
            <div>
              <p className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-widest">Clinical Accuracy</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Based on ACSM and established physio protocols.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-[2rem] bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 shadow-sm">
            <Heart className="text-rose-500 shrink-0" size={24} />
            <div>
              <p className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-widest">Patient-Centric</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Designed for real-world recovery and progress tracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-4 px-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50/50 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-sm">
            <Users size={28} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">The Team</h2>
        </div>
        <div className="grid gap-6">
          {team.map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/30 dark:shadow-none flex flex-col sm:flex-row gap-8 items-start group hover:border-indigo-200 transition-all"
            >
              <div className="w-20 h-20 rounded-[2rem] bg-white/60 dark:bg-slate-800/60 flex items-center justify-center text-slate-400 shrink-0 shadow-sm group-hover:bg-indigo-50 transition-colors">
                <UserIcon size={40} />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{member.name}</h3>
                <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] mt-1">{member.role}</p>
                <p className="text-base text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-medium">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Legal & Links */}
      <section className="bg-slate-800 dark:bg-slate-900 rounded-[3rem] p-10 sm:p-12 text-white shadow-2xl relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 relative z-10">
          <div className="space-y-6">
            <h3 className="text-xl font-black tracking-tight">Legal Information</h3>
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-4 text-slate-400 hover:text-white transition-all group/link">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover/link:bg-indigo-500/20 group-hover/link:text-indigo-400 transition-all">
                  <FileText size={20} />
                </div>
                <span className="text-sm font-black uppercase tracking-widest">Privacy Policy</span>
              </a>
              <a href="#" className="flex items-center gap-4 text-slate-400 hover:text-white transition-all group/link">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover/link:bg-indigo-500/20 group-hover/link:text-indigo-400 transition-all">
                  <FileText size={20} />
                </div>
                <span className="text-sm font-black uppercase tracking-widest">Terms of Service</span>
              </a>
              <a href="#" className="flex items-center gap-4 text-slate-400 hover:text-white transition-all group/link">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover/link:bg-indigo-500/20 group-hover/link:text-indigo-400 transition-all">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-sm font-black uppercase tracking-widest">Data Protection</span>
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-black tracking-tight">Connect With Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-indigo-500/20 hover:text-indigo-400 transition-all text-slate-400 shadow-sm">
                <Github size={24} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-indigo-500/20 hover:text-indigo-400 transition-all text-slate-400 shadow-sm">
                <Twitter size={24} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-indigo-500/20 hover:text-indigo-400 transition-all text-slate-400 shadow-sm">
                <Globe size={24} />
              </a>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-4 font-medium">
              Have questions or feedback? Reach out to our support team at <span className="text-indigo-400 font-black">support@prophysio.ai</span>
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center relative z-10">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">© 2026 PRO PHYSIO AI. All rights reserved.</p>
        </div>
      </section>
    </div>
  );
};

const UserIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
