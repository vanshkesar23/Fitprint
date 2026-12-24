'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, LogOut, User, ChevronDown } from 'lucide-react';
import { useFitPrint } from '@/lib/context';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Create', href: '/create' },
  { label: 'Compare', href: '/compare' },
  { label: 'Brands', href: '/brands' },
  { label: 'How it works', href: '/#how-it-works' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const rawPathname = usePathname() || '/';
  const pathname = rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') : rawPathname;
  const router = useRouter();
  const { user, logout } = useFitPrint();

  useEffect(() => setMobileOpen(false), [pathname]);

  function handleLogout() {
    logout();
    setUserMenuOpen(false);
    router.push('/auth');
  }

  if (pathname === '/auth') return null;

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : href !== '/#how-it-works' && pathname.startsWith(href);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#12141C]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-display font-bold text-xl tracking-tight text-[#F6F4EE]">
          Fitprint<span className="text-[#C6F432]">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href) ? 'text-[#C6F432]' : 'text-[#A8ABB5] hover:text-[#F6F4EE]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(v => !v)}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full border border-white/15 hover:border-[#C6F432]/60 transition-colors cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-[#C6F432] flex items-center justify-center text-xs font-bold text-[#12141C]">
                  {user.name[0]?.toUpperCase() || 'U'}
                </span>
                <span className="text-sm font-semibold text-[#F6F4EE]">{user.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#A8ABB5]" />
              </button>
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl p-2 z-50 bg-[#191C27] border border-white/10 shadow-2xl">
                    <div className="px-3 py-2 border-b border-white/10 mb-1">
                      <div className="text-sm font-semibold text-[#F6F4EE]">{user.name}</div>
                      <div className="text-xs text-[#A8ABB5]">{user.email || user.fitprintId}</div>
                    </div>
                    <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#F6F4EE] hover:bg-[#1D202C]">
                      <User className="w-4 h-4 text-[#C6F432]" /> Profile
                    </Link>
                    <Link href="/dashboard" onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#F6F4EE] hover:bg-[#1D202C]">
                      <span className="w-4 h-4 rounded-full bg-[#C6F432] inline-block" /> My Fitprint
                    </Link>
                    <button onClick={handleLogout}
                      className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-950/40 cursor-pointer">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link href="/auth" className="btn-primary px-5 py-2.5">
              Get started
            </Link>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-full border border-white/15 text-[#F6F4EE] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#12141C] px-5 py-4 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-base font-medium ${
                isActive(link.href) ? 'text-[#C6F432]' : 'text-[#F6F4EE]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3">
            {user ? (
              <button onClick={() => { handleLogout(); setMobileOpen(false); }}
                className="btn-ghost w-full px-5 py-3 text-red-400">
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            ) : (
              <Link href="/auth" onClick={() => setMobileOpen(false)} className="btn-primary w-full px-5 py-3">
                Get started
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
