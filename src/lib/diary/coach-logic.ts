import { EmotionEntry, CoachInsight } from '../../types/diary';

export const getMicroFeedback = (intensity: string, t: any) => {
  if (intensity === 'high' || intensity === 'low') {
    const library = t.feedbacks;
    return library[Math.floor(Math.random() * library.length)];
  }
  return null;
};

export const generateInsights = (entries: EmotionEntry[], t: any): CoachInsight => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();
  
  const yesterdayEntry = entries.find(e => new Date(e.timestamp).toDateString() === yesterdayStr);
  
  // 1. Preventive Suggestion
  let preventive = t.coach.defaultPreventive;
  if (yesterdayEntry) {
    if (['stressed', 'anxious', 'irritated'].includes(yesterdayEntry.emotion)) {
      preventive = t.coach.stressedPreventive;
    } else if (['joyful', 'excited', 'energized'].includes(yesterdayEntry.emotion)) {
      preventive = t.coach.joyfulPreventive;
    } else {
      preventive = t.coach.stablePreventive;
    }
  }

  // 2. Happiness Formula
  const goodVibes = entries.filter(e => ['joyful', 'excited', 'grateful'].includes(e.emotion));
  const habitCounts: Record<string, number> = {};
  
  goodVibes.forEach(e => {
    e.habits.forEach(h => {
      habitCounts[h] = (habitCounts[h] || 0) + 1;
    });
  });

  const topHabit = Object.entries(habitCounts).sort((a, b) => b[1] - a[1])[0];
  const formula = topHabit 
    ? t.coach.formulaFound
        .replace('{habit}', t.habits[topHabit[0]])
        .replace('{percent}', Math.min(95, topHabit[1] * 20).toString())
    : t.coach.formulaScanning;

  return { preventive, formula };
};
