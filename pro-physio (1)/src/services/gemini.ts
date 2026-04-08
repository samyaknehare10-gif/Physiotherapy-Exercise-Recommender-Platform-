import { GoogleGenAI, Type } from "@google/genai";
import { HealthData, StructuredPrescription } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateExercisePrescription(data: HealthData): Promise<StructuredPrescription> {
  const prompt = `
    As a professional fitness and health consultant, provide a tailored exercise prescription strictly following the **ACSM (American College of Sports Medicine) guidelines** based on the following health data:
    
    - Age: ${data.age}
    - Gender: ${data.gender}
    - Height: ${data.height} cm
    - Weight: ${data.weight} kg
    - BMI: ${(data.weight / ((data.height / 100) * (data.height / 100))).toFixed(1)}
    - Blood Pressure: ${data.bloodPressure}
    - SpO2: ${data.spo2}%
    - Heart Rate: ${data.heartRate} bpm
    - Family History of Heart Disease: ${data.familyHistory ? 'Yes' : 'No'}
    - Current Smoker: ${data.isSmoker ? 'Yes' : 'No'}
    - Activity Level: ${data.activityLevel}
    - Dyslipidemia: ${data.hasDyslipidemia ? 'Yes' : 'No'}
    - Diabetes/Prediabetes: ${data.hasDiabetes ? 'Yes' : 'No'}
    
    Pain Assessment:
    ${data.pain ? `
    - Location: ${data.pain.location}
    - Regions: ${data.pain.selectedRegions.join(', ')}
    - Intensity: ${data.pain.intensity}/10
    - Quality: ${data.pain.quality}
    - Duration: ${data.pain.duration}
    - Aggravating Factors: ${data.pain.aggravatingFactors}
    - Relieving Factors: ${data.pain.relievingFactors}
    - Impact on Function: ${data.pain.impactOnFunction}
    ` : 'No pain reported'}

    Please ensure the prescription is written in **plain language that is easy for general people to understand**.
    
    The prescription must include:
    1. **ACSM Risk Stratification**: Explain the risk category simply.
    2. **FITT-VP Principle**: Frequency, Intensity, Time, Type, Volume, and Progression.
    3. **Exercises**: Provide a list of specific exercises for Cardiovascular, Resistance, and Flexibility training.
    4. **Initial Phase Pain Management (Kisner & Colby)**: If pain is reported, include PRICEMEM, muscle setting, and PROM advice.
    5. **Safety & Precautions**: Clear warning signs.
    6. **Nutritional Guidance**: Practical tips.

    For each exercise, provide a descriptive name that can be used to find an image, and if possible, a relevant YouTube or educational video URL for demonstrating proper form.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskStratification: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              explanation: { type: Type.STRING },
            },
            required: ["category", "explanation"],
          },
          fittPrinciples: {
            type: Type.OBJECT,
            properties: {
              frequency: { type: Type.STRING },
              intensity: { type: Type.STRING },
              time: { type: Type.STRING },
              type: { type: Type.STRING },
              volume: { type: Type.STRING },
              progression: { type: Type.STRING },
            },
            required: ["frequency", "intensity", "time", "type", "volume", "progression"],
          },
          exercises: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                sets: { type: Type.NUMBER },
                reps: { type: Type.NUMBER },
                duration: { type: Type.STRING },
                frequency: { type: Type.STRING },
                intensity: { type: Type.STRING },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
                tips: { type: Type.ARRAY, items: { type: Type.STRING } },
                videoUrl: { type: Type.STRING, description: "A YouTube or educational video link for the exercise (optional)" },
                category: { type: Type.STRING, enum: ["cardiovascular", "resistance", "flexibility", "pain_management"] },
              },
              required: ["name", "description", "frequency", "intensity", "instructions", "tips", "category"],
            },
          },
          painManagement: {
            type: Type.OBJECT,
            properties: {
              phase: { type: Type.STRING },
              advice: { type: Type.ARRAY, items: { type: Type.STRING } },
              precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
          },
          safetyPrecautions: { type: Type.ARRAY, items: { type: Type.STRING } },
          nutritionalGuidance: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING },
        },
        required: ["riskStratification", "fittPrinciples", "exercises", "safetyPrecautions", "nutritionalGuidance", "summary"],
      },
    },
  });

  return JSON.parse(response.text);
}
