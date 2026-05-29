import React, { useRef, useState } from 'react';
import { BookOpen, Award, CheckCircle2, ChevronRight, RefreshCw, ArrowRight } from 'lucide-react';
import { ACADEMY_LESSONS } from '../data/academyData';
import confetti from 'canvas-confetti';

// Import local images from src/assets
import bmcOverviewImg from '../assets/BMC-02.png';
import threeComponentsImg from '../assets/three-components-of-business-model.png';
import businessModelTriangleImg from '../assets/business_model_triangle.png';

interface LearningHubProps {
  completedLessons: string[]; // List of lesson IDs that have been mastered (perfect score)
  onMasterLesson: (lessonId: string) => void;
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={`${part}-${index}`} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>;
  });
}

export const LearningHub: React.FC<LearningHubProps> = ({
  completedLessons,
  onMasterLesson
}) => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string>('intro');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({}); // questionIndex -> selectedOptionIndex
  const [showQuizFeedback, setShowQuizFeedback] = useState<boolean>(false);

  const activeLesson = ACADEMY_LESSONS.find(l => l.id === activeLessonId);

  const scrollContentToTop = () => {
    requestAnimationFrame(() => {
      contentRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const switchLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    handleResetQuiz();
    scrollContentToTop();
  };

  const handleSelectOption = (qIdx: number, oIdx: number) => {
    if (showQuizFeedback) return; // Locked once graded
    setQuizAnswers(prev => ({
      ...prev,
      [qIdx]: oIdx
    }));
  };

  const handleGradeQuiz = () => {
    if (!activeLesson) return;
    setShowQuizFeedback(true);
    
    // Check if all are correct
    let allCorrect = true;
    activeLesson.quizzes.forEach((q, idx) => {
      if (quizAnswers[idx] !== q.correctIndex) {
        allCorrect = false;
      }
    });

    if (allCorrect) {
      // Confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2dd4bf', '#6366f1', '#ec4899']
      });
      onMasterLesson(activeLesson.id);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setShowQuizFeedback(false);
  };

  const handleNextLesson = () => {
    if (activeLessonId === 'intro') {
      switchLesson(ACADEMY_LESSONS[0].id);
      return;
    }

    const currentIdx = ACADEMY_LESSONS.findIndex(l => l.id === activeLessonId);
    if (currentIdx < ACADEMY_LESSONS.length - 1) {
      switchLesson(ACADEMY_LESSONS[currentIdx + 1].id);
    } else {
      switchLesson('intro');
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-6 lg:flex-row h-full">
      
      {/* Sidebar - Course Index */}
      <div className="w-full shrink-0 rounded-2xl border border-white/5 bg-slate-900/40 p-4 backdrop-blur-sm lg:w-72">
        <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
          <BookOpen className="text-teal-400" size={18} />
          <h3 className="text-sm font-bold tracking-wider uppercase text-white">Academy Syllabus</h3>
        </div>

        <nav className="space-y-1.5">
          {/* Intro Lesson Button */}
          <button
            onClick={() => switchLesson('intro')}
            className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-xs font-semibold transition-all ${
              activeLessonId === 'intro'
                ? 'bg-gradient-to-r from-teal-500/10 to-indigo-500/10 border border-teal-500/30 text-teal-300'
                : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>Welcome to BMC Academy</span>
            {completedLessons.length === ACADEMY_LESSONS.length && (
              <Award size={14} className="text-amber-400 animate-bounce" />
            )}
          </button>

          {/* 9 Blocks Lessons */}
          {ACADEMY_LESSONS.map((lesson) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isActive = activeLessonId === lesson.id;
            
            return (
              <button
                key={lesson.id}
                onClick={() => switchLesson(lesson.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-xs font-semibold border transition-all ${
                  isActive
                    ? `bg-slate-800/50 ${lesson.textColor} border-white/10 shadow-md`
                    : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${
                    isActive ? 'bg-teal-400' : isCompleted ? 'bg-emerald-500' : 'bg-slate-600'
                  }`} />
                  <span>{lesson.shortName}</span>
                </div>
                {isCompleted && (
                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Global Progress Card */}
        <div className="mt-6 rounded-xl border border-white/5 bg-slate-950/40 p-3.5 text-center">
          <div className="text-2xl font-black text-teal-400">
            {completedLessons.length} / {ACADEMY_LESSONS.length}
          </div>
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1">Blocks Mastered</p>
          <div className="mt-3.5 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-teal-400 to-indigo-500 transition-all duration-500"
              style={{ width: `${(completedLessons.length / ACADEMY_LESSONS.length) * 100}%` }}
            />
          </div>
          {completedLessons.length === ACADEMY_LESSONS.length && (
            <p className="text-[10px] text-amber-300 font-bold mt-2.5 flex items-center justify-center gap-1">
              🎉 Master Certification Unlocked!
            </p>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div
        ref={contentRef}
        className="flex-1 overflow-y-auto rounded-2xl border border-white/5 bg-slate-900/40 p-6 backdrop-blur-sm shadow-xl"
      >
        
        {activeLessonId === 'intro' ? (
          /* Introduction View */
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] font-bold tracking-widest uppercase text-teal-400">Course Overview</span>
              <h1 className="text-3xl font-black text-white mt-1 tracking-tight">Introduction to the Business Model Canvas</h1>
            </div>

            <div className="prose prose-invert max-w-none text-sm text-slate-300 space-y-4 leading-relaxed">
              <p>
                {renderInlineBold("The **Business Model Canvas (BMC)** is a strategic management template used for developing new business models or documenting existing ones. Co-created by Alexander Osterwalder and Yves Pigneur, it provides a visual chart with elements describing a firm's or product's value proposition, infrastructure, customers, and finances.")}
              </p>
              
              <h3 className="text-lg font-bold text-white mt-6 mb-2">The Three Pillars of Business</h3>
              <p>
                {renderInlineBold("A successful business model must balance three core pillars: **Desirability** (do customers want it?), **Feasibility** (can we build and deliver it?), and **Viability** (is it financially sustainable?).")}
              </p>
              <p>
                {renderInlineBold("The easiest way to read those pillars is as a triangle: each side supports the others. A business can look attractive to customers but fail if it cannot be delivered reliably; it can be operationally impressive but fail if customers do not care; it can generate revenue but collapse if the cost base is too heavy. Strong models keep all three forces in productive tension.")}
              </p>
              
              {/* Embedded Asset: three-components-of-business-model.png */}
              <div className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-slate-950/60 p-4">
                <img 
                  src={threeComponentsImg} 
                  alt="Three Pillars: Desirability, Feasibility, Viability diagram" 
                  className="w-full object-contain"
                />
                <p className="text-center text-xs text-slate-400 mt-2">
                  Figure 1: The Three Pillars of a complete Business Model (Desirability, Feasibility, Viability).
                </p>
              </div>

              {/* Embedded Asset: business_model_triangle.png */}
              <div className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-slate-950/60 p-4">
                <img
                  src={businessModelTriangleImg}
                  alt="Business model triangle showing the relationship between market desirability, operational feasibility, and financial viability"
                  className="mx-auto max-h-[520px] w-full object-contain"
                />
                <p className="text-center text-xs text-slate-400 mt-2">
                  Figure 2: The business model triangle helps test whether customer demand, delivery capability, and financial logic reinforce each other.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-rose-500/15 bg-rose-500/5 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300">Desirability</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Start with a real customer segment, a painful job-to-be-done, and a value proposition people actively prefer over alternatives.
                  </p>
                </div>
                <div className="rounded-xl border border-indigo-500/15 bg-indigo-500/5 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300">Feasibility</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Check whether the activities, resources, partners, and channels can actually deliver the promised experience at the needed quality.
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">Viability</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Make sure revenue streams can cover the cost structure and leave enough margin for growth, resilience, and reinvestment.
                  </p>
                </div>
              </div>

              <p>
                {renderInlineBold("When you fill the canvas, use the triangle as a quick stress test. **Customer Segments, Value Propositions, Channels, and Customer Relationships** mostly test desirability. **Key Activities, Key Resources, and Key Partners** test feasibility. **Cost Structure and Revenue Streams** test viability. The goal is not to fill boxes; the goal is to make the triangle hold together.")}
              </p>

              <h3 className="text-lg font-bold text-white mt-6 mb-2">The 9 Building Blocks</h3>
              <p>
                {renderInlineBold("The Business Model Canvas decomposes these three pillars into **9 actionable blocks** mapped onto a single visual landscape. This allows teams to map out assumptions, spot logical conflicts, and run rapid startup experiments.")}
              </p>

              {/* Embedded Asset: BMC-02.png */}
              <div className="my-6 rounded-2xl overflow-hidden border border-white/10 bg-slate-950/60 p-4">
                <img 
                  src={bmcOverviewImg} 
                  alt="Standard Business Model Canvas Grid Layout Diagram" 
                  className="w-full object-contain"
                />
                <p className="text-center text-xs text-slate-400 mt-2">
                  Figure 3: The standard grid structure of the Business Model Canvas.
                </p>
              </div>

              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5 mt-6">
                <h4 className="text-sm font-bold text-indigo-300">🎓 Start Your Academy Journey</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Toggle through the syllabus blocks on the left. Read the purpose of each canvas block, review real-world examples, identify critical mistakes (pitfalls), and take the bite-sized quizzes to test your entrepreneurial chops and master the canvas!
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end pt-4 border-t border-white/10">
              <button
                onClick={handleNextLesson}
                className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-xs font-bold text-slate-950 transition-all hover:bg-teal-400 active:scale-95 shadow-md shadow-teal-500/20"
              >
                <span>Start Lesson 1</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ) : (
          /* 9 Building Blocks Content View */
          activeLesson && (
            <div className="space-y-6 animate-fade-in">
              {/* Header */}
              <div className="border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${activeLesson.color}`} />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400">BMC Block lesson</span>
                </div>
                <h1 className="text-3xl font-black text-white mt-1 tracking-tight">{activeLesson.title}</h1>
              </div>

              {/* Lesson body details */}
              <div className="space-y-6 text-sm leading-relaxed text-slate-300">
                {/* Purpose */}
                <div>
                  <h3 className="text-md font-bold text-white mb-1.5">Purpose & Definition</h3>
                  <p className="text-slate-300 bg-slate-950/20 border border-white/5 rounded-xl p-4">{activeLesson.purpose}</p>
                </div>

                {/* Grid of Guiding Questions and Pitfalls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/5 bg-slate-950/40 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-2">Core Questions to Ask</h4>
                    <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-300">
                      {activeLesson.coreQuestions.map((q, idx) => (
                        <li key={idx}>{q}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-rose-500/15 bg-rose-500/5 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-2">Common Mistakes & Pitfalls</h4>
                    <ul className="list-decimal pl-4 space-y-1.5 text-xs text-rose-200/80">
                      {activeLesson.pitfalls.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Real World Examples */}
                <div>
                  <h3 className="text-md font-bold text-white mb-2">Real-world Examples</h3>
                  <div className="space-y-2.5">
                    {activeLesson.examples.map((ex, idx) => (
                      <div key={idx} className="rounded-xl border border-white/5 bg-white/5 p-3.5">
                        <span className="text-xs font-bold text-teal-300">{ex.company}</span>
                        <p className="text-xs text-slate-300 mt-1">{ex.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inter-block Connections */}
                <div className="rounded-xl border border-indigo-500/10 bg-indigo-500/5 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1">Canvas Relationships</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{renderInlineBold(activeLesson.connections)}</p>
                </div>

                {/* Quiz Section */}
                <div className="border-t border-white/10 pt-6 mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="text-amber-400" size={18} />
                    <h3 className="text-lg font-bold text-white">Interactive Block Quiz</h3>
                  </div>
                  
                  <div className="space-y-6">
                    {activeLesson.quizzes.map((quiz, qIdx) => {
                      const selectedOpt = quizAnswers[qIdx];
                      const isGraded = showQuizFeedback;
                      
                      return (
                        <div key={qIdx} className="rounded-xl border border-white/5 bg-slate-950/30 p-4">
                          <p className="text-xs font-semibold text-white mb-3">Q{qIdx + 1}: {quiz.question}</p>
                          
                          <div className="space-y-2">
                            {quiz.options.map((opt, oIdx) => {
                              const isSelected = selectedOpt === oIdx;
                              const isCorrectOption = oIdx === quiz.correctIndex;
                              
                              let buttonStyles = "border-white/5 bg-white/5 text-slate-300 hover:bg-white/10";
                              if (isSelected) {
                                buttonStyles = "bg-indigo-500/20 border-indigo-500 text-indigo-200";
                              }
                              
                              if (isGraded) {
                                if (isSelected) {
                                  buttonStyles = isCorrectOption 
                                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-medium" 
                                    : "bg-rose-500/20 border-rose-500 text-rose-300 font-medium";
                                } else if (isCorrectOption) {
                                  buttonStyles = "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 font-medium";
                                } else {
                                  buttonStyles = "border-white/5 bg-slate-950/20 text-slate-600 opacity-60";
                                }
                              }

                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => handleSelectOption(qIdx, oIdx)}
                                  disabled={isGraded}
                                  className={`flex w-full items-start gap-2.5 rounded-lg border p-3 text-left text-xs transition-all ${buttonStyles}`}
                                >
                                  <span className="mt-0.5 font-bold uppercase text-[9px] bg-slate-950/40 px-1.5 py-0.5 rounded border border-white/5 shrink-0">
                                    {String.fromCharCode(65 + oIdx)}
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanatory text once graded */}
                          {isGraded && (
                            <div className={`mt-3.5 rounded-lg p-3 text-[11px] leading-relaxed border ${
                              selectedOpt === quiz.correctIndex 
                                ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-200/90" 
                                : "bg-rose-500/5 border-rose-500/20 text-rose-200/90"
                            }`}>
                              <span className="font-bold block mb-1">
                                {selectedOpt === quiz.correctIndex ? "✓ Correct!" : "✗ Incorrect"}
                              </span>
                              {quiz.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Quiz Toolbar Controls */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                    {!showQuizFeedback ? (
                      <button
                        onClick={handleGradeQuiz}
                        disabled={Object.keys(quizAnswers).length < activeLesson.quizzes.length}
                        className="rounded-xl bg-teal-500 px-5 py-3 text-xs font-bold text-slate-950 transition-all hover:bg-teal-400 active:scale-95 disabled:opacity-40 disabled:hover:bg-teal-500 cursor-pointer"
                      >
                        Grade Quiz
                      </button>
                    ) : (
                      <div className="flex gap-3">
                        <button
                          onClick={handleResetQuiz}
                          className="flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-all hover:bg-white/5 hover:text-white"
                        >
                          <RefreshCw size={13} />
                          <span>Retry</span>
                        </button>
                        <button
                          onClick={handleNextLesson}
                          className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-white/10 px-4 py-2.5 text-xs font-semibold text-teal-400 transition-all hover:bg-white/5"
                        >
                          <span>Next Lesson</span>
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    )}

                    {completedLessons.includes(activeLesson.id) && (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-400">
                        <CheckCircle2 size={14} />
                        <span>Mastered</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
