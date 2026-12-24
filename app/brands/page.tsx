'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Globe, ArrowRight, TrendingDown, TrendingUp, Minus, Sparkles, Check } from 'lucide-react';
import Link from 'next/link';
import { allBrands, BrandProfile, ClothingCategory, categoryLabels, categoryEmojis, FilterGroupKey, brandsByCategoryGroup } from '@/lib/brandSizeCharts';
import TiltCard from '@/components/TiltCard';

const filterCategories: { id: FilterGroupKey; label: string }[] = [
  { id: 'all', label: 'All Brands (50)' },
  { id: 'popular', label: 'Popular' },
  { id: 'fashion', label: 'Global Fashion' },
  { id: 'indian-fashion', label: 'Indian Online Fashion' },
  { id: 'sports', label: 'Sports & Activewear' },
  { id: 'denim', label: 'Denim' },
  { id: 'luxury', label: 'Luxury / Premium' },
  { id: 'ethnic', label: 'Ethnic Wear' },
  { id: 'affordable', label: 'Affordable' },
];

import BrandAvatar from '@/components/BrandAvatar';
import PageHeader from '@/components/PageHeader';

function SizingBadge({ tendency }: { tendency: 'small' | 'true' | 'large' }) {
  const map = {
    small: { label: 'Runs Small', color: '#FF5C7A', icon: TrendingDown },
    true:  { label: 'True to Size', color: '#FF6B35', icon: Minus },
    large: { label: 'Runs Large', color: '#FF6B35', icon: TrendingUp },
  };
  const { label, color, icon: Icon } = map[tendency];
  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold"
      style={{ background: `${color}15`, border: `1px solid ${color}30`, color }}>
      <Icon className="w-3 h-3" /> {label}
    </div>
  );
}

