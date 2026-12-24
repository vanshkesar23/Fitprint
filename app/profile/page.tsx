'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, User, Ruler, Heart, CheckCircle, Zap, Sparkles, ShieldCheck } from 'lucide-react';
import { useFitPrint } from '@/lib/context';
import { FitPreference, UserMeasurements } from '@/lib/fitEngine';
import TiltCard from '@/components/TiltCard';
import PageHeader from '@/components/PageHeader';

type FormStep = 1 | 2 | 3 | 4;

const fitPreferences: { id: FitPreference; label: string; desc: string; emoji: string }[] = [
  { id: 'slim', label: 'Slim Fit', desc: 'Close to body, tailored silhouette', emoji: '🔷' },
  { id: 'regular', label: 'Regular Fit', desc: 'Classic comfortable cut', emoji: '🟦' },
  { id: 'relaxed', label: 'Relaxed Fit', desc: 'Slightly loose, easy feel', emoji: '🟪' },
  { id: 'oversized', label: 'Oversized', desc: 'Intentionally large streetwear look', emoji: '⬛' },
];

const bodyParts: { id: keyof UserMeasurements; label: string; hint: string; positionY: string }[] = [
  { id: 'shoulders', label: 'Shoulders', hint: 'Across top, shoulder tip to shoulder tip (cm)', positionY: 'top-[22%]' },
  { id: 'chest', label: 'Chest', hint: 'Fullest part of chest (cm)', positionY: 'top-[36%]' },
  { id: 'waist', label: 'Waist', hint: 'Narrowest part of torso (cm)', positionY: 'top-[54%]' },
  { id: 'hips', label: 'Hips', hint: 'Fullest part of hips (cm)', positionY: 'top-[70%]' },
];

