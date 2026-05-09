export type EmotionType = 
  | 'excited' | 'joyful' | 'grateful' | 'energized' 
  | 'sensitive' | 'confused' | 'bored' | 'stressed' 
  | 'irritated' | 'anxious' | 'hurt' | 'guilty';

export type HabitType = 
  | 'water' | 'exercise' | 'sleep' | 'read' 
  | 'meditate' | 'music' | 'social' | 'work' 
  | 'money' | 'love' | 'rest' | 'energy';

export interface EmotionEntry {
  id: string;
  timestamp: string;
  emotion: EmotionType;
  intensity: 'low' | 'normal' | 'high';
  habits: HabitType[];
}

export interface CoachInsight {
  preventive: string;
  formula: string;
}