function BrandCard({ brand, index }: { brand: BrandProfile; index: number }) {
  const supportedCategories = Object.keys(brand.categories) as ClothingCategory[];
  const tendency = supportedCategories.length > 0
    ? brand.categories[supportedCategories[0]]!.runsSizing
    : 'true';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
    >
      <TiltCard strength={8} className="h-full">
        <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-between cursor-default border-[rgba(246,244,238,0.12)] hover:border-[#2F5BFF]/50 bg-[#1D202C] transition-all group">

          {/* Top Brand Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              {/* Premium Brand Avatar PFP */}
              <BrandAvatar brand={brand} size="md" />

              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                brand.origin === 'indian'
                  ? 'bg-[#FF6B35]/15 text-[#FF6B35] border border-orange-500/30'
                  : 'bg-[#2F5BFF]/15 text-[#7C9BFF] border border-[#2F5BFF]/40'
              }`}>
                {brand.origin === 'indian' ? '🇮🇳 Indian' : `🌍 ${brand.country}`}
              </span>
            </div>

            <h3 className="font-display font-bold text-[#F6F4EE] text-lg leading-tight mb-1">{brand.name}</h3>
            <p className="text-[#A8ABB5] text-xs mb-3 font-mono capitalize">{brand.category}</p>

            <div className="mb-4">
              <SizingBadge tendency={tendency} />
            </div>

            <p className="text-[#A8ABB5] text-xs leading-relaxed line-clamp-2 mb-4">
              {brand.generalNote}
            </p>

            {/* Supported Apparel Types */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {supportedCategories.map(cat => (
                <span key={cat} className="text-[10px] px-2 py-0.5 rounded-md font-mono text-[#c9cbd4] bg-[#191C27] border border-[rgba(246,244,238,0.12)]">
                  {categoryEmojis[cat]} {categoryLabels[cat]}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Link */}
          <Link
            href={`/brands/${brand.id}`}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 bg-[#2F5BFF]/15 hover:bg-[#2F5BFF] border border-[#2F5BFF]/30 text-[#F6F4EE] group"
          >
            <span>View Size Chart & Fit</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>

        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function BrandsPage() {
  const [search, setSearch] = useState('');
  const [activeGroup, setActiveGroup] = useState<FilterGroupKey>('all');

  const filteredBrands = useMemo(() => {
    const groupList = brandsByCategoryGroup[activeGroup] || allBrands;
    return groupList.filter(brand => {
      const q = search.toLowerCase().trim();
      if (!q) return true;
      return (
        brand.name.toLowerCase().includes(q) ||
        brand.country.toLowerCase().includes(q) ||
        brand.category.toLowerCase().includes(q)
      );
    });
  }, [search, activeGroup]);

  return (
    <div className="page-shell">
      <div className="page-wrap">

        {/* ── HEADER ──────────────────────────────────────────────── */}
        <PageHeader eyebrow="Fit intelligence database" title="Your fit." highlight="Across every brand." sub="One FitPrint profile, with personalised size recommendations across the brands in our database." />

        {/* ── SEARCH & CATEGORY FILTERS ────────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }} className="mb-10 space-y-6">

          {/* Search bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8ABB5] pointer-events-none" />
            <input
              type="text"
              placeholder="Search your favourite brand (Nike, H&M, Roadster, Zara, Manyavar...)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-glass w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm bg-[#1D202C] border-[rgba(246,244,238,0.12)] focus:border-[#2F5BFF]"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#A8ABB5] hover:text-[#F6F4EE]">
                Clear
              </button>
            )}
          </div>

          {/* Category Pill Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {filterCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveGroup(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeGroup === cat.id
                    ? 'bg-[#FF6B35] text-[#12141C] border border-[#FF6B35]'
                    : 'bg-[#191C27] border border-[rgba(246,244,238,0.12)] text-[#c9cbd4] hover:text-[#F6F4EE] hover:border-[#F6F4EE]/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── RESULTS COUNT ───────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-[rgba(246,244,238,0.12)]">
          <p className="text-[#A8ABB5] text-xs font-mono">
            SHOWING <span className="text-[#F6F4EE] font-bold">{filteredBrands.length}</span> BRANDS IN DATABASE
          </p>
          {search && (
            <p className="text-[#A8ABB5] text-xs">Search query: "<span className="text-[#F6F4EE]">{search}</span>"</p>
          )}
        </div>

        {/* ── BRAND GRID ─────────────────────────────────────────── */}
        <AnimatePresence mode="popLayout">
          {filteredBrands.length > 0 ? (
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredBrands.map((brand, i) => (
                <BrandCard key={brand.id} brand={brand} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-display font-bold text-xl text-[#F6F4EE] mb-2">No brand matches found</h3>
              <p className="text-[#A8ABB5] text-sm mb-4">Try searching another brand name or clear search filters</p>
              <button onClick={() => { setSearch(''); setActiveGroup('all'); }} className="btn-primary text-xs px-5 py-2.5 rounded-xl font-bold" >
                Reset Brand Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── BOTTOM SCALE SECTION ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 text-center"
        >
          <TiltCard strength={5} className="inline-block w-full max-w-3xl">
            <div className="glass-card rounded-[20px] p-10 border-[#2F5BFF]/30 bg-[#2F5BFF]/10  ">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F5BFF]/20 text-[#2F5BFF] text-xs font-mono font-bold uppercase mb-4 border border-[#2F5BFF]/40">
                <Sparkles className="w-3.5 h-3.5" /> Brand Scaling Architecture
              </div>
              <h3 className="font-display font-bold text-3xl md:text-4xl text-[#F6F4EE] mb-3">
                Today, 50 Brands. Tomorrow, Every Wardrobe.
              </h3>
              <p className="text-[#A8ABB5] text-sm leading-relaxed mb-8 max-w-xl">
                FitPrint is built on a scalable fit intelligence engine. New brands integrate through structured size data and future API partnerships without changing a user's FitPrint.
              </p>

              {/* Animated scaling diagram */}
              <div className="flex items-center justify-center gap-3 sm:gap-6 font-mono text-xs font-bold text-[#F6F4EE]/80 flex-wrap">
                <span className="px-3 py-1.5 rounded-xl bg-[#191C27] border border-[rgba(246,244,238,0.12)]">USER</span>
                <span className="text-[#5c5f6e]">→</span>
                <span className="px-3 py-1.5 rounded-xl bg-blue-500/20 text-[#7C9BFF] border border-[#2F5BFF]/40">ONE FITPRINT</span>
                <span className="text-[#5c5f6e]">→</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#2F5BFF]/15 text-[#7C9BFF] border border-[#2F5BFF]/40">ENGINE</span>
                <span className="text-[#5c5f6e]">→</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#FF6B35]/15 text-[#FF6B35] border border-[#FF6B35]/40">73 BRANDS</span>
              </div>
            </div>
          </TiltCard>
        </motion.div>

      </div>
    </div>
  );
}
