'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ArrowRight, RefreshCw } from 'lucide-react';

const feedbackOptions = [
  { id: 'perfect', label: 'Perfect Fit', emoji: '😊', color: '#FF6B35', desc: 'Fits exactly as expected' },
  { id: 'slightly-tight', label: 'Slightly Tight', emoji: '😐', color: '#FF6B35', desc: 'A bit snug in some areas' },
  { id: 'slightly-loose', label: 'Slightly Loose', emoji: '😐', color: '#FF6B35', desc: 'A bit roomy in some areas' },
  { id: 'too-small', label: 'Too Small', emoji: '❌', color: '#FF5C7A', desc: 'Noticeably small overall' },
  { id: 'too-large', label: 'Too Large', emoji: '❌', color: '#FF5C7A', desc: 'Noticeably large overall' },
];

const learningMessages = [
  'Processing your feedback...',
  'Updating fit model...',
  'Recalibrating brand mapping...',
  'Improving accuracy for future picks...',
  'Learning complete ✨',
];

export default function FeedbackPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [learning, setLearning] = useState(false);
  const [learningStep, setLearningStep] = useState(0);
  const [done, setDone] = useState(false);

  function handleSubmit() {
    if (!selected) return;
    setSubmitted(true);
    setLearning(true);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setLearningStep(step);
      if (step >= learningMessages.length - 1) {
        clearInterval(interval);
        setTimeout(() => setDone(true), 600);
      }
    }, 700);
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center"
        >
          {/* Success visual */}
          <motion.div
            className="w-28 h-28 rounded-full mx-auto mb-8 flex items-center justify-center relative"
            style={{ background: 'linear-gradient(135deg,rgba(47,91,255,0.2),rgba(255,107,53,0.1))', border: '2px solid rgba(47,91,255,0.4)' }}
            animate={{ boxShadow: ['0 0 20px rgba(47,91,255,0.3)', '0 0 50px rgba(47,91,255,0.6)', '0 0 20px rgba(47,91,255,0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-5xl">🧠</span>
          </motion.div>

          <h2 className="font-display font-bold text-3xl text-[#F6F4EE] mb-3">
            FitPrint <span className="gradient-text">Learned!</span>
          </h2>
          <p className="text-[#A8ABB5] text-base mb-2">Your feedback has been saved.</p>
          <p className="text-[#A8ABB5] text-sm mb-8 leading-relaxed">
            Your future recommendations will become more accurate. FitPrint continuously learns from every purchase you make.
          </p>

          <div className="card-light p-6 mb-8 text-left">
            <p className="eyebrow">Profile updated</p>
            <p className="text-sm leading-relaxed">Your feedback is saved on this device and will be used to adjust your future size recommendations.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => router.push('/shop')} className="btn-primary flex-1 py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2">
              <ArrowRight className="w-4 h-4" /> Keep Shopping
            </button>
            <button onClick={() => router.push('/dashboard')} className="btn-ghost flex-1 py-3.5 rounded-2xl font-medium">
              Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (learning) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-sm mx-auto">
          {/* Neural network animation */}
          <div className="relative w-40 h-40 mx-auto mb-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 rounded-full border-2 border-dashed border-[#C6F432]/20"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,rgba(47,91,255,0.3),rgba(255,107,53,0.2))', border: '1px solid rgba(47,91,255,0.5)' }}
              >
                <RefreshCw className="w-7 h-7 text-[#7C9BFF]" />
              </motion.div>
            </div>
            {/* Orbiting dots */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: i % 2 === 0 ? '#2F5BFF' : '#FF6B35',
                  top: '50%', left: '50%',
                  transform: `rotate(${angle}deg) translateX(60px) translateY(-50%)`,
                  transformOrigin: '0 0',
                }}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>

          <h2 className="font-display font-bold text-3xl text-[#F6F4EE] mb-3">
            FitPrint is <span className="gradient-text">Learning</span>
          </h2>
          <p className="text-[#7C9BFF] font-mono text-sm mb-8 min-h-[20px]">
            {learningMessages[Math.min(learningStep, learningMessages.length - 1)]}
          </p>

          <div className="space-y-2">
            {learningMessages.slice(0, -1).map((msg, i) => (
              <motion.div
                key={msg}
                initial={{ opacity: 0, x: -20 }}
                animate={learningStep > i ? { opacity: 1, x: 0 } : {}}
                className="flex items-center gap-3 text-sm text-left"
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${learningStep > i ? 'bg-[#C6F432]/15' : 'bg-[#191C27]'}`}>
                  {learningStep > i ? <span className="text-[#C6F432] text-[10px]">✓</span> : <span className="text-[#5c5f6e] text-[10px]">○</span>}
                </div>
                <span className={learningStep > i ? 'text-[#c9cbd4]' : 'text-[#5c5f6e]'}>{msg}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">

      <div className="page-wrap"><div className="max-w-lg">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="w-14 h-14 rounded-full mb-6 bg-[#FF6B35] flex items-center justify-center"
            >
            <Zap className="w-7 h-7 text-[#12141C]" />
          </div>
          <h1 className="font-display font-bold text-4xl text-[#F6F4EE] mb-3">
            How did it <span className="gradient-text">fit?</span>
          </h1>
          <p className="text-[#A8ABB5] text-sm">
            Your feedback trains FitPrint to improve future recommendations
          </p>
        </motion.div>

        <div className="space-y-3 mb-8">
          {feedbackOptions.map((opt, i) => (
            <motion.button
              key={opt.id}
              id={`feedback-${opt.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelected(opt.id)}
              className="w-full p-4 rounded-2xl text-left transition-all duration-200 flex items-center gap-4"
              style={
                selected === opt.id
                  ? { background: `${opt.color}15`, border: `1px solid ${opt.color}50` }
                  : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }
              }
            >
              <span className="text-3xl">{opt.emoji}</span>
              <div className="flex-1">
                <div className="font-semibold text-[#F6F4EE] text-sm">{opt.label}</div>
                <div className="text-[#A8ABB5] text-xs mt-0.5">{opt.desc}</div>
              </div>
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                style={selected === opt.id
                  ? { borderColor: opt.color, background: opt.color }
                  : { borderColor: 'rgba(255,255,255,0.2)' }
                }
              >
                {selected === opt.id && <span className="text-[10px] text-[#F6F4EE] font-bold">✓</span>}
              </div>
            </motion.button>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={handleSubmit}
          disabled={!selected}
          id="submit-feedback-btn"
          className="btn-primary w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Submit Feedback
          <ArrowRight className="w-4 h-4" />
        </motion.button>

        <p className="text-center text-[#7d8090] text-xs mt-4">
          This helps FitPrint learn your unique fit preferences
        </p>
      </div>
    </div></div>
  );
}
