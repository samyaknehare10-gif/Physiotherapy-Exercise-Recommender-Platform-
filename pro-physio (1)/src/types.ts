export interface PainAssessment {
  location: string;
  intensity: number; // 0-10
  quality: string; // sharp, dull, aching, etc.
  duration: string;
  aggravatingFactors: string;
  relievingFactors: string;
  impactOnFunction: string;
  selectedRegions: string[];
}

export interface HealthData {
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  weight: number; // kg
  bloodPressure: string; // e.g., "120/80"
  spo2: number; // percentage
  heartRate: number; // bpm
  familyHistory: boolean;
  isSmoker: boolean;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  hasDyslipidemia: boolean;
  hasDiabetes: boolean;
  pain?: PainAssessment;
}

export interface ExercisePrescription {
  summary: string;
  recommendations: string;
  precautions: string;
  timestamp: string;
}

export interface ProgressLog {
  id: string;
  timestamp: string;
  feedback: string;
  painLevel: number;
  completedExercises: boolean;
}

export interface Exercise {
  name: string;
  description: string;
  sets?: number;
  reps?: number;
  duration?: string;
  frequency: string;
  intensity: string;
  instructions: string[];
  tips: string[];
  imageUrl?: string;
  videoUrl?: string | undefined;
  category: 'cardiovascular' | 'resistance' | 'flexibility' | 'pain_management';
}

export interface StructuredPrescription {
  riskStratification: {
    category: string;
    explanation: string;
  };
  fittPrinciples: {
    frequency: string;
    intensity: string;
    time: string;
    type: string;
    volume: string;
    progression: string;
  };
  exercises: Exercise[];
  painManagement?: {
    phase: string;
    advice: string[];
    precautions: string[];
  };
  safetyPrecautions: string[];
  nutritionalGuidance: string[];
  summary: string;
}

export interface ReminderSettings {
  enabled: boolean;
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
  time: string; // HH:mm
  lastNotified?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  healthData: HealthData;
  prescription: string; // Keep markdown for backward compatibility or as a fallback
  structuredPrescription?: StructuredPrescription;
  bmi: string;
  progressLogs?: ProgressLog[];
}
