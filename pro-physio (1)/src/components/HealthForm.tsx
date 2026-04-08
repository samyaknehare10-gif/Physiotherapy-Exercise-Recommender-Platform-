import React, { useState } from 'react';
import { HealthData } from '../types';
import { Activity, User, Ruler, Weight, Heart, Wind, Thermometer, Cigarette, Users, Zap, Droplets, Activity as DiabetesIcon, ChevronRight, ChevronLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  onSubmit: (data: HealthData) => void;
  isLoading: boolean;
}

type TabType = 'profile' | 'vitals' | 'pain' | 'risks';

export const HealthForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<HealthData>({
    age: 30,
    gender: 'male',
    height: 170,
    weight: 70,
    bloodPressure: '120/80',
    spo2: 98,
    heartRate: 72,
    familyHistory: false,
    isSmoker: false,
    activityLevel: 'moderate',
    hasDyslipidemia: false,
    hasDiabetes: false,
    pain: {
      location: '',
      intensity: 0,
      quality: '',
      duration: '',
      aggravatingFactors: '',
      relievingFactors: '',
      impactOnFunction: '',
      selectedRegions: [],
    }
  });

  const validateField = (name: string, value: any): string => {
    // Skip validation for checkboxes unless they have specific rules
    if (typeof value === 'boolean') return '';
    if (name === 'gender' || name === 'activityLevel') return '';

    // Check for empty values
    if (value === '' || value === null || value === undefined || (typeof value === 'number' && isNaN(value))) {
      if (name === 'intensity') return '';
      return `${name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, ' $1')} is required`;
    }

    switch (name) {
      case 'age':
        if (value < 1) return 'Age must be at least 1';
        if (value > 120) return 'Age cannot exceed 120';
        break;
      case 'height':
        if (value < 50) return 'Height must be at least 50 cm';
        if (value > 250) return 'Height cannot exceed 250 cm';
        break;
      case 'weight':
        if (value < 10) return 'Weight must be at least 10 kg';
        if (value > 300) return 'Weight cannot exceed 300 kg';
        break;
      case 'bloodPressure':
        const bpRegex = /^(\d{2,3})\/(\d{2,3})$/;
        const match = value.match(bpRegex);
        if (!match) {
          if (!value.includes('/')) return 'Include a slash (e.g., 120/80)';
          return 'Invalid format. Use Systolic/Diastolic (e.g., 120/80)';
        }
        const sys = parseInt(match[1]);
        const dia = parseInt(match[2]);
        if (sys < 70 || sys > 250) return 'Systolic should be between 70 and 250';
        if (dia < 40 || dia > 150) return 'Diastolic should be between 40 and 150';
        if (dia >= sys) return 'Diastolic must be lower than Systolic';
        break;
      case 'spo2':
        if (value < 70) return 'SpO2 must be at least 70%';
        if (value > 100) return 'SpO2 cannot exceed 100%';
        break;
      case 'heartRate':
        if (value < 30) return 'Heart rate must be at least 30 bpm';
        if (value > 220) return 'Heart rate cannot exceed 220 bpm';
        break;
      case 'location':
        if (value.length < 3) return 'Please provide a more specific location (min 3 chars)';
        break;
      case 'quality':
        if (value.length < 3) return 'Please describe the quality of pain (min 3 chars)';
        break;
      case 'duration':
        if (value.length < 2) return 'Please specify the duration (min 2 chars)';
        break;
      case 'aggravatingFactors':
        if (value.length < 5) return 'Please provide more detail (min 5 chars)';
        break;
      case 'relievingFactors':
        if (value.length < 5) return 'Please provide more detail (min 5 chars)';
        break;
      case 'impactOnFunction':
        if (value.length < 5) return 'Please describe the impact (min 5 chars)';
        break;
      case 'selectedRegions':
        if (Array.isArray(value) && value.length === 0) return 'Please select at least one body region';
        break;
    }
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    let newValue: any;
    if (type === 'checkbox') {
      newValue = (e.target as HTMLInputElement).checked;
    } else {
      // Handle empty number inputs correctly
      if (type === 'number' && value === '') {
        newValue = '';
      } else {
        newValue = name === 'gender' || name === 'bloodPressure' || name === 'activityLevel' ? value : Number(value);
      }
    }

    setFormData(prev => ({ ...prev, [name]: newValue }));
    
    // Real-time validation
    const error = validateField(name, newValue);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handlePainChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newValue = name === 'intensity' ? Number(value) : value;
    
    setFormData(prev => ({
      ...prev,
      pain: {
        ...prev.pain!,
        [name]: newValue
      }
    }));

    // Real-time validation for pain fields
    const error = validateField(name, newValue);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const toggleRegion = (region: string) => {
    setFormData(prev => {
      const currentRegions = prev.pain?.selectedRegions || [];
      const newRegions = currentRegions.includes(region)
        ? currentRegions.filter(r => r !== region)
        : [...currentRegions, region];
      
      // Real-time validation for regions
      const error = validateField('selectedRegions', newRegions);
      setErrors(prevErrors => ({
        ...prevErrors,
        selectedRegions: error
      }));

      return {
        ...prev,
        pain: {
          ...prev.pain!,
          selectedRegions: newRegions
        }
      };
    });
  };

  const bodyRegions = [
    'Head/Face', 'Neck (Cervical)', 'Upper Back (Thoracic)', 'Lower Back (Lumbar)',
    'Shoulder', 'Elbow', 'Wrist/Hand', 'Hip/Pelvis', 'Knee', 'Ankle/Foot'
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    // Validate top-level fields
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== 'pain') {
        const error = validateField(key, value);
        if (error) newErrors[key] = error;
      }
    });

    // Validate pain fields
    if (formData.pain) {
      Object.entries(formData.pain).forEach(([key, value]) => {
        const error = validateField(key, value);
        if (error) newErrors[key] = error;
      });
    }

    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) {
      // Switch to the tab with the first error
      if (newErrors.age || newErrors.height || newErrors.weight) {
        setActiveTab('profile');
      } else if (newErrors.bloodPressure || newErrors.spo2 || newErrors.heartRate) {
        setActiveTab('vitals');
      } else if (newErrors.location || newErrors.quality || newErrors.duration || newErrors.aggravatingFactors || newErrors.relievingFactors || newErrors.impactOnFunction) {
        setActiveTab('pain');
      }
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const calculateBMI = () => {
    if (formData.height > 0 && formData.weight > 0) {
      const heightInMeters = formData.height / 100;
      return (formData.weight / (heightInMeters * heightInMeters)).toFixed(1);
    }
    return null;
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-500', bg: 'bg-blue-500' };
    if (bmi < 25) return { label: 'Normal weight', color: 'text-emerald-500', bg: 'bg-emerald-500' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-amber-500', bg: 'bg-amber-500' };
    return { label: 'Obese', color: 'text-rose-500', bg: 'bg-rose-500' };
  };

  const bmiValue = calculateBMI();
  const bmiCategory = bmiValue ? getBMICategory(parseFloat(bmiValue)) : null;

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-12 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-4 rounded-3xl border border-white/50 dark:border-slate-800/50 shadow-sm">
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black transition-all ${
            step === s 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
              : step > s 
                ? 'bg-emerald-500 text-white' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
          }`}>
            {step > s ? <CheckCircle2 size={20} /> : s}
          </div>
          <span className={`text-xs font-black uppercase tracking-widest hidden sm:block ${
            step === s ? 'text-indigo-600' : 'text-slate-400'
          }`}>
            {s === 1 ? 'Profile' : s === 2 ? 'Vitals' : s === 3 ? 'Pain' : 'Risks'}
          </span>
          {s < 4 && <div className="w-8 h-0.5 bg-slate-100 dark:bg-slate-800 rounded-full mx-2 hidden md:block" />}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-8">
        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 dark:text-white">Core Profile</h3>
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
              <User size={24} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Age *</label>
              <input 
                type="number" 
                name="age" 
                value={formData.age} 
                onChange={handleChange} 
                className="w-full px-5 py-4 rounded-2xl bg-indigo-600/5 dark:bg-indigo-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Gender</label>
              <select 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange} 
                className="w-full px-5 py-4 rounded-2xl bg-indigo-600/5 dark:bg-indigo-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 dark:text-white">Body Metrics</h3>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
              <Ruler size={24} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Height (cm)</label>
              <input 
                type="number" 
                name="height" 
                value={formData.height} 
                onChange={handleChange} 
                className="w-full px-5 py-4 rounded-2xl bg-emerald-600/5 dark:bg-emerald-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Weight (kg)</label>
              <input 
                type="number" 
                name="weight" 
                value={formData.weight} 
                onChange={handleChange} 
                className="w-full px-5 py-4 rounded-2xl bg-emerald-600/5 dark:bg-emerald-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm flex flex-col">
        <h3 className="text-xl font-black text-slate-800 dark:text-white mb-8">Wellness Status</h3>
        <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl h-64 sm:h-full">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=400&h=600" 
              alt="Wellness" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-slate-100 dark:text-slate-800" />
                <motion.circle
                  cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="16" fill="transparent"
                  strokeDasharray={502}
                  initial={{ strokeDashoffset: 502 }}
                  animate={{ strokeDashoffset: 502 - (502 * (Math.min(Number(bmiValue) || 0, 40) / 40)) }}
                  className={bmiCategory?.color || 'text-indigo-500'}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">BMI</span>
                <span className="text-4xl font-black text-slate-800 dark:text-white">{bmiValue || '--'}</span>
                <span className={`text-[10px] font-black uppercase tracking-widest mt-1 ${bmiCategory?.color || 'text-slate-400'}`}>
                  {bmiCategory?.label || 'Unknown'}
                </span>
              </div>
            </div>
            <p className="text-xs font-medium text-slate-400 text-center max-w-[160px] leading-relaxed">
              Your body metrics help us tailor the perfect recovery plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-8">
        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 dark:text-white">Vital Signs</h3>
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-600">
              <Heart size={24} />
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Blood Pressure (Sys/Dia)</label>
              <input 
                type="text" 
                name="bloodPressure" 
                value={formData.bloodPressure} 
                onChange={handleChange} 
                placeholder="120/80"
                className="w-full px-5 py-4 rounded-2xl bg-rose-600/5 dark:bg-rose-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-rose-500 outline-none transition-all" 
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Heart Rate (BPM)</label>
                <input 
                  type="number" 
                  name="heartRate" 
                  value={formData.heartRate} 
                  onChange={handleChange} 
                  className="w-full px-5 py-4 rounded-2xl bg-rose-600/5 dark:bg-rose-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-rose-500 outline-none transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">SpO2 (%)</label>
                <input 
                  type="number" 
                  name="spo2" 
                  value={formData.spo2} 
                  onChange={handleChange} 
                  className="w-full px-5 py-4 rounded-2xl bg-rose-600/5 dark:bg-rose-900/20 border-none text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-rose-500 outline-none transition-all" 
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 dark:text-white">Activity Level</h3>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600">
              <Activity size={24} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['sedentary', 'light', 'moderate', 'active'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, activityLevel: level as any }))}
                className={`p-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border ${
                  formData.activityLevel === level 
                    ? 'bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-200' 
                    : 'bg-white/50 dark:bg-slate-800/50 text-slate-400 border-white dark:border-slate-700 hover:border-amber-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-800 dark:bg-slate-900 p-8 rounded-[2rem] text-white flex flex-col justify-center relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-rose-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
        <div className="relative z-10 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-rose-400 mb-4">
            <Heart size={32} />
          </div>
          <h3 className="text-3xl font-black leading-tight">Vitals are the mirror of your internal health.</h3>
          <p className="text-slate-400 font-medium leading-relaxed">
            Accurate vital signs allow our AI to calibrate the intensity of your exercises safely, ensuring you never overexert yourself.
          </p>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-8">
        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 dark:text-white">Pain Assessment</h3>
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-600">
              <AlertCircle size={24} />
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Pain Intensity (0-10)</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="0" max="10" 
                  name="intensity"
                  value={formData.pain?.intensity} 
                  onChange={handlePainChange}
                  className="flex-grow h-3 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-600"
                />
                <span className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-200">
                  {formData.pain?.intensity}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Pain Quality</label>
              <input 
                type="text" 
                name="quality" 
                value={formData.pain?.quality} 
                onChange={handlePainChange}
                placeholder="Dull, sharp, throbbing..."
                className="w-full px-5 py-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Pain Location</label>
              <input 
                type="text" 
                name="location" 
                value={formData.pain?.location} 
                onChange={handlePainChange}
                placeholder="Where does it hurt?"
                className="w-full px-5 py-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              />
            </div>
          </div>
        </div>

        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Select Affected Regions</h3>
          <div className="flex flex-wrap gap-3">
            {bodyRegions.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => toggleRegion(region)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                  formData.pain?.selectedRegions.includes(region)
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white/50 dark:bg-slate-800/50 text-slate-400 border-white dark:border-slate-700'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm">
        <h3 className="text-xl font-black text-slate-800 dark:text-white mb-8">Functional Impact</h3>
        <textarea 
          name="impactOnFunction" 
          value={formData.pain?.impactOnFunction} 
          onChange={handlePainChange}
          placeholder="How does this pain affect your daily activities?"
          rows={8}
          className="w-full px-6 py-5 rounded-[2rem] bg-indigo-600/5 dark:bg-indigo-900/20 border-none text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-8">
        <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-white dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 dark:text-white">Risk Factors</h3>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600">
              <Zap size={24} />
            </div>
          </div>
          <div className="space-y-4">
            {[
              { id: 'isSmoker', label: 'Current Smoker', icon: <Cigarette size={20} /> },
              { id: 'hasDiabetes', label: 'Diabetes Mellitus', icon: <DiabetesIcon size={20} /> },
              { id: 'hasDyslipidemia', label: 'Dyslipidemia', icon: <Droplets size={20} /> },
              { id: 'familyHistory', label: 'Family History of CVD', icon: <Users size={20} /> },
            ].map((risk) => (
              <label key={risk.id} className="flex items-center justify-between p-5 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-white dark:border-slate-700 cursor-pointer hover:border-indigo-200 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                    {risk.icon}
                  </div>
                  <span className="font-black text-slate-700 dark:text-slate-200">{risk.label}</span>
                </div>
                <input 
                  type="checkbox" 
                  name={risk.id}
                  checked={(formData as any)[risk.id]}
                  onChange={handleChange}
                  className="w-6 h-6 rounded-lg text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 rounded-[2rem] p-12 text-white flex flex-col justify-center relative overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="relative z-10 space-y-8">
          <h3 className="text-4xl font-black leading-tight">Ready to generate your plan?</h3>
          <p className="text-indigo-100 font-medium text-lg leading-relaxed">
            Our AI will now analyze your profile, vitals, pain patterns, and risk factors to create a scientifically-backed physiotherapy prescription tailored just for you.
          </p>
          <div className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10">
            <CheckCircle2 className="text-emerald-400" size={32} />
            <p className="text-sm font-bold">All data is encrypted and processed securely.</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      {renderStepIndicator()}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: "circOut" }}
        >
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </motion.div>
      </AnimatePresence>

      <div className="mt-12 flex flex-col sm:flex-row gap-4">
        {step > 1 && (
          <button
            type="button"
            onClick={prevStep}
            className="flex-1 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl text-slate-800 dark:text-white py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-3 border border-white dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-lg shadow-slate-200/30 dark:shadow-none"
          >
            <ChevronLeft size={24} />
            Back
          </button>
        )}
        
        {step < totalSteps ? (
          <button
            type="button"
            onClick={nextStep}
            className="flex-[2] bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:bg-slate-700 dark:hover:bg-white transition-all shadow-xl shadow-slate-200/50 dark:shadow-none"
          >
            Next Step
            <ChevronRight size={24} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex-[2] bg-indigo-600 text-white py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                Generating Plan...
              </>
            ) : (
              <>
                Generate Prescription
                <Zap size={24} />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
