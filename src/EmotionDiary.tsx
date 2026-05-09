import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smile, Heart, Zap, Ghost, HelpCircle, 
  Meh, Frown, Angry, CloudRain, HeartCrack, Info,
  Droplets, Dumbbell, Moon, BookOpen, Wind, Music, 
  Users, Briefcase, Wallet, Ban, Sun,
  Check, History, BarChart3, Calendar as CalendarIcon, Sparkles,
  Flower, LayoutDashboard, Compass, User, Plus, X, ChevronLeft, ChevronRight,
  Bell, Quote, Trees, Languages
} from 'lucide-react';
import { EmotionEntry, EmotionType, HabitType } from './types/diary';
import EmotionGarden from './components/EmotionGarden';
import { getMicroFeedback, generateInsights } from './lib/diary/coach-logic';
import { Language, TRANSLATIONS } from './lib/i18n';

const EMOTIONS_CONFIG: { type: EmotionType; icon: React.ReactNode; color: string; colorHex: string }[] = [
  { type: 'excited', icon: <Sparkles className="w-6 h-6" />, color: 'bg-pink-100 text-pink-600', colorHex: '#db2777' },
  { type: 'joyful', icon: <Smile className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600', colorHex: '#ca8a04' },
  { type: 'grateful', icon: <Flower className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600', colorHex: '#9333ea' },
  { type: 'energized', icon: <Zap className="w-6 h-6" />, color: 'bg-orange-100 text-orange-600', colorHex: '#ea580c' },
  { type: 'sensitive', icon: <Heart className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600', colorHex: '#2563eb' },
  { type: 'confused', icon: <HelpCircle className="w-6 h-6" />, color: 'bg-indigo-100 text-indigo-600', colorHex: '#4f46e5' },
  { type: 'bored', icon: <Meh className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600', colorHex: '#4b5563' },
  { type: 'stressed', icon: <Frown className="w-6 h-6" />, color: 'bg-red-100 text-red-600', colorHex: '#dc2626' },
  { type: 'irritated', icon: <Angry className="w-6 h-6" />, color: 'bg-red-200 text-red-700', colorHex: '#b91c1c' },
  { type: 'anxious', icon: <CloudRain className="w-6 h-6" />, color: 'bg-blue-200 text-blue-700', colorHex: '#1d4ed8' },
  { type: 'hurt', icon: <HeartCrack className="w-6 h-6" />, color: 'bg-rose-100 text-rose-600', colorHex: '#e11d48' },
  { type: 'guilty', icon: <Ghost className="w-6 h-6" />, color: 'bg-slate-100 text-slate-600', colorHex: '#475569' },
];

const HABITS_CONFIG: { type: HabitType, icon: React.ReactNode }[] = [
  { type: 'water', icon: <Droplets className="w-5 h-5" /> },
  { type: 'exercise', icon: <Dumbbell className="w-5 h-5" /> },
  { type: 'sleep', icon: <Moon className="w-5 h-5" /> },
  { type: 'read', icon: <BookOpen className="w-5 h-5" /> },
  { type: 'meditate', icon: <Wind className="w-5 h-5" /> },
  { type: 'music', icon: <Music className="w-5 h-5" /> },
  { type: 'social', icon: <Users className="w-5 h-5" /> },
  { type: 'work', icon: <Briefcase className="w-5 h-5" /> },
  { type: 'money', icon: <Wallet className="w-5 h-5" /> },
  { type: 'love', icon: <Heart className="w-5 h-5" /> },
  { type: 'rest', icon: <Ban className="w-5 h-5" /> },
  { type: 'energy', icon: <Sun className="w-5 h-5" /> },
];

export default function EmotionDiary() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('diary_lang');
    return (saved as Language) || 'en';
  });

  const t = TRANSLATIONS[lang];

  const dateLabel = useMemo(() => {
    const date = new Date(2024, 5); // June 2024
    const localeMap: Record<string, string> = { en: 'en-US', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', la: 'la' };
    return date.toLocaleDateString(localeMap[lang], { month: 'long', year: 'numeric' });
  }, [lang]);

  const [entries, setEntries] = useState<EmotionEntry[]>(() => {
    const saved = localStorage.getItem('diary_entries');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | null>(null);
  const [selectedHabits, setSelectedHabits] = useState<HabitType[]>([]);
  const [intensity, setIntensity] = useState<'low' | 'normal' | 'high'>('normal');
  const [microCard, setMicroCard] = useState<string | null>(null);
  const [view, setView] = useState<'journal' | 'insights'>('journal');

  useEffect(() => {
    localStorage.setItem('diary_entries', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem('diary_lang', lang);
  }, [lang]);

  const handleSave = () => {
    if (!selectedEmotion) return;
    
    const newEntry: EmotionEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      emotion: selectedEmotion,
      intensity,
      habits: selectedHabits,
    };

    setEntries(prev => [...prev, newEntry]);
    
    const feedback = getMicroFeedback(intensity, t);
    if (feedback) {
      setMicroCard(feedback);
      setTimeout(() => setMicroCard(null), 6000);
    }

    setSelectedEmotion(null);
    setSelectedHabits([]);
    setIntensity('normal');
    setIsModalOpen(false);
  };

  const toggleHabit = (h: HabitType) => {
    setSelectedHabits(prev => 
      prev.includes(h) ? prev.filter(x => x !== h) : [...prev, h]
    );
  };

  const insights = generateInsights(entries, t);

  const topEmotion = useMemo(() => {
    if (entries.length === 0) return null;
    const counts: Record<string, number> = {};
    entries.forEach(e => {
      counts[e.emotion] = (counts[e.emotion] || 0) + 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const config = EMOTIONS_CONFIG.find(e => e.type === sorted[0][0]);
    return { 
      type: sorted[0][0] as EmotionType, 
      count: sorted[0][1],
      label: t.emotions[sorted[0][0] as EmotionType],
      icon: config?.icon,
      color: config?.color
    };
  }, [entries, t]);

  const habitStreak = useMemo(() => {
    if (entries.length === 0) return 0;
    const days = new Set(entries.map(e => new Date(e.timestamp).toDateString()));
    let streak = 0;
    const current = new Date();
    while (days.has(current.toDateString())) {
      streak++;
      current.setDate(current.getDate() - 1);
    }
    return streak;
  }, [entries]);

  return (
    <div className="flex min-h-screen bg-surface font-sans text-neutral selection:bg-primary-light/30">
      {/* Background Orbs */}
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="fixed -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-72 bg-[#7c738d]/10 backdrop-blur-3xl border-r border-white/10 z-50 py-8 flex flex-col">
        <div className="px-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
            <Trees className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-primary tracking-tight">Sanctuary</h1>
            <p className="text-[10px] uppercase font-bold text-neutral/50 tracking-widest">Emotional Haven</p>
          </div>
        </div>

        <nav className="mt-12 px-4 space-y-2">
          <button 
            onClick={() => setView('journal')}
            className={`w-full flex items-center gap-3 px-6 py-3 rounded-full transition-all group ${
              view === 'journal' ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-xl glow-primary' : 'text-neutral hover:bg-white/40'
            }`}
          >
            <CalendarIcon className="w-5 h-5" />
            <span className="font-semibold text-sm">{t.journal}</span>
          </button>
          <button 
            onClick={() => setView('insights')}
            className={`w-full flex items-center gap-3 px-6 py-3 rounded-full transition-all group ${
              view === 'insights' ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-xl glow-primary' : 'text-neutral hover:bg-white/40'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="font-semibold text-sm">{t.insights}</span>
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-3 rounded-full text-neutral hover:bg-white/40 transition-all">
            <Compass className="w-5 h-5" />
            <span className="font-semibold text-sm">{t.community}</span>
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-3 rounded-full text-neutral hover:bg-white/40 transition-all">
            <User className="w-5 h-5" />
            <span className="font-semibold text-sm">{t.profile}</span>
          </button>
        </nav>

        <div className="mt-auto px-4 pb-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 bg-primary/10 text-primary rounded-full font-black flex items-center justify-center gap-2 hover:bg-primary/20 transition-all active:scale-95 border border-primary/20"
          >
            <Plus className="w-5 h-5" />
            {t.newEntry}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 p-10 relative z-10 w-full max-w-[1600px] mx-auto overflow-hidden">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral">{t.journey}</h2>
            <p className="text-neutral/60 font-medium mt-1">{t.reviewing} {dateLabel}</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex bg-white/40 backdrop-blur-md p-1 rounded-full border border-white/20 shadow-sm transition-all hover:bg-white/60">
              {([
                { id: 'en', label: 'EN' },
                { id: 'zh', label: '简' },
                { id: 'ja', label: '日' },
                { id: 'ko', label: '한' },
                { id: 'la', label: 'LA' }
              ] as { id: Language, label: string }[]).map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    lang === l.id ? 'bg-primary text-white shadow-md' : 'text-neutral/40 hover:text-neutral'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 bg-white/40 backdrop-blur-md p-1.5 rounded-full border border-white/20">
              <button className="p-2 rounded-full hover:bg-white/60 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
              <span className="px-4 font-bold text-primary">{dateLabel}</span>
              <button className="p-2 rounded-full hover:bg-white/60 transition-colors"><ChevronRight className="w-5 h-5" /></button>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative p-3 bg-white/40 backdrop-blur-md rounded-full cursor-pointer hover:bg-white/60 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-surface" />
              </div>
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-light shadow-sm">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Calendar View */}
          <div className="col-span-9 space-y-8">
            {view === 'journal' ? (
              <div className="glass-card rounded-[2rem] p-8 shadow-2xl shadow-primary/5">
                <div className="grid grid-cols-7 gap-4 mb-8 text-center text-xs font-black uppercase tracking-widest text-neutral/40">
                  <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                </div>
                <div className="grid grid-cols-7 gap-4 auto-rows-fr">
                  {Array.from({ length: 1 }).map((_, i) => (
                    <div key={`shim-${i}`} className="aspect-square bg-neutral/5 rounded-2xl flex items-center justify-center text-neutral/20 font-bold opacity-30">
                      {31}
                    </div>
                  ))}
                  {[...Array(30)].map((_, i) => {
                    const day = i + 1;
                    const dayEntries = entries.filter(e => new Date(e.timestamp).getDate() === day);
                    const lastEntry = dayEntries[dayEntries.length - 1];
                    const emotionConfig = lastEntry ? EMOTIONS_CONFIG.find(em => em.type === lastEntry.emotion) : null;
                    
                    return (
                      <div 
                        key={day}
                        className={`aspect-square rounded-2xl p-3 flex flex-col justify-between transition-all cursor-pointer group ${
                          lastEntry ? 'bg-white shadow-xl shadow-primary/10 ring-2 ring-primary/5' : 'bg-white/20 hover:bg-white/40'
                        }`}
                      >
                        <span className={`text-sm font-bold ${lastEntry ? 'text-primary' : 'text-neutral/40'}`}>
                          {day < 10 ? `0${day}` : day}
                        </span>
                        {emotionConfig ? (
                          <div className="flex flex-col items-center gap-1">
                            <div className="text-primary animate-in fade-in zoom-in duration-300">
                              {React.cloneElement(emotionConfig.icon as React.ReactElement, { className: "w-8 h-8" })}
                            </div>
                            <span className="text-[10px] font-black uppercase text-primary/60 tracking-tighter">
                              {t.emotions[lastEntry.emotion]}
                            </span>
                          </div>
                        ) : null}
                        <div className="flex justify-center gap-1">
                          {lastEntry?.habits.length ? <div className="w-1.5 h-1.5 rounded-full bg-secondary" /> : null}
                          {lastEntry ? <div className="w-1.5 h-1.5 rounded-full bg-primary-light" /> : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="glass-card rounded-[2rem] p-8 shadow-2xl shadow-primary/5">
                  <h3 className="text-xl font-black mb-1">{t.gardenTitle}</h3>
                  <p className="text-xs font-bold text-neutral/40 uppercase mb-6 tracking-widest">{t.generativeGarden}</p>
                  <EmotionGarden entries={entries} />
                  <div className="mt-6 p-6 bg-primary/5 rounded-[1.5rem] border border-primary/10">
                    <p className="text-sm font-medium leading-relaxed text-neutral/70">
                      {t.gardenGuide}
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                   <div className="glass-card p-8 rounded-[2rem] border-l-4 border-l-primary shadow-xl">
                      <h3 className="text-xs font-black uppercase text-primary/40 mb-2 tracking-widest">{t.insightHeader}</h3>
                      <p className="text-sm font-bold leading-relaxed text-neutral/80">{insights.preventive}</p>
                   </div>
                   <div className="glass-card p-8 rounded-[2rem] border-l-4 border-l-secondary shadow-xl">
                      <h3 className="text-xs font-black uppercase text-secondary/40 mb-2 tracking-widest">Formula</h3>
                      <p className="text-sm font-bold leading-relaxed text-neutral/80">{insights.formula}</p>
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* Stats Column */}
          <div className="col-span-3 space-y-8">
            <div className="glass-card p-8 rounded-[2rem] relative overflow-hidden group shadow-xl border-white/30">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral/40 mb-6">{t.topEmotion}</h3>
              {topEmotion ? (
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-full ${topEmotion.color} flex items-center justify-center shadow-lg`}>
                    {React.cloneElement(topEmotion.icon as React.ReactElement, { className: "w-8 h-8" })}
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-neutral uppercase tracking-tighter">{topEmotion.label}</h4>
                    <p className="text-xs font-bold text-neutral/40">{t.logged} {topEmotion.count} {t.times}</p>
                  </div>
                </div>
              ) : <p className="text-xs font-bold text-neutral/40 italic">Start logging to see trends</p>}
            </div>

            <div className="glass-card p-8 rounded-[2rem] relative overflow-hidden group shadow-xl border-white/30">
              <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral/40 mb-6">{t.habitStreak}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black text-secondary tracking-tighter">{habitStreak}</span>
                <span className="text-lg font-black text-neutral/40">{t.days}</span>
              </div>
              <p className="text-xs font-bold text-neutral/40 mt-2">{t.onFire}</p>
              <div className="mt-8 flex gap-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full ${i < habitStreak % 7 ? 'bg-secondary' : 'bg-secondary/20'}`} />
                ))}
              </div>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden h-72 group shadow-2xl">
              <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600" alt="Garden" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral/90 via-neutral/20 to-transparent flex flex-col justify-end p-8">
                <p className="text-[10px] font-black uppercase text-white/50 mb-1 tracking-widest">Memory Highlight</p>
                <h4 className="text-lg font-bold text-white leading-tight">Walking through the botanical gardens felt restorative.</h4>
                <div className="mt-4 flex items-center gap-2">
                   <div className="w-5 h-5 rounded-full bg-secondary/80 flex items-center justify-center shadow-lg"><Check className="w-3 h-3 text-white" /></div>
                   <span className="text-[10px] font-black uppercase text-white/60 tracking-wider">Completed</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container rounded-[2rem] p-8 border-l-4 border-l-primary relative shadow-lg">
              <Quote className="absolute top-6 right-8 w-8 h-8 text-primary/10" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral/40 mb-4">{t.focusArea}</h3>
              <p className="text-neutral font-black text-lg mb-4">{t.resilience}</p>
              <p className="text-sm font-medium italic text-neutral/60 leading-relaxed">
                "{t.quote}"
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* New Entry Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-neutral/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden p-10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-10 text-center">
                <h2 className="text-3xl font-black mb-2 tracking-tight">{t.howFeeling}</h2>
                <div className="flex justify-center gap-2 mt-4">
                  {(['low', 'normal', 'high'] as const).map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setIntensity(lvl)}
                      className={`px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase transition-all ${
                        intensity === lvl ? 'bg-primary text-white shadow-lg glow-primary' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      {t[lvl]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-10">
                {EMOTIONS_CONFIG.map(e => (
                  <button
                    key={e.type}
                    onClick={() => setSelectedEmotion(e.type)}
                    className={`flex flex-col items-center gap-3 p-4 rounded-3xl transition-all ${
                      selectedEmotion === e.type 
                        ? 'bg-primary/5 border-2 border-primary scale-105 shadow-xl' 
                        : 'bg-slate-50 border-2 border-transparent hover:bg-white hover:border-slate-100'
                    }`}
                  >
                    <div className={`${e.color} p-3 rounded-full shadow-sm`}>{e.icon}</div>
                    <span className="text-xs font-black text-neutral uppercase tracking-tighter">{t.emotions[e.type]}</span>
                  </button>
                ))}
              </div>

              <div className="mb-10">
                <h3 className="text-xs font-black text-neutral/40 uppercase tracking-[0.2em] mb-6 text-center">{t.addNutrients}</h3>
                <div className="grid grid-cols-6 gap-3">
                  {HABITS_CONFIG.map(h => (
                    <button
                      key={h.type}
                      onClick={() => toggleHabit(h.type)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${
                        selectedHabits.includes(h.type)
                          ? 'bg-secondary/10 border-secondary text-secondary shadow-lg shadow-secondary/5'
                          : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      {h.icon}
                      <span className="text-[10px] font-black uppercase tracking-tighter">{t.habits[h.type]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSave}
                disabled={!selectedEmotion}
                className="w-full py-5 bg-gradient-to-r from-primary to-primary-light disabled:opacity-30 text-white rounded-full font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 glow-primary"
              >
                <Check className="w-6 h-6" />
                {t.captureMoment}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Micro-Feedback Notification */}
      <AnimatePresence>
        {microCard && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 pointer-events-none">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -20 }}
              className="w-full max-w-md bg-neutral text-white p-10 rounded-[3rem] shadow-2xl flex flex-col items-center text-center gap-6 border border-white/10 backdrop-blur-3xl glow-primary pointer-events-auto"
            >
              <div className="bg-primary/20 p-4 rounded-full shadow-inner"><Sparkles className="w-8 h-8 text-primary-light animate-pulse" /></div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-light mb-3">{t.insightHeader}</h5>
                <p className="text-xl font-bold leading-relaxed">{microCard}</p>
              </div>
              <div className="w-12 h-1 bg-primary/20 rounded-full" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
