'use client';

import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#harga', label: 'Harga' },
  { href: '#kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'navbar-blur bg-[#0f0f1e]/80 shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#beranda');
          }}
          className="flex items-center gap-3 group"
        >
          {/* Camera Icon */}
          <div className="w-10 h-10 rounded-full border-2 border-[#c9a96e] flex items-center justify-center group-hover:bg-[#c9a96e] transition-all duration-300">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[#c9a96e] group-hover:text-[#0f0f1e] transition-colors duration-300"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.3em] text-[#f5f0e8] uppercase" style={{ fontFamily: 'var(--font-serif)' }}>
              Surya
            </span>
            <span className="text-[10px] tracking-[0.4em] text-[#c9a96e] uppercase">
              Photography
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`relative px-4 py-2 text-sm tracking-wider uppercase transition-all duration-300 ${
                activeSection === link.href.slice(1)
                  ? 'text-[#c9a96e]'
                  : 'text-[#f5f0e8]/70 hover:text-[#f5f0e8]'
              }`}
            >
              {link.label}
              {activeSection === link.href.slice(1) && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#c9a96e] rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* CTA Button Desktop */}
        <a
          href="#kontak"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#kontak');
          }}
          className="hidden lg:block shimmer-btn px-6 py-2.5 rounded-full text-sm font-semibold text-[#0f0f1e] tracking-wider uppercase"
        >
          Booking
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${
              mobileOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${
              mobileOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${
              mobileOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-[#0f0f1e]/98 navbar-blur transition-all duration-500 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`text-2xl tracking-[0.3em] uppercase transition-all duration-300 ${
                activeSection === link.href.slice(1)
                  ? 'text-[#c9a96e]'
                  : 'text-[#f5f0e8]/60 hover:text-[#f5f0e8]'
              }`}
              style={{
                fontFamily: 'var(--font-serif)',
                transitionDelay: mobileOpen ? `${i * 80}ms` : '0ms',
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: mobileOpen ? 1 : 0,
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#kontak');
            }}
            className="mt-4 shimmer-btn px-8 py-3 rounded-full text-sm font-semibold text-[#0f0f1e] tracking-wider uppercase"
          >
            Booking Sekarang
          </a>
        </div>
      </div>
    </nav>
  );
}
