import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Zap, ShieldCheck, Activity } from 'lucide-react';

const NeuralNetwork = () => {
  const nodes = [
    { id: 1, x: 15, y: 25 },
    { id: 2, x: 85, y: 20 },
    { id: 3, x: 50, y: 45 },
    { id: 4, x: 20, y: 75 },
    { id: 5, x: 80, y: 80 },
    { id: 6, x: 45, y: 90 },
    { id: 7, x: 10, y: 50 },
    { id: 8, x: 90, y: 55 },
    { id: 9, x: 30, y: 15 },
    { id: 10, x: 70, y: 15 },
    { id: 11, x: 30, y: 85 },
    { id: 12, x: 70, y: 85 },
  ];

  const connections = [
    [1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 7], [4, 7], [2, 8], [5, 8], [3, 7], [3, 8],
    [9, 1], [9, 3], [10, 2], [10, 3], [11, 4], [11, 6], [12, 5], [12, 6]
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg className="w-full h-full opacity-30">
        {connections.map(([from, to], i) => {
          const start = nodes.find(n => n.id === from)!;
          const end = nodes.find(n => n.id === to)!;
          return (
            <React.Fragment key={i}>
              <motion.line
                x1={`${start.x}%`}
                y1={`${start.y}%`}
                x2={`${end.x}%`}
                y2={`${end.y}%`}
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-indigo-400"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0.1, 0.4, 0.1] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
              />
              {/* Signal Particle */}
              <motion.circle
                r="1"
                fill="#a0aec0"
                animate={{ 
                  cx: [`${start.x}%`, `${end.x}%`],
                  cy: [`${start.y}%`, `${end.y}%`],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "linear"
                }}
              />
            </React.Fragment>
          );
        })}
      </svg>
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(45,55,72,0.5)]"
          style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.8, 0.4],
            boxShadow: [
              "0 0 8px rgba(45,55,72,0.3)",
              "0 0 16px rgba(45,55,72,0.6)",
              "0 0 8px rgba(45,55,72,0.3)"
            ]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: node.id * 0.2,
          }}
        />
      ))}
    </div>
  );
};

const DataStream = ({ delay = 0, rotation = 0, speed = 2 }) => (
  <motion.div
    style={{ rotate: rotation }}
    className="absolute inset-0 flex items-center justify-center pointer-events-none"
  >
    <div className="w-64 h-[1px] relative">
      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ 
          x: [0, 120], 
          opacity: [0, 1, 0],
          scale: [0.5, 1.2, 0.5]
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          delay,
          ease: "linear"
        }}
        className="absolute top-[-2px] w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_12px_rgba(160,174,192,1)]"
      />
      <div className="w-full h-full bg-gradient-to-r from-transparent via-indigo-200 to-transparent opacity-10" />
    </div>
  </motion.div>
);

const FloatingBlob = ({ color, size, top, left, duration, delay }) => (
  <motion.div
    animate={{
      x: [0, 30, -30, 0],
      y: [0, -40, 40, 0],
      scale: [1, 1.2, 0.8, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
    className={`absolute ${size} ${color} rounded-full blur-[60px] opacity-20 pointer-events-none`}
    style={{ top, left }}
  />
);

const PulsingRing = ({ delay = 0, size = "w-32 h-32" }) => (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ 
      scale: [0.8, 1.8], 
      opacity: [0.4, 0] 
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: "easeOut"
    }}
    className={`absolute ${size} border border-indigo-300/30 rounded-full`}
  />
);

export const LoadingState: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  const messages = [
    "Mapping physiological data points...",
    "Processing biometric neural clusters...",
    "Syncing FITT-VP training vectors...",
    "Optimizing cardiovascular pathways...",
    "Calibrating metabolic response models...",
    "Validating safety protocols via Neural Engine...",
  ];

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 2500);

    return () => {
      clearInterval(messageInterval);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xl p-4"
    >
      {/* Background Blobs */}
      <FloatingBlob color="bg-indigo-500" size="w-96 h-96" top="-10%" left="-10%" duration={20} delay={0} />
      <FloatingBlob color="bg-purple-500" size="w-80 h-80" top="60%" left="70%" duration={25} delay={2} />
      <FloatingBlob color="bg-emerald-500" size="w-64 h-64" top="20%" left="80%" duration={18} delay={5} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white/90 rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] p-8 sm:p-12 max-w-md w-full text-center space-y-12 relative overflow-hidden backdrop-blur-md border border-white/50"
      >
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              backgroundPosition: ["0px 0px", "40px 40px"] 
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(#2d3748 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }}
          />
        </div>

        {/* Scanning Line */}
        <motion.div
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent z-0 pointer-events-none"
        />

        {/* Neural Network Visualization */}
        <NeuralNetwork />

        {/* Animation Stage */}
        <div className="relative h-56 flex items-center justify-center">
          {/* Data Streams with varied speeds */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((rot, i) => (
            <DataStream key={rot} rotation={rot} delay={i * 0.15} speed={1.5 + (i % 3) * 0.5} />
          ))}
          
          {/* Pulsing Rings */}
          <PulsingRing delay={0} size="w-28 h-28" />
          <PulsingRing delay={1.3} size="w-36 h-36" />
          <PulsingRing delay={2.6} size="w-44 h-44" />

          {/* Central AI Core */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              boxShadow: [
                "0 0 30px rgba(45, 55, 72, 0.3)",
                "0 0 60px rgba(45, 55, 72, 0.5)",
                "0 0 30px rgba(45, 55, 72, 0.3)"
              ]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 bg-indigo-600 p-7 rounded-[2rem] text-white"
          >
            <Activity size={44} />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 border border-dashed border-indigo-300/40 rounded-[2.2rem]"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-indigo-200/10 rounded-[2.5rem]"
            />
          </motion.div>
        </div>

        <div className="space-y-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50/80 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2 border border-indigo-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Neural Engine Processing
          </motion.div>
          <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Synthesizing Profile</h3>
          <div className="h-12 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                initial={{ y: 15, opacity: 0, filter: "blur(4px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -15, opacity: 0, filter: "blur(4px)" }}
                className="text-slate-500 font-medium text-sm max-w-[280px] mx-auto leading-relaxed"
              >
                {messages[messageIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100/80 relative z-10">
          <div className="flex flex-col items-center gap-2.5 group">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 transition-all duration-300 shadow-sm"
            >
              <Brain size={22} className="text-indigo-500" />
            </motion.div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gemini AI</span>
          </div>
          <div className="flex flex-col items-center gap-2.5 group">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="p-3 bg-slate-50 rounded-2xl group-hover:bg-amber-50 transition-all duration-300 shadow-sm"
            >
              <Zap size={22} className="text-amber-500" />
            </motion.div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">FITT-VP</span>
          </div>
          <div className="flex flex-col items-center gap-2.5 group">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-slate-50 rounded-2xl group-hover:bg-emerald-50 transition-all duration-300 shadow-sm"
            >
              <ShieldCheck size={22} className="text-emerald-500" />
            </motion.div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ACSM Safe</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
