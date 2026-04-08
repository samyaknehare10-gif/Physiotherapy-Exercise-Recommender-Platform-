import React from 'react';
import { StructuredPrescription, Exercise } from '../types';
import { motion } from 'motion/react';
import { Activity, Shield, Zap, AlertTriangle, Utensils, Info, CheckCircle2, ChevronRight, Play, Pause, X, Clock, BarChart, Repeat, Timer, Maximize, RotateCcw, HeartPulse, Dumbbell, Move, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import ReactPlayer from 'react-player';

const Player = ReactPlayer as any;

interface Props {
  prescription: StructuredPrescription;
}

const VideoPlayer: React.FC<{ url: string, name: string, onClose?: () => void, isModal?: boolean }> = ({ url, name, onClose, isModal }) => {
  const playerRef = React.useRef<any>(null);
  const [playing, setPlaying] = React.useState(true);
  const [volume, setVolume] = React.useState(0.8);
  const [muted, setMuted] = React.useState(false);
  const [played, setPlayed] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [showControls, setShowControls] = React.useState(true);
  const controlsTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const getYouTubeId = (url: string) => {
    const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return ytMatch ? ytMatch[1] : null;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing) setShowControls(false);
    }, 3000);
  };

  React.useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  const isYoutube = !!getYouTubeId(url);

  return (
    <div 
      className={`relative w-full h-full bg-black group/player overflow-hidden ${isModal ? 'rounded-3xl' : 'rounded-2xl'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => playing && setShowControls(false)}
    >
      {isYoutube ? (
        <Player
          ref={playerRef}
          url={url}
          width="100%"
          height="100%"
          playing={playing}
          volume={volume}
          muted={muted}
          controls={false}
          onProgress={(state: any) => setPlayed(state.played)}
          onDuration={(d: number) => setDuration(d)}
          onEnded={() => setPlaying(false)}
          config={{
            youtube: {
              playerVars: { rel: 0, modestbranding: 1, iv_load_policy: 3 }
            } as any
          }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white p-6 text-center">
          <p className="text-sm">Video format not supported for inline playback. <a href={url} target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline font-bold">Open in new tab</a></p>
        </div>
      )}

      {/* Close button for modal */}
      {isModal && onClose && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center text-white transition-all border border-white/10 hover:scale-110"
        >
          <X size={24} />
        </button>
      )}

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && isYoutube && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"
          >
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Progress Bar */}
              <div className="relative w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer group/progress"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const percent = x / rect.width;
                  playerRef.current?.seekTo(percent);
                }}
              >
                <div 
                  className="absolute inset-y-0 left-0 bg-indigo-500 transition-all duration-100"
                  style={{ width: `${played * 100}%` }}
                />
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
                  style={{ left: `${played * 100}%`, marginLeft: '-6px' }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-4">
                  <button 
                    onClick={() => setPlaying(!playing)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    title={playing ? "Pause" : "Play"}
                  >
                    {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                  </button>

                  <div className="flex items-center gap-2 group/volume">
                    <button 
                      onClick={() => setMuted(!muted)}
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                      {muted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                    <div className="w-0 group-hover/volume:w-16 sm:group-hover/volume:w-24 transition-all duration-300 overflow-hidden flex items-center">
                      <input 
                        type="range" 
                        min="0" 
                        max="1" 
                        step="0.01" 
                        value={muted ? 0 : volume}
                        onChange={(e) => {
                          setVolume(parseFloat(e.target.value));
                          setMuted(false);
                        }}
                        className="w-full accent-indigo-500 h-1 cursor-pointer"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={() => playerRef.current?.seekTo(0)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-2 text-xs font-bold"
                    title="Restart Video"
                  >
                    <RotateCcw size={18} />
                    <span className="hidden sm:inline">Restart</span>
                  </button>
                </div>
                
                <div className="text-[10px] font-mono text-white/70 font-bold uppercase tracking-widest">
                  {Math.floor(played * duration / 60)}:{Math.floor(played * duration % 60).toString().padStart(2, '0')} / {Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ExerciseCard: React.FC<{ exercise: Exercise, progression?: string }> = ({ exercise, progression }) => {
  const [sets, setSets] = React.useState(exercise.sets || 3);
  const [reps, setReps] = React.useState(exercise.reps || 10);
  const [showVideo, setShowVideo] = React.useState(false);
  const [isVideoExpanded, setIsVideoExpanded] = React.useState(false);
  const [isCompleted, setIsCompleted] = React.useState(false);
  const videoContainerRef = React.useRef<HTMLDivElement>(null);

  const handleFullscreen = () => {
    if (videoContainerRef.current) {
      if (videoContainerRef.current.requestFullscreen) {
        videoContainerRef.current.requestFullscreen();
      } else if ((videoContainerRef.current as any).webkitRequestFullscreen) {
        (videoContainerRef.current as any).webkitRequestFullscreen();
      } else if ((videoContainerRef.current as any).msRequestFullscreen) {
        (videoContainerRef.current as any).msRequestFullscreen();
      }
    }
  };

  const getYouTubeId = (url: string) => {
    const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return ytMatch ? ytMatch[1] : null;
  };

  const getThumbnailUrl = (ex: Exercise) => {
    if (ex.imageUrl) return ex.imageUrl;
    if (ex.videoUrl) {
      const id = getYouTubeId(ex.videoUrl);
      if (id) {
        return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
      }
    }
    return `https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop`; // Better fitness fallback
  };

  const getCategoryIcon = (category: string, size = 20) => {
    switch (category) {
      case 'cardiovascular': return <HeartPulse size={size} className="text-rose-500" />;
      case 'resistance': return <Dumbbell size={size} className="text-amber-500" />;
      case 'flexibility': return <Move size={size} className="text-emerald-500" />;
      case 'pain_management': return <ShieldCheck size={size} className="text-indigo-500" />;
      default: return <Activity size={size} className="text-slate-500" />;
    }
  };

  return (
    <motion.div 
      layout
      whileHover={{ y: -4 }}
      className={`bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] p-8 border transition-all overflow-hidden ${
        isCompleted ? 'border-emerald-200/50 bg-emerald-50/20 dark:bg-emerald-900/10' : 'border-white/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/40 dark:shadow-none'
      }`}
    >
      <div className="flex flex-col xl:flex-row gap-10">
        <div className="w-full xl:w-80 h-72 xl:h-auto rounded-[2rem] bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center relative group shrink-0 shadow-inner">
          {exercise.videoUrl ? (
            <button 
              onClick={() => setShowVideo(true)}
              className="w-full h-full relative block cursor-pointer"
            >
              <img 
                src={getThumbnailUrl(exercise)} 
                alt={exercise.name}
                className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ${isCompleted ? 'grayscale opacity-50' : ''}`}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src.includes('maxresdefault')) {
                    const id = getYouTubeId(exercise.videoUrl!);
                    target.src = `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
                  }
                }}
              />
              {!isCompleted && (
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-indigo-600 shadow-2xl group-hover:scale-110 transition-transform">
                    <Play size={36} fill="currentColor" className="ml-1" />
                  </div>
                </div>
              )}
              <div className="absolute top-4 right-4">
                <span className="px-4 py-1.5 rounded-full bg-indigo-600 text-[10px] font-black text-white uppercase tracking-widest shadow-lg">
                  Video Demo
                </span>
              </div>
            </button>
          ) : (
            <img 
              src={getThumbnailUrl(exercise)} 
              alt={exercise.name}
              className={`w-full h-full object-cover ${isCompleted ? 'grayscale opacity-50' : ''}`}
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 text-[10px] font-black uppercase tracking-wider shadow-sm pointer-events-none border border-slate-100 dark:border-slate-700 flex items-center gap-2">
            {getCategoryIcon(exercise.category, 14)}
            {exercise.category.replace('_', ' ')}
          </div>
          {isCompleted && (
            <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-full shadow-2xl text-emerald-500">
                <CheckCircle2 size={48} />
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
            <div className="flex-1">
              <div className="flex items-center flex-wrap gap-4 mb-2">
                <h4 className={`text-3xl font-black flex items-center gap-3 transition-colors tracking-tight ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-white'}`}>
                  {exercise.name}
                </h4>
                {isCompleted && (
                  <span className="px-3 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                    Completed
                  </span>
                )}
              </div>
              <p className={`text-base font-medium transition-colors leading-relaxed ${isCompleted ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {exercise.description}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {exercise.videoUrl && (
                <button
                  onClick={() => setIsVideoExpanded(!isVideoExpanded)}
                  className={`w-12 h-12 flex items-center justify-center rounded-2xl border transition-all ${
                    isVideoExpanded 
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' 
                      : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-500 hover:text-indigo-500'
                  }`}
                  title={isVideoExpanded ? "Collapse Video" : "Expand Video"}
                >
                  <Play size={24} />
                </button>
              )}
              <button
                onClick={() => setIsCompleted(!isCompleted)}
                className={`w-12 h-12 flex items-center justify-center rounded-2xl border transition-all ${
                  isCompleted 
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20' 
                    : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:text-emerald-500'
                }`}
                title={isCompleted ? "Mark as Incomplete" : "Mark as Complete"}
              >
                <CheckCircle2 size={24} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-white dark:border-slate-700 group hover:border-indigo-200 transition-colors shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={14} className="text-slate-400" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Frequency</span>
              </div>
              <span className="text-sm font-black text-slate-700 dark:text-slate-200">{exercise.frequency}</span>
            </div>
            
            <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-white dark:border-slate-700 group hover:border-indigo-200 transition-colors shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <BarChart size={14} className="text-slate-400" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Intensity</span>
              </div>
              <span className="text-sm font-black text-slate-700 dark:text-slate-200">{exercise.intensity}</span>
            </div>
            
            {exercise.sets !== undefined && (
              <div className="bg-indigo-50/50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-800 relative group hover:border-indigo-300 transition-colors shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Repeat size={14} className="text-indigo-400" />
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Sets</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-indigo-900 dark:text-indigo-100">{sets}</span>
                  {!isCompleted && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); setSets(Math.max(1, sets - 1)); }} className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-xs font-black shadow-sm hover:bg-indigo-500 hover:text-white transition-colors">-</button>
                      <button onClick={(e) => { e.stopPropagation(); setSets(sets + 1); }} className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-xs font-black shadow-sm hover:bg-indigo-500 hover:text-white transition-colors">+</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {exercise.reps !== undefined && (
              <div className="bg-indigo-50/50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-800 relative group hover:border-indigo-300 transition-colors shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Repeat size={14} className="text-indigo-400" />
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Reps</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-indigo-900 dark:text-indigo-100">{reps}</span>
                  {!isCompleted && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); setReps(Math.max(1, reps - 1)); }} className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-xs font-black shadow-sm hover:bg-indigo-500 hover:text-white transition-colors">-</button>
                      <button onClick={(e) => { e.stopPropagation(); setReps(reps + 1); }} className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-xs font-black shadow-sm hover:bg-indigo-500 hover:text-white transition-colors">+</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {exercise.duration && (
              <div className="bg-indigo-50/50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-800 group hover:border-indigo-300 transition-colors shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Timer size={14} className="text-indigo-400" />
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Duration</span>
                </div>
                <span className="text-sm font-black text-indigo-900 dark:text-indigo-100">{exercise.duration}</span>
              </div>
            )}

            {progression && (
              <div className="bg-emerald-50/50 dark:bg-emerald-900/20 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-800 group hover:border-emerald-300 transition-colors col-span-2 sm:col-span-1 lg:col-span-1 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={14} className="text-emerald-500" />
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Progression</span>
                </div>
                <span className="text-sm font-black text-emerald-800 dark:text-emerald-200 line-clamp-2" title={progression}>{progression}</span>
              </div>
            )}
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-1 h-4 bg-slate-300 rounded-full" />
              <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Execution Guide</h5>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {exercise.instructions.map((step, i) => (
                <li key={i} className={`flex gap-4 text-sm font-medium transition-colors ${isCompleted ? 'text-slate-400' : 'text-slate-600 dark:text-slate-300'}`}>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center text-[10px] font-black transition-all ${
                    isCompleted ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  }`}>
                    {i + 1}
                  </span>
                  <span className={`pt-0.5 ${isCompleted ? 'line-through' : ''}`}>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <AnimatePresence>
            {isVideoExpanded && exercise.videoUrl && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pt-6"
              >
                <div 
                  ref={videoContainerRef}
                  className="relative aspect-video rounded-[2rem] overflow-hidden bg-black border border-slate-200 dark:border-slate-700 shadow-2xl group/video"
                >
                  <VideoPlayer url={exercise.videoUrl} name={exercise.name} />
                  
                  {exercise.videoUrl && (
                    <button
                      onClick={handleFullscreen}
                      className="absolute bottom-6 right-6 px-4 py-2 rounded-xl bg-black/50 hover:bg-black/80 text-white backdrop-blur-md opacity-0 group-hover/video:opacity-100 transition-all border border-white/10 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest z-20"
                    >
                      <Maximize size={16} />
                      Fullscreen
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {showVideo && exercise.videoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-950/95 backdrop-blur-md"
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-[3rem] overflow-hidden shadow-[0_0_100px_-20px_rgba(45,55,72,0.8)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <VideoPlayer 
                url={exercise.videoUrl} 
                name={exercise.name} 
                onClose={() => setShowVideo(false)} 
                isModal={true} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const PrescriptionDisplay: React.FC<Props> = ({ prescription }) => {
  const [activeCategory, setActiveCategory] = React.useState<string>('all');
  const [completedCount, setCompletedCount] = React.useState(0);

  const categories = [
    { id: 'all', label: 'All Exercises', icon: Activity },
    { id: 'cardiovascular', label: 'Cardio', icon: HeartPulse },
    { id: 'resistance', label: 'Strength', icon: Dumbbell },
    { id: 'flexibility', label: 'Flexibility', icon: Move },
    { id: 'pain_management', label: 'Pain Relief', icon: ShieldCheck },
  ];

  const filteredExercises = activeCategory === 'all' 
    ? prescription.exercises 
    : prescription.exercises.filter(ex => ex.category === activeCategory);

  const totalExercises = prescription.exercises.length;
  const progressPercentage = Math.round((completedCount / totalExercises) * 100);

  return (
    <div className="space-y-12">
      {/* Summary Section */}
      <section className="bg-slate-800 dark:bg-slate-900 rounded-[3rem] p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-200/50 dark:shadow-none group">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <Shield size={16} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest">ACSM Certified Protocol</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black leading-tight mb-8 tracking-tight">
            Your Recovery <br />
            <span className="text-indigo-400">Blueprint</span>
          </h2>
          <p className="text-lg text-slate-300 font-medium leading-relaxed mb-10">
            {prescription.summary}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Risk Category</h4>
              <p className="text-2xl font-black text-indigo-400 mb-2">{prescription.riskStratification.category}</p>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">{prescription.riskStratification.explanation}</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Progress</h4>
                <span className="text-2xl font-black text-emerald-400">{progressPercentage}%</span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  className="h-full bg-emerald-500 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                />
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">
                {completedCount} / {totalExercises} Completed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FITT Principles */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 px-4">
          <div className="w-1.5 h-8 bg-indigo-600 rounded-full" />
          <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">FITT-VP Principles</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(prescription.fittPrinciples).map(([key, value]) => (
            <div key={key} className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-3xl border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none">
              <span className="text-[10px] font-black text-slate-400 uppercase block mb-3 tracking-widest">{key}</span>
              <p className="text-sm font-black text-slate-800 dark:text-slate-200 leading-tight">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Exercises Section */}
      <section className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 px-4">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-rose-500 rounded-full" />
            <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Prescribed Exercises</h3>
          </div>
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-2 rounded-[1.5rem] border border-white/50 dark:border-slate-800/50 overflow-x-auto no-scrollbar shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <cat.icon size={16} />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8">
          <AnimatePresence mode="popLayout">
            {filteredExercises.length > 0 ? (
              filteredExercises.map((exercise, index) => (
                <motion.div
                  key={`${exercise.name}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  layout
                >
                  <ExerciseCard 
                    exercise={exercise} 
                    progression={prescription.fittPrinciples.progression}
                  />
                </motion.div>
              ))
            ) : (
              <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] p-20 text-center">
                <Activity className="mx-auto text-slate-300 mb-6" size={64} />
                <p className="text-xl font-bold text-slate-500 dark:text-slate-400">No exercises found in this category.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Pain Management Section */}
      {prescription.painManagement && (
        <section className="bg-slate-800 dark:bg-slate-900 rounded-[3rem] p-8 sm:p-16 text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
          
          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            <div className="flex-1 space-y-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20">
                <Shield size={16} className="text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-widest">Kisner & Colby Protocol</span>
              </div>
              <h3 className="text-4xl font-black tracking-tight">Pain Management: <span className="text-indigo-400">{prescription.painManagement.phase}</span></h3>
              
              <div className="grid gap-6">
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Clinical Advice</h4>
                  <div className="grid gap-4">
                    {prescription.painManagement.advice.map((item, i) => (
                      <div key={i} className="flex gap-4 items-start bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/5">
                        <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-300 font-medium leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-96 space-y-8">
              <div className="bg-rose-500/10 backdrop-blur-xl p-10 rounded-[3rem] border border-rose-500/20">
                <div className="flex items-center gap-3 text-rose-400 mb-8">
                  <AlertTriangle size={24} />
                  <h4 className="font-black uppercase tracking-widest text-xs">Precautions</h4>
                </div>
                <ul className="space-y-6">
                  {prescription.painManagement.precautions.map((item, i) => (
                    <li key={i} className="text-sm text-rose-100/80 font-medium leading-relaxed flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Safety & Nutrition Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-10 sm:p-12 rounded-[3rem] border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-8 bg-amber-500 rounded-full" />
            <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Safety First</h3>
          </div>
          <ul className="space-y-6">
            {prescription.safetyPrecautions.map((item, i) => (
              <li key={i} className="flex gap-5 items-start group">
                <div className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:bg-amber-100 group-hover:text-amber-600 transition-all shadow-sm">
                  {i + 1}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-10 sm:p-12 rounded-[3rem] border border-white/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/30 dark:shadow-none">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-8 bg-emerald-500 rounded-full" />
            <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Nutritional Tips</h3>
          </div>
          <ul className="space-y-6">
            {prescription.nutritionalGuidance.map((item, i) => (
              <li key={i} className="flex gap-5 items-start group">
                <div className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-all shadow-sm">
                  {i + 1}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