export default function ProfilePage() {
  const router = useRouter();
  const { user, loginAsGuest, saveProfile } = useFitPrint();

  const [step, setStep] = useState<FormStep>(1);
  const [loading, setLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Analyzing measurements...');
  const [activePart, setActivePart] = useState<keyof UserMeasurements>('chest');

  // Form State with sensible defaults for fast demo
  const [name, setName] = useState(user?.name || '');
  const [height, setHeight] = useState('178');
  const [weight, setWeight] = useState('74');
  const [chest, setChest] = useState('98');
  const [waist, setWaist] = useState('82');
  const [hips, setHips] = useState('100');
  const [shoulders, setShoulders] = useState('46');
  const [fitPreference, setFitPreference] = useState<FitPreference>('regular');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateStep1() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function validateStep2() {
    const errs: Record<string, string> = {};
    const c = parseFloat(chest);
    const w = parseFloat(waist);
    const h = parseFloat(hips);
    const s = parseFloat(shoulders);

    if (isNaN(c) || c < 60 || c > 180) errs.chest = 'Enter chest between 60–180 cm';
    if (isNaN(w) || w < 50 || w > 180) errs.waist = 'Enter waist between 50–180 cm';
    if (isNaN(h) || h < 60 || h > 180) errs.hips = 'Enter hips between 60–180 cm';
    if (isNaN(s) || s < 30 || s > 80) errs.shoulders = 'Enter shoulders between 30–80 cm';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleGenerate() {
    if (!validateStep2()) {
      setStep(2);
      return;
    }

    setLoading(true);
    let progress = 0;
    const messages = [
      'Initializing body matrix...',
      'Mapping chest & shoulder proportions...',
      'Cross-referencing 73 brand size charts...',
      'Synthesizing fit compatibility index...',
      'Generating universal Fit Identity...',
      'FitPrint Identity Ready! ✨',
    ];

    const interval = setInterval(() => {
      progress += 16;
      setLoadingProgress(Math.min(100, progress));
      const msgIdx = Math.min(Math.floor((progress / 100) * messages.length), messages.length - 1);
      setLoadingText(messages[msgIdx]);

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (!user) loginAsGuest(name || 'Vansh');

          saveProfile({
            measurements: {
              chest: parseFloat(chest) || 98,
              waist: parseFloat(waist) || 82,
              hips: parseFloat(hips) || 100,
              shoulders: parseFloat(shoulders) || 46,
              height: parseFloat(height) || 178,
              weight: parseFloat(weight) || 74,
            },
            fitPreference,
            bodyProfile: 'Balanced Athletic',
            createdVia: 'manual',
          });

          setLoading(false);
          setStep(4); // Reveal card step
        }, 300);
      }
    }, 160);
  }

  const stepsHeader = [
    { num: 1, label: '01 / YOU', icon: User },
    { num: 2, label: '02 / MEASURE', icon: Ruler },
    { num: 3, label: '03 / PREFERENCE', icon: Heart },
    { num: 4, label: '04 / FITPRINT', icon: Sparkles },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-[#12141C] text-[#F6F4EE]">
        <div className="text-center max-w-sm mx-auto">
          <div className="relative w-40 h-40 mx-auto mb-8 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border-2 border-[#2F5BFF]/20 border-t-[#2F5BFF] absolute inset-0"
            />
            <Zap className="w-12 h-12 text-[#2F5BFF] animate-pulse" />
          </div>
          <h2 className="font-display font-bold text-3xl text-[#F6F4EE] mb-2 tracking-tight">GENERATING FITPRINT</h2>
          <p className="text-[#A8ABB5] text-xs mb-6 font-mono tracking-wider uppercase">{loadingText}</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-3">
            <div className="h-full bg-[#2F5BFF] transition-all duration-300" style={{ width: `${loadingProgress}%` }} />
          </div>
          <span className="text-[#A8ABB5] text-xs font-mono">{loadingProgress}%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="page-wrap">

        {/* Header */}
        <PageHeader eyebrow="Method 01 · Manual measurements" title="Build your" highlight="Fit Profile." sub="Add your body measurements once. FitPrint matches them against each brand's own size chart." />

        {/* Step Progress Bar */}
        <div className="flex items-center justify-between max-w-2xl mb-10 overflow-x-auto py-2">
          {stepsHeader.map((s, i) => {
            const Icon = s.icon;
            const isActive = step === s.num;
            const isDone = step > s.num;
            return (
              <div key={s.num} className="flex items-center gap-2">
                <div
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono font-bold transition-all duration-300 whitespace-nowrap"
                  style={
                    isActive
                      ? { background: 'rgba(0,71,255,0.25)', border: '1px solid #2F5BFF', color: '#FFF' }
                      : isDone
                      ? { background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.3)', color: '#FF6B35' }
                      : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)' }
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{s.label}</span>
                </div>
                {i < stepsHeader.length - 1 && <div className="w-4 h-[1px] bg-white/10 hidden sm:block" />}
              </div>
            );
          })}
        </div>

        {/* STEP 4: REVEAL DIGITAL CARD */}
        {step === 4 ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center">
            <TiltCard strength={12}>
              <div className="glass-card rounded-[20px] p-8 border-[#2F5BFF]/40 bg-[#1D202C] shadow-none relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#2F5BFF]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-6 border-b border-[rgba(246,244,238,0.12)] pb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[#7C9BFF]" />
                    <span className="font-display font-bold text-[#F6F4EE] text-base">FitPrint Identity</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">VERIFIED</span>
                </div>

                <div className="text-[#A8ABB5] text-xs font-mono uppercase tracking-widest mb-1">Your FitPrint ID</div>
                <div className="font-display font-bold text-5xl text-[#F6F4EE] mb-6 tracking-wider gradient-text">
                  {user?.fitprintId || 'FP-8294'}
                </div>

                <div className="bg-[#191C27] rounded-2xl p-4 mb-6 space-y-2 text-left text-xs font-mono border border-[rgba(246,244,238,0.12)]">
                  <div className="flex justify-between"><span className="text-[#A8ABB5]">Holder:</span><span className="text-[#F6F4EE] font-semibold">{name || 'Vansh'}</span></div>
                  <div className="flex justify-between"><span className="text-[#A8ABB5]">Chest:</span><span className="text-[#F6F4EE] font-semibold">{chest} cm</span></div>
                  <div className="flex justify-between"><span className="text-[#A8ABB5]">Shoulders:</span><span className="text-[#F6F4EE] font-semibold">{shoulders} cm</span></div>
                  <div className="flex justify-between"><span className="text-[#A8ABB5]">Waist:</span><span className="text-[#F6F4EE] font-semibold">{waist} cm</span></div>
                  <div className="flex justify-between"><span className="text-[#A8ABB5]">Fit Style:</span><span className="text-[#7C9BFF] font-semibold capitalize">{fitPreference}</span></div>
                </div>

                <button
                  onClick={() => router.push('/compare')}
                  className="btn-primary w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #2F5BFF, #2F5BFF)' }}
                >
                  Compare brands live <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </TiltCard>
          </motion.div>
        ) : (
          /* FORM CARDS */
          <div className="glass-card rounded-[20px] border-[rgba(246,244,238,0.12)] p-8 md:p-10 shadow-none">
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#F6F4EE] mb-1">01 / Basic Information</h2>
                  <p className="text-[#A8ABB5] text-sm">Tell us your name so we can initialize your Fit Identity</p>
                </div>

                <div>
                  <label className="text-[#c9cbd4] text-xs font-semibold uppercase tracking-wider mb-2 block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Vansh"
                    value={name}
                    onChange={e => { setName(e.target.value); setErrors({}); }}
                    className="input-glass w-full px-4 py-3.5 rounded-xl text-base"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#c9cbd4] text-xs font-semibold uppercase tracking-wider mb-2 block">Height (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={e => setHeight(e.target.value)}
                      className="input-glass w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[#c9cbd4] text-xs font-semibold uppercase tracking-wider mb-2 block">Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={e => setWeight(e.target.value)}
                      className="input-glass w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: MEASUREMENTS + INTERACTIVE BLUEPRINT */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-[#F6F4EE] mb-1">02 / Body Measurements</h2>
                    <p className="text-[#A8ABB5] text-xs">Click any zone or enter numbers below (cm)</p>
                  </div>

                  <div className="space-y-3">
                    {bodyParts.map(part => (
                      <div
                        key={part.id}
                        onClick={() => setActivePart(part.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          activePart === part.id
                            ? 'bg-[#2F5BFF]/15 border-[#2F5BFF] text-[#F6F4EE] shadow-none'
                            : 'bg-[#191C27] border-[rgba(246,244,238,0.12)] text-[#c9cbd4] hover:border-[#F6F4EE]/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-xs text-[#F6F4EE]">{part.label}</span>
                          <span className="text-[10px] text-[#A8ABB5] font-mono">cm</span>
                        </div>
                        <input
                          type="number"
                          value={
                            part.id === 'chest' ? chest :
                            part.id === 'waist' ? waist :
                            part.id === 'hips' ? hips : shoulders
                          }
                          onChange={e => {
                            const val = e.target.value;
                            if (part.id === 'chest') setChest(val);
                            if (part.id === 'waist') setWaist(val);
                            if (part.id === 'hips') setHips(val);
                            if (part.id === 'shoulders') setShoulders(val);
                          }}
                          className="bg-black/40 border border-[rgba(246,244,238,0.12)] rounded-xl px-3 py-2 text-sm text-[#F6F4EE] w-full outline-none focus:border-[#2F5BFF]"
                        />
                        {errors[part.id] && <p className="text-red-400 text-[10px] mt-1">{errors[part.id]}</p>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Body Silhouette Blueprint */}
                <div className="relative h-[360px] rounded-[20px] bg-black/40 border border-[rgba(246,244,238,0.12)] flex items-center justify-center p-6 overflow-hidden">
                  <div className="text-center">
                    <div className="w-28 h-56 mx-auto rounded-full border-2 border-dashed border-[#2F5BFF]/40 flex flex-col items-center justify-around py-4 relative">
                      {/* Body scan indicator line */}
                      <div className="absolute left-0 right-0 h-0.5 bg-blue-400 animate-pulse shadow-none"
                        style={{
                          top: activePart === 'shoulders' ? '20%' : activePart === 'chest' ? '38%' : activePart === 'waist' ? '56%' : '74%'
                        }} />
                      <div className={`text-xs font-mono font-bold transition-colors ${activePart === 'shoulders' ? 'text-[#7C9BFF] font-extrabold' : 'text-[#7d8090]'}`}>SHOULDERS: {shoulders}cm</div>
                      <div className={`text-xs font-mono font-bold transition-colors ${activePart === 'chest' ? 'text-[#7C9BFF] font-extrabold' : 'text-[#7d8090]'}`}>CHEST: {chest}cm</div>
                      <div className={`text-xs font-mono font-bold transition-colors ${activePart === 'waist' ? 'text-[#7C9BFF] font-extrabold' : 'text-[#7d8090]'}`}>WAIST: {waist}cm</div>
                      <div className={`text-xs font-mono font-bold transition-colors ${activePart === 'hips' ? 'text-[#7C9BFF] font-extrabold' : 'text-[#7d8090]'}`}>HIPS: {hips}cm</div>
                    </div>
                    <div className="text-[11px] text-[#7C9BFF] font-mono mt-3">
                      Selected: <strong className="uppercase">{activePart}</strong>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#F6F4EE] mb-1">03 / Fit Preference</h2>
                  <p className="text-[#A8ABB5] text-sm">How do you prefer your clothes to fit?</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {fitPreferences.map(pref => (
                    <button
                      key={pref.id}
                      onClick={() => setFitPreference(pref.id)}
                      className={`p-5 rounded-2xl text-left border transition-all ${
                        fitPreference === pref.id
                          ? 'border-[#2F5BFF] bg-[#2F5BFF]/15 text-[#F6F4EE] shadow-none'
                          : 'border-[rgba(246,244,238,0.12)] bg-[#191C27] text-[#c9cbd4] hover:border-[#F6F4EE]/20'
                      }`}
                    >
                      <div className="text-2xl mb-2">{pref.emoji}</div>
                      <div className="font-bold text-[#F6F4EE] text-sm mb-0.5">{pref.label}</div>
                      <div className="text-[#A8ABB5] text-xs">{pref.desc}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Form Nav Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-[rgba(246,244,238,0.12)]">
              <button
                onClick={() => setStep(s => Math.max(1, s - 1) as FormStep)}
                disabled={step === 1}
                className="btn-ghost px-5 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4 inline mr-1" /> Back
              </button>

              {step < 3 ? (
                <button
                  onClick={() => {
                    if (step === 1 && validateStep1()) setStep(2);
                    else if (step === 2 && validateStep2()) setStep(3);
                  }}
                  className="btn-primary px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1"
                  
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleGenerate}
                  className="btn-primary px-7 py-3 rounded-xl text-xs font-bold flex items-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #2F5BFF, #2F5BFF)' }}
                >
                  <Zap className="w-4 h-4" /> Generate FitPrint ID
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
