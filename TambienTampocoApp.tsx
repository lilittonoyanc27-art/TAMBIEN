import React, { useState } from 'react';
import { 
  Gem, 
  CheckCircle2, 
  RefreshCcw, 
  ArrowRight,
  Star,
  User,
  Map as MapIcon,
  Compass,
  Anchor,
  Waves,
  Sparkles,
  Info,
  Lock,
  ChevronLeft,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data ---

const LEVELS = [
  { id: 1, statement: "Me gusta el café.", response: "A mí ___.", options: ["también", "tampoco"], correct: "también", translation: "Ինձ դուր է գալիս սուրճը: - Ինձ նույնպես:" },
  { id: 2, statement: "No tengo sueño.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես քուն չունեմ (քնկոտ չեմ): - Ես նույնպես:" },
  { id: 3, statement: "Quiero bailar.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես ուզում եմ պարել: - Ես նույնպես:" },
  { id: 4, statement: "No hablo ruso.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես չեմ խոսում ռուսերեն: - Ես նույնպես:" },
  { id: 5, statement: "Soy de Armenia.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես Հայաստանից եմ: - Ես նույնպես:" },
  { id: 6, statement: "No me gusta el brócoli.", response: "A mí ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ինձ դուր չի գալիս բրոկոլին: - Ինձ նույնպես:" },
  { id: 7, statement: "Tengo un gato.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես կատու ունեմ: - Ես նույնպես:" },
  { id: 8, statement: "No puedo nadar.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես չեմ կարողանում լողալ: - Ես նույնպես:" },
  { id: 9, statement: "Vivo en una casa.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես ապրում եմ տանը: - Ես նույնպես:" },
  { id: 10, statement: "No estudio hoy.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես այսօր չեմ սովորում: - Ես նույնպես:" },
  { id: 11, statement: "Escucho música.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես երաժշտություն եմ լսում: - Ես նույնպես:" },
  { id: 12, statement: "No veo la tele.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես հեռուստացույց չեմ դիտում: - Ես նույնպես:" },
  { id: 13, statement: "Como pizza.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես պիցցա եմ ուտում: - Ես նույնպես:" },
  { id: 14, statement: "No bebo refrescos.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես զովացուցիչ ըմպելիքներ չեմ խմում: - Ես նույնպես:" },
  { id: 15, statement: "Juego al fútbol.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես ֆուտբոլ եմ խաղում: - Ես նույնպես:" },
  { id: 16, statement: "No tengo frío.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես մրսած չեմ (ցուրտ չէ): - Ես նույնպես:" },
  { id: 17, statement: "Salgo con amigos.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես ընկերներիս հետ դուրս եմ գալիս: - Ես նույնպես:" },
  { id: 18, statement: "No lloro nunca.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես երբեք չեմ լացում: - Ես նույնպես:" },
  { id: 19, statement: "Compro pan.", response: "Yo ___.", options: ["también", "tampoco"], correct: "también", translation: "Ես հաց եմ գնում: - Ես նույնպես:" },
  { id: 20, statement: "No sé cocinar.", response: "Yo ___.", options: ["también", "tampoco"], correct: "tampoco", translation: "Ես չգիտեմ ինչպես եփել: - Ես նույնպես:" }
];

// --- Components ---

export default function TambienTampocoApp() {
  const [view, setView] = useState<'theory' | 'map' | 'exercise' | 'result'>('theory');
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showTreasure, setShowTreasure] = useState(false);
  const [showRunner, setShowRunner] = useState(false);

  const handleLevelSelect = (index: number) => {
    if (index <= completedLevels.length) {
      setCurrentLevelIndex(index);
      setView('exercise');
      setFeedback(null);
      setSelectedOption(null);
      setShowTreasure(false);
    }
  };

  const handleAnswer = (option: string) => {
    if (feedback === 'correct') return;
    setSelectedOption(option);
    
    if (option === LEVELS[currentLevelIndex].correct) {
      setFeedback('correct');
      setShowTreasure(true);
      if (!completedLevels.includes(currentLevelIndex)) {
        setCompletedLevels(prev => [...prev, currentLevelIndex]);
      }
    } else {
      setFeedback('wrong');
      setShowRunner(true);
      setTimeout(() => {
        setFeedback(null);
        setShowRunner(false);
      }, 2000);
    }
  };

  const nextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(prev => prev + 1);
      setView('exercise');
      setFeedback(null);
      setSelectedOption(null);
      setShowTreasure(false);
    } else {
      setView('result');
    }
  };

  const reset = () => {
    setView('theory');
    setCurrentLevelIndex(0);
    setCompletedLevels([]);
    setFeedback(null);
    setSelectedOption(null);
    setShowTreasure(false);
  };

  return (
    <div className="min-h-screen bg-orange-50 text-slate-900 font-sans selection:bg-orange-200 overflow-x-hidden">
      <div className="max-w-4xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-[32px] shadow-xl border-4 border-orange-200">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200 rotate-3">
              <Compass className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic text-orange-950">Treasure Map</h1>
              <p className="text-[10px] font-extrabold text-orange-600 uppercase tracking-[0.2em]">También vs Tampoco</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-2 bg-yellow-100 rounded-full border-2 border-yellow-300 shadow-sm">
            <Gem className="w-4 h-4 text-yellow-600 fill-yellow-500" />
            <span className="text-sm font-black text-yellow-800">{completedLevels.length} / {LEVELS.length}</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-2xl border-b-8 border-orange-200 space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <MapIcon className="w-64 h-64 rotate-12" />
                </div>
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="p-4 bg-orange-100 rounded-2xl text-orange-600 shadow-sm">
                    <Info className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-black tracking-tighter text-orange-950 uppercase italic">Ինչպե՞ս համաձայնվել:</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 relative z-10">
                  <div className="bg-blue-50 p-8 rounded-[32px] border border-blue-100 space-y-4">
                    <h3 className="text-blue-700 font-black uppercase tracking-widest text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> TAMBIÉN (Նույնպես)
                    </h3>
                    <p className="text-slate-700 font-medium">
                      Օգտագործվում է <b>հաստատական</b> նախադասությունների հետ:
                    </p>
                    <div className="bg-white p-4 rounded-2xl border border-blue-50 text-sm italic">
                      "Me gusta el sol." <br/>
                      "A mí <b>también</b>."
                    </div>
                  </div>

                  <div className="bg-amber-50 p-8 rounded-[32px] border border-amber-100 space-y-4">
                    <h3 className="text-amber-700 font-black uppercase tracking-widest text-sm flex items-center gap-2">
                      <Anchor className="w-4 h-4" /> TAMPOCO (Նույնպես չէ)
                    </h3>
                    <p className="text-slate-700 font-medium">
                      Օգտագործվում է <b>ժխտական</b> նախադասությունների հետ:
                    </p>
                    <div className="bg-white p-4 rounded-2xl border border-amber-50 text-sm italic">
                      "No hablo chino." <br/>
                      "Yo <b>tampoco</b>."
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setView('map')}
                className="w-full group relative bg-orange-500 text-white p-8 rounded-[32px] font-black text-3xl shadow-2xl shadow-orange-200 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-4 border-b-8 border-orange-700"
              >
                ԲԱՑԵԼ ՔԱՐՏԵԶԸ
                <MapIcon className="group-hover:rotate-12 transition-transform w-8 h-8" />
              </button>
            </motion.div>
          )}

          {view === 'map' && (
            <motion.div 
              key="map"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex-1 flex flex-col"
            >
              <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-2xl border-b-8 border-orange-200 flex-1 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                   <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:40px_40px]" />
                </div>

                <h2 className="text-3xl font-black text-orange-950 uppercase italic mb-12 text-center relative z-10">Գանձերի Քարտեզ</h2>

                <div className="grid grid-cols-4 md:grid-cols-5 gap-4 md:gap-8 relative z-10">
                  {LEVELS.map((level, index) => {
                    const isCompleted = completedLevels.includes(index);
                    const isCurrent = index === completedLevels.length;
                    const isLocked = index > completedLevels.length;

                    return (
                      <button
                        key={level.id}
                        disabled={isLocked}
                        onClick={() => handleLevelSelect(index)}
                        className={`aspect-square rounded-2xl md:rounded-3xl flex flex-col items-center justify-center gap-1 transition-all relative ${
                          isCompleted 
                            ? 'bg-green-100 border-4 border-green-400 text-green-700 shadow-lg' 
                            : isCurrent 
                              ? 'bg-orange-500 border-4 border-orange-300 text-white shadow-xl scale-110 z-10 animate-pulse' 
                              : 'bg-slate-100 border-4 border-slate-200 text-slate-400'
                        } ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}`}
                      >
                        {isLocked ? (
                          <Lock className="w-6 h-6" />
                        ) : isCompleted ? (
                          <Gem className="w-8 h-8 fill-green-500" />
                        ) : (
                          <span className="text-2xl font-black">{level.id}</span>
                        )}
                        <span className="text-[10px] font-black uppercase tracking-tighter">Level {level.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'exercise' && (
            <motion.div 
              key="exercise"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[48px] p-8 md:p-16 shadow-2xl border-b-8 border-orange-200 text-center space-y-12 relative overflow-hidden">
                <button 
                  onClick={() => setView('map')}
                  className="absolute top-8 left-8 p-3 bg-orange-50 rounded-2xl text-orange-600 hover:bg-orange-100 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Running Character */}
                <AnimatePresence>
                  {showRunner && (
                    <motion.div
                      initial={{ x: -100, opacity: 0 }}
                      animate={{ x: '120vw', opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2, ease: "linear" }}
                      className="fixed top-1/2 left-0 z-[100] pointer-events-none"
                    >
                      <div className="flex flex-col items-center">
                        <div className="text-8xl animate-bounce">🏃‍♂️</div>
                        <div className="bg-white px-6 py-3 rounded-full shadow-2xl border-4 border-orange-500 font-black text-2xl text-orange-600 whitespace-nowrap rotate-6">
                          ¡CORRE! ¡CORRE!
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-6 relative z-10">
                  <div className="inline-flex items-center gap-3 px-6 py-2 bg-orange-50 rounded-full border border-orange-100">
                    <Waves className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-black uppercase tracking-widest text-orange-700">Level {LEVELS[currentLevelIndex].id}</span>
                  </div>
                  
                  <div className="bg-slate-50 p-8 rounded-[40px] border-4 border-dashed border-orange-100 space-y-4 shadow-inner">
                    <p className="text-2xl font-bold text-slate-400 uppercase tracking-widest">Ընկերդ ասում է՝</p>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-800">
                      "{LEVELS[currentLevelIndex].statement}"
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xl font-bold text-orange-600 uppercase tracking-widest">Քո պատասխանը՝</p>
                    <h3 className="text-4xl md:text-5xl font-black text-orange-950">
                      {LEVELS[currentLevelIndex].response.split('___').map((part, i, arr) => (
                        <React.Fragment key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <span className="inline-block min-w-[180px] border-b-8 border-yellow-400 mx-2 text-orange-600 italic px-2">
                              {selectedOption || '?'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </h3>
                    <p className="text-xl font-bold text-slate-400 italic">({LEVELS[currentLevelIndex].translation})</p>
                  </div>
                </div>

                {!showTreasure ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto relative z-10">
                    {LEVELS[currentLevelIndex].options.map((opt) => (
                      <motion.button
                        key={opt}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAnswer(opt)}
                        className={`p-8 rounded-[32px] font-black text-3xl transition-all border-4 shadow-md ${
                          selectedOption === opt && feedback === 'wrong'
                            ? 'bg-red-500 border-red-400 text-white animate-shake'
                            : 'bg-white border-slate-100 text-orange-900 hover:border-orange-400 hover:bg-orange-50'
                        }`}
                      >
                        {opt.toUpperCase()}
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="space-y-8 relative z-10"
                  >
                    <div className="flex justify-center">
                      <div className="w-48 h-48 bg-yellow-400 rounded-[48px] flex items-center justify-center shadow-2xl animate-bounce border-8 border-yellow-200">
                        <Gem className="w-24 h-24 text-white fill-white" />
                      </div>
                    </div>
                    <h3 className="text-4xl font-black text-green-600 uppercase italic">ԴՈՒ ԳՏԱՐ ԳԱՆՁԸ!</h3>
                    <button 
                      onClick={nextLevel}
                      className="bg-orange-500 text-white px-12 py-5 rounded-full font-black text-2xl shadow-xl hover:scale-105 transition-all flex items-center gap-4 mx-auto"
                    >
                      ՀԱՋՈՐԴ ՄԱԿԱՐԴԱԿ
                      <ArrowRight />
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-56 h-56 bg-yellow-500 rounded-[48px] flex items-center justify-center shadow-2xl rotate-6 relative z-10 border-8 border-yellow-400">
                  <Trophy className="w-28 h-28 text-white fill-white" />
                </div>
                <div className="absolute inset-0 bg-orange-500 blur-3xl opacity-30 animate-pulse" />
              </div>

              <div className="space-y-6">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic text-orange-950">ԱՐՇԱՎՆ ԱՎԱՐՏՎԵՑ!</h2>
                <div className="p-8 bg-white rounded-[32px] border border-orange-100 shadow-xl">
                  <p className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Հավաքված գանձեր</p>
                  <p className="text-7xl font-black text-orange-600">{completedLevels.length} / {LEVELS.length}</p>
                  <p className="mt-4 text-xl font-bold text-slate-600">
                    Դու հավաքեցիր բոլոր գանձերը և տիրապետում ես También/Tampoco կանոններին:
                  </p>
                </div>
              </div>

              <button 
                onClick={reset}
                className="bg-orange-600 text-white px-16 py-6 rounded-full font-black text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-4 border-b-8 border-orange-800"
              >
                <RefreshCcw />
                ՆՈՐ ԱՐՇԱՎ
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-auto py-8 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-orange-50">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
              Spanish Learning • Treasure Map Edition
            </span>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}} />
    </div>
  );
}
