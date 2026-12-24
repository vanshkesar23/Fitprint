'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const features = [
  { title: 'Your fit identity', text: 'One personal profile that translates into sizes across the brands you shop.' },
  { title: 'Brand-aware sizing', text: 'Recommendations use each brand’s own sizing system. An M is not the same everywhere.' },
  { title: 'No size-chart digging', text: 'Go from your profile to a clear size recommendation in seconds.' },
  { title: 'Learns from feedback', text: 'Tell Fitprint how a purchase actually fit and future recommendations get more personal.' },
  { title: 'Confidence, explained', text: 'See the recommended size with a confidence score and measurement breakdown.' },
  { title: 'Two ways to start', text: 'Build your profile manually, or use the body-analysis flow for a faster start.' },
];

const steps = [
  { title: 'Your body', text: 'Enter your measurements or use the body-analysis flow.' },
  { title: 'Your Fitprint', text: 'Your measurements become one universal fit profile.' },
  { title: 'Brand matching', text: 'Fitprint matches your profile against each brand’s garment data.' },
  { title: 'The right fit', text: 'Get your size per brand, with the reasoning shown.' },
];

const stats = [
  { value: '73', label: 'Brands in the library' },
  { value: '4', label: 'Clothing categories' },
  { value: '2', label: 'Ways to create a profile' },
  { value: '1', label: 'Profile for every brand' },
];

const exampleRows = [
  { brand: 'H&M', size: 'M', note: 'True to size' },
  { brand: 'Zara', size: 'L', note: 'Runs small, size up' },
  { brand: 'Uniqlo', size: 'M', note: 'True to size' },
  { brand: 'Nike', size: 'L', note: 'Athletic cut' },
];

export default function HomePage() {
  return (
    <div className="bg-[#12141C] text-[#F6F4EE]">
      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="text-sm font-semibold tracking-wide text-[#C6F432] mb-5">
              Personal sizing, without the guesswork
            </p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl xl:text-7xl leading-[1.02] tracking-tight">
              One body.<br />
              Every brand.<br />
              <span className="bg-[#C6F432] text-[#12141C] px-2 rounded-lg box-decoration-clone">The right fit.</span>
            </h1>
            <p className="mt-6 text-lg text-[#A8ABB5] leading-relaxed max-w-md">
              Fitprint creates one personal size profile and translates it into the right size across the brands you shop.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="/create" className="btn-primary px-7 py-3.5">
                Create my Fitprint <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/compare" className="btn-ghost px-7 py-3.5">
                Compare brands
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#A8ABB5]">
              {['73 brands covered', 'Indian and global labels', 'Free to start'].map(t => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#C6F432]" /> {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Simple product visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl bg-[#191C27] border border-white/10 p-6 sm:p-8 rotate-1 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <span className="font-display font-bold text-lg">Your Fitprint<span className="text-[#C6F432]">.</span></span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#C6F432] text-[#12141C]">Example</span>
              </div>
              <div className="space-y-3">
                {exampleRows.map(row => (
                  <div key={row.brand} className="flex items-center justify-between rounded-2xl bg-[#1D202C] border border-white/5 px-4 py-3.5">
                    <div>
                      <div className="font-semibold">{row.brand}</div>
                      <div className="text-xs text-[#A8ABB5]">{row.note}</div>
                    </div>
                    <span className="font-display font-bold text-xl w-11 h-11 rounded-full border border-[#C6F432]/50 text-[#C6F432] flex items-center justify-center">
                      {row.size}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#A8ABB5]">Same body, different size per brand. That is the whole point.</p>
            </div>
            <div className="absolute -bottom-5 -left-3 sm:-left-6 rounded-2xl bg-[#2F5BFF] text-white px-4 py-3 shadow-xl -rotate-2">
              <div className="text-xs opacity-80">Chest 98 cm · Waist 82 cm</div>
              <div className="font-display font-bold">One profile, saved</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label}>
              <div className="font-display font-bold text-4xl sm:text-5xl">{s.value}<span className="text-[#C6F432]">.</span></div>
              <div className="mt-1 text-sm text-[#A8ABB5]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features — light beige section, numbered cards */}
      <section className="section-light py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-semibold tracking-wide text-[#2F5BFF] mb-4">Why Fitprint</p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight max-w-2xl">
            Size charts were not made for your body.
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={f.title} className="rounded-3xl bg-[#F6F4EE] border border-[#12141C]/10 p-7">
                <div className="font-display font-bold text-[#2F5BFF] text-lg mb-8">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-[#4b4e5c] leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — dark steps */}
      <section id="how-it-works" className="py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-semibold tracking-wide text-[#C6F432] mb-4">How it works</p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight">Four steps. No guesswork.</h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-3xl bg-[#191C27] border border-white/10 p-7">
                <div className="w-10 h-10 rounded-full bg-[#C6F432] text-[#12141C] font-display font-bold flex items-center justify-center mb-8">
                  {i + 1}
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{s.title}</h3>
                <p className="text-[#A8ABB5] leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/brands" className="btn-ghost px-7 py-3.5">
              Browse all 73 brands <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA — off-white */}
      <section className="bg-[#F6F4EE] text-[#12141C] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight max-w-xl">
            Stop returning clothes that almost fit.
          </h2>
          <Link href="/create" className="btn-primary px-8 py-4 shrink-0">
            Create my Fitprint <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <footer className="py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="font-display font-bold text-lg">Fitprint<span className="text-[#C6F432]">.</span></span>
          <div className="flex gap-6 text-sm text-[#A8ABB5]">
            <Link href="/create" className="hover:text-[#F6F4EE]">Create</Link>
            <Link href="/compare" className="hover:text-[#F6F4EE]">Compare</Link>
            <Link href="/brands" className="hover:text-[#F6F4EE]">Brands</Link>
          </div>
          <span className="text-sm text-[#A8ABB5]">© 2026 Fitprint</span>
        </div>
      </footer>
    </div>
  );
}
