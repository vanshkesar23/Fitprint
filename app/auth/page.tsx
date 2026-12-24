'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ShieldCheck, User, Mail, Key, Eye, EyeOff, Check, X, RefreshCw } from 'lucide-react';
import { useFitPrint } from '@/lib/context';

export default function AuthPage() {
  const router = useRouter();
  const { signupWithEmail, loginWithEmail, verifyEmail } = useFitPrint();

  // Mode: 'signup' | 'signin'
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');

  // Step: 'form' | 'otp' | 'verified'
  const [step, setStep] = useState<'form' | 'otp' | 'verified'>('form');

  // Form inputs (ALL EMPTY BY DEFAULT - NO PREFILLED PERSONAL INFO)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);

  // OTP inputs (6 digits)
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('849201');
  const [cooldown, setCooldown] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Status & loading
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [welcomeName, setWelcomeName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Password validation rules
  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const passedRules = [hasMinLength, hasUpper, hasLower, hasNumber].filter(Boolean).length;

  let strengthLabel = '';
  let strengthColor = 'bg-gray-700';

  if (password.length > 0) {
    if (passedRules <= 1) {
      strengthLabel = 'Weak';
      strengthColor = 'bg-red-500';
    } else if (passedRules <= 3) {
      strengthLabel = 'Medium';
      strengthColor = 'bg-amber-500';
    } else {
      strengthLabel = 'Strong';
      strengthColor = 'bg-[#FF6B35]';
    }
  }

  const isPasswordValid = hasMinLength && hasUpper && hasLower && hasNumber;
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  // Cooldown timer for OTP Resend
  useEffect(() => {
    if (step !== 'otp') return;
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown(c => Math.max(0, c - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, cooldown]);

  // Handle OTP digit changes
  function handleOtpChange(index: number, value: string) {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input box
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  // Handle OTP Keydown (Backspace navigation)
  function handleOtpKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  // Auto-fill Demo Code Helper for Hackathon testing
  function handleAutoFillDemoCode() {
    const digits = generatedOtp.split('');
    setOtp(digits);
  }

  // Handle Signup Submit -> Creates Unverified Account & Triggers OTP Verification Screen
  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Please enter both your first name and last name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (e.g. example@gmail.com).');
      return;
    }
    if (!isPasswordValid) {
      setErrorMsg('Password must be 8+ characters with uppercase, lowercase and a number.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (!agreed) {
      setErrorMsg('Please accept the Terms & Privacy Policy.');
      return;
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`;
    setWelcomeName(fullName);

    // Create unverified account session
    await signupWithEmail(fullName, email);

    // Generate 6-digit OTP code for demo
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setCooldown(30);

    // Transition to OTP Screen
    setStep('otp');
  }

  // Resend OTP
  function handleResendOtp() {
    if (cooldown > 0) return;
    setIsResending(true);
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newCode);
    setCooldown(30);
    setTimeout(() => setIsResending(false), 500);
  }

  // Verify OTP -> Updates account state to emailVerified = true
  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    const enteredCode = otp.join('');

    if (enteredCode.length < 6) {
      setErrorMsg('Please enter all 6 digits of your verification code.');
      return;
    }

    // Accept generated OTP code or universal demo code (123456)
    if (enteredCode !== generatedOtp && enteredCode !== '123456') {
      setErrorMsg(`Invalid verification code. Use demo code: ${generatedOtp}`);
      return;
    }

    setIsSubmitting(true);
    verifyEmail(); // Marks user as emailVerified = true

    setTimeout(() => {
      setIsSubmitting(false);
      setStep('verified');
    }, 1000);
  }

  // Final Action from Verified Screen -> Enter FitPrint
  function handleEnterFitPrint() {
    router.push('/');
  }

  // Handle Signin
  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (e.g. example@gmail.com).');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    const derived = email.split('@')[0].replace(/[^a-zA-Z]/g, ' ') || 'User';
    const formatted = derived.charAt(0).toUpperCase() + derived.slice(1);
    setWelcomeName(formatted);

    await loginWithEmail(email, formatted);

    setTimeout(() => {
      router.push('/');
    }, 1200);
  }

  return (
    <div className="min-h-screen w-full bg-[#12141C] text-[#F6F4EE] flex flex-col lg:flex-row">
      {/* ── RICH AMBIENT AI CANVAS ENGINE ───────────────────────────────────── */}

      {/* ── CINEMATIC LOADING OVERLAY ────────────────────────────────────────── */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-[#12141C] flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-[#FF6B35]/30 animate-ping" />
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF6B35] flex items-center justify-center shadow-glow">
                <Zap className="w-8 h-8 text-[#12141C]" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <h2 className="font-display font-bold text-3xl md:text-4xl">
                Welcome to Fitprint, {welcomeName || 'USER'}.
              </h2>
              <p className="text-sm text-[#A8ABB5]">
                Setting up your fit profile...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── LEFT SIDE — BRAND EXPERIENCE ───────────────────────────────────── */}
      <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-[#12141C]">

        {/* Logo */}
        <div className="font-display font-bold text-2xl tracking-tight">Fitprint<span className="text-[#FF6B35]">.</span></div>

        {/* Center Editorial Headline */}
        <div className="my-14 lg:my-auto space-y-6 max-w-lg">
          <div className="text-sm font-semibold tracking-wide text-[#FF6B35]">
            Universal sizing platform
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl leading-[1.05] tracking-tight">
            Your body.<br />
            One Fitprint.<br />
            <span className="bg-[#FF6B35] text-[#12141C] px-2 rounded-lg box-decoration-clone">Every brand.</span>
          </h1>

          <p className="text-[#A8ABB5] text-base md:text-lg max-w-md leading-relaxed">
Create your personal fit identity and discover the right size across the brands you love.
          </p>
          <ul className="space-y-3 pt-2 text-[15px] text-[#A8ABB5]">
            {['73 Indian and global brands covered', 'One profile instead of endless size charts', 'Recommendations that explain themselves'].map(t => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#C6F432] text-[#12141C] flex items-center justify-center shrink-0"><Check className="w-3 h-3" /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer info */}
        <div className="flex items-center gap-2 text-sm text-[#A8ABB5]">
          <ShieldCheck className="w-4 h-4 text-[#FF6B35]" />
          <span>Your measurements stay on your profile.</span>
        </div>
      </div>

      {/* ── RIGHT SIDE — AUTH & VERIFICATION CONTAINER ─────────────────────── */}
      <div className="auth-light w-full lg:w-1/2 p-5 sm:p-10 lg:p-16 flex items-center justify-center bg-[#E9E6DC]">

        <div className="w-full max-w-md bg-[#F6F4EE] text-[#12141C] rounded-3xl border border-[#12141C]/10 shadow-xl p-6 sm:p-9">

          <AnimatePresence mode="wait">

            {/* ── STEP 1: INITIAL AUTH FORM ─────────────────────────────────── */}
            {step === 'form' && (
              <motion.div
                key="step-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6"
              >
                {/* Mode Switcher Buttons */}
                <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#E9E6DC] border border-[#12141C]/10 mb-7">
                  <button
                    type="button"
                    onClick={() => { setMode('signup'); setErrorMsg(''); }}
                    className={`py-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
                      mode === 'signup'
                        ? 'bg-[#12141C] text-[#F6F4EE]'
                        : 'text-[#4b4e5c] hover:text-[#12141C]'
                    }`}
                  >
                    Create account
                  </button>

                  <button
                    type="button"
                    onClick={() => { setMode('signin'); setErrorMsg(''); }}
                    className={`py-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
                      mode === 'signin'
                        ? 'bg-[#12141C] text-[#F6F4EE]'
                        : 'text-[#4b4e5c] hover:text-[#12141C]'
                    }`}
                  >
                    SIGN IN
                  </button>
                </div>

                {/* Form Header */}
                <div>
                  <h2 className="font-display font-bold text-3xl mb-2">
                    {mode === 'signup' ? 'Welcome to Fitprint' : 'Welcome back'}
                  </h2>
                  <p className="text-sm text-[#4b4e5c] mb-6">
                    {mode === 'signup'
                      ? 'Create your personal account and start building your FitPrint.'
                      : 'Your FitPrint is waiting for you.'}
                  </p>
                </div>

                {/* Error Banner */}
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                    {errorMsg}
                  </div>
                )}

                {/* ── Create account FORM (100% CLEAN EMPTY PLACEHOLDERS) ─────── */}
                {mode === 'signup' && (
                  <motion.form
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleSignUp}
                    className="space-y-4"
                  >
                    {/* 1. FIRST NAME & LAST NAME */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-[#12141C] mb-2 flex items-center gap-1">
                          <User className="w-4 h-4 text-[#2F5BFF]" /> First Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="First Name"
                          value={firstName}
                          onChange={e => setFirstName(e.target.value)}
                          className="input-glass w-full px-4 py-3.5 rounded-xl text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#12141C] mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Last Name"
                          value={lastName}
                          onChange={e => setLastName(e.target.value)}
                          className="input-glass w-full px-4 py-3.5 rounded-xl text-sm"
                        />
                      </div>
                    </div>

                    {/* 2. EMAIL ADDRESS */}
                    <div>
                      <label className="block text-sm font-semibold text-[#12141C] mb-2 flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-[#2F5BFF]" /> Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="example@gmail.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="input-glass w-full px-4 py-3.5 rounded-xl text-sm"
                      />
                    </div>

                    {/* 3. PASSWORD */}
                    <div>
                      <label className="block text-sm font-semibold text-[#12141C] mb-2 flex items-center gap-1.5">
                        <Key className="w-4 h-4 text-[#2F5BFF]" /> Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          placeholder="Enter your password"
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                          className="input-glass w-full px-4 py-3.5 rounded-xl text-sm pr-11"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(v => !v)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7d8090] hover:text-[#12141C] cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Password Strength Indicator */}
                      {password.length > 0 && (
                        <div className="mt-2 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#4b4e5c]">Strength</span>
                            <span className="font-bold">{strengthLabel}</span>
                          </div>
                          <div className="h-1.5 w-full bg-[#E9E6DC] rounded-full overflow-hidden flex gap-1">
                            <div className={`h-full flex-1 rounded-full transition-colors ${passedRules >= 1 ? strengthColor : 'bg-[#d8d4c8]'}`} />
                            <div className={`h-full flex-1 rounded-full transition-colors ${passedRules >= 2 ? strengthColor : 'bg-[#d8d4c8]'}`} />
                            <div className={`h-full flex-1 rounded-full transition-colors ${passedRules >= 3 ? strengthColor : 'bg-[#d8d4c8]'}`} />
                            <div className={`h-full flex-1 rounded-full transition-colors ${passedRules >= 4 ? strengthColor : 'bg-[#d8d4c8]'}`} />
                          </div>
                        </div>
                      )}

                      <p className="text-xs text-[#7d8090] mt-1.5">
                        Use 8+ characters with uppercase, lowercase and a number.
                      </p>
                    </div>

                    {/* 4. CONFIRM PASSWORD */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-semibold text-[#12141C] flex items-center gap-1.5">
                          <Key className="w-4 h-4 text-[#2F5BFF]" /> Confirm Password
                        </label>
                        {confirmPassword.length > 0 && (
                          <span className={`text-[10px] font-mono font-bold flex items-center gap-1 ${
                            passwordsMatch ? 'text-green-700' : 'text-red-600'
                          }`}>
                            {passwordsMatch ? <Check className="w-3 h-3 text-green-700" /> : <X className="w-3 h-3 text-red-400" />}
                            {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
                          </span>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          placeholder="Confirm your password"
                          value={confirmPassword}
                          onChange={e => setConfirmPassword(e.target.value)}
                          className="input-glass w-full px-4 py-3.5 rounded-xl text-sm pr-11"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(v => !v)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7d8090] hover:text-[#12141C] cursor-pointer"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* 5. TERMS CHECKBOX */}
                    <div className="flex items-center gap-2.5 pt-1">
                      <input
                        type="checkbox"
                        id="terms"
                        checked={agreed}
                        onChange={e => setAgreed(e.target.checked)}
                        className="rounded border-[rgba(255,107,53,0.4)] accent-[#12141C] cursor-pointer"
                      />
                      <label htmlFor="terms" className="text-sm text-[#4b4e5c] cursor-pointer">
                        I agree to the Terms & Privacy Policy
                      </label>
                    </div>

                    {/* 6. PRIMARY CTA */}
                    <button
                      type="submit"
                      className="btn-primary w-full py-3.5 mt-2"
                    >
                      Create my account
                    </button>
                  </motion.form>
                )}

                {/* ── SIGN IN FORM ─────────────────────────────────────────── */}
                {mode === 'signin' && (
                  <motion.form
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleSignIn}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-[#12141C] mb-2 flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-[#2F5BFF]" /> Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="example@gmail.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="input-glass w-full px-4 py-3.5 rounded-xl text-sm"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-semibold text-[#12141C] flex items-center gap-1.5">
                          <Key className="w-4 h-4 text-[#2F5BFF]" /> Password
                        </label>
                        <button
                          type="button"
                          onClick={() => alert('Password reset link sent to your email.')}
                          className="text-sm font-semibold text-[#2F5BFF] hover:underline cursor-pointer"
                        >
                          Forgot Password?
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          placeholder="Enter your password"
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                          className="input-glass w-full px-4 py-3.5 rounded-xl text-sm pr-11"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(v => !v)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7d8090] hover:text-[#12141C] cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full py-3.5 mt-2"
                    >
                      Sign in
                    </button>
                  </motion.form>
                )}

                {/* Divider */}
                <div className="flex items-center gap-4 py-2">
                  <div className="flex-1 h-[1px] bg-[#12141C]/10" />
                  <span className="text-xs font-semibold text-[#7d8090]">
                    or
                  </span>
                  <div className="flex-1 h-[1px] bg-[#12141C]/10" />
                </div>

                {/* Gracefully Disabled Google Sign In Button */}
                <div className="space-y-1.5">
                  <button
                    type="button"
                    disabled
                    className="w-full py-3 rounded-full bg-white border border-[#12141C]/15 text-[#7d8090] font-semibold text-sm flex items-center justify-center gap-3 cursor-not-allowed"
                  >
                    <svg className="w-4 h-4 opacity-50" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.4 8.9 5 12 5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.2C.6 9.2 0 10.5 0 12.4s.6 3.2 1.6 5.2l3.7-2.9z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.4-6.7-5.3L1.6 16C3.5 19.8 7.4 23 12 23z"
                      />
                    </svg>
                    Continue with Google (coming soon)
                  </button>
                  <p className="text-xs text-center text-[#7d8090]">
                    Google Sign-In integration coming soon. Please use Email Sign Up above.
                  </p>
                </div>
              </motion.div>
            )}

            {/* ── STEP 2: EMAIL VERIFICATION SCREEN (OTP) ───────────────────── */}
            {step === 'otp' && (
              <motion.div
                key="step-otp"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Glowing Envelope Icon */}
                <div className="flex justify-center">
                  <div className="relative w-16 h-16 rounded-full bg-[#FF6B35] flex items-center justify-center">
                    <Mail className="w-8 h-8 text-[#12141C]" />
                    
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <h2 className="font-display font-bold text-3xl tracking-tight">
                    Verify your email
                  </h2>
                  <p className="text-sm text-[#4b4e5c] leading-relaxed">
                    Almost there. We have sent a verification code to your email address.
                  </p>
                </div>

                {/* Dynamically Entered Email Display */}
                <div className="p-4 rounded-2xl bg-white border border-[#12141C]/10 text-center space-y-2">
                  <span className="text-xs text-[#7d8090] block">
                    Verification sent to:
                  </span>
                  <span className="text-sm font-bold">{email || 'user@example.com'}</span>

                  {/* Hackathon Demo Helper Box with Auto-Fill Button */}
                  <div className="pt-2 border-t border-[#12141C]/10 flex items-center justify-between gap-2 px-2">
                    <span className="text-xs">
                      Demo code: <strong>{generatedOtp}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleAutoFillDemoCode}
                      className="px-3 py-1 rounded-full bg-[#FF6B35] text-[#12141C] text-xs font-bold cursor-pointer"
                    >
                      Auto-fill
                    </button>
                  </div>
                </div>

                {/* Error message */}
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium text-center">
                    {errorMsg}
                  </div>
                )}

                {/* 6-Digit OTP Input Boxes */}
                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="flex items-center justify-center gap-2.5">
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={el => { otpRefs.current[i] = el; }}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={e => handleOtpChange(i, e.target.value)}
                        onKeyDown={e => handleOtpKeyDown(i, e)}
                        className="w-11 h-14 text-center text-xl font-bold rounded-2xl bg-white border border-[#12141C]/20 text-[#12141C] focus:border-[#12141C] outline-none transition-all"
                      />
                    ))}
                  </div>

                  {/* Option B — Verification Link Notice */}
                  <p className="text-xs text-[#7d8090] text-center leading-relaxed">
                    You can also verify your account using the secure link sent to your email.
                  </p>

                  {/* Resend Cooldown Timer */}
                  <div className="text-center">
                    {cooldown > 0 ? (
                      <span className="text-sm text-[#4b4e5c]">
                        Resend code in <strong>0:{cooldown < 10 ? `0${cooldown}` : cooldown}</strong>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={isResending}
                        className="text-sm font-semibold text-[#2F5BFF] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
                        Didn't receive anything? Resend code
                      </button>
                    )}
                  </div>

                  {/* Verify Button */}
                  <button
                    type="submit"
                    className="btn-primary w-full py-4 rounded-xl text-xs font-bold uppercase tracking-wider shadow-2xl cursor-pointer"
                  >
                    Verify email
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="w-full text-center text-xs font-mono text-[#7d8090] hover:text-[#12141C] cursor-pointer"
                  >
                    ← Back to sign up
                  </button>
                </form>
              </motion.div>
            )}

            {/* ── STEP 3: SUCCESS SCREEN (EMAIL VERIFIED) ───────────────────── */}
            {step === 'verified' && (
              <motion.div
                key="step-verified"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#C6F432] flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 text-[#12141C]" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-display font-bold text-3xl tracking-tight">
                    Email verified
                  </h2>
                  <p className="text-sm font-semibold text-[#2F5BFF]">
                    Your Fitprint identity is ready.
                  </p>
                </div>

                <p className="text-sm text-[#4b4e5c] leading-relaxed max-w-sm mx-auto">
                  You can now build your personal fit profile and discover your size across brands.
                </p>

                <button
                  type="button"
                  onClick={handleEnterFitPrint}
                  className="btn-primary w-full py-3.5"
                >
                  Enter Fitprint
                </button>
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
