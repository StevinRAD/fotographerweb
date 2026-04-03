'use client';

import { useEffect, useState } from 'react';

const footerLinks = {
  layanan: [
    { label: 'Pernikahan', href: '#layanan' },
    { label: 'Potret', href: '#layanan' },
    { label: 'Komersial', href: '#layanan' },
    { label: 'Acara', href: '#layanan' },
    { label: 'Produk', href: '#layanan' },
    { label: 'Landscape', href: '#layanan' },
  ],
  navigasi: [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Tentang', href: '#tentang' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'Testimoni', href: '#testimoni' },
    { label: 'Harga', href: '#harga' },
    { label: 'Kontak', href: '#kontak' },
  ],
};

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-[#f5f0e8]/5 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full border-2 border-[#c9a96e] flex items-center justify-center">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c9a96e"
                    strokeWidth="2"
                  >
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>
                <div>
                  <span
                    className="text-sm font-bold tracking-[0.3em] text-[#f5f0e8] uppercase block"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Surya
                  </span>
                  <span className="text-[10px] tracking-[0.4em] text-[#c9a96e] uppercase">
                    Photography
                  </span>
                </div>
              </div>
              <p className="text-[#f5f0e8]/40 text-sm leading-relaxed mb-6">
                Studio fotografi profesional yang mengabadikan momen-momen
                berharga Anda dengan keindahan dan presisi.
              </p>

              {/* Social */}
              <div className="flex gap-3">
                {['Instagram', 'Facebook', 'YouTube', 'TikTok'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-9 h-9 rounded-lg bg-[#f5f0e8]/5 flex items-center justify-center text-[#f5f0e8]/40 hover:bg-[#c9a96e] hover:text-[#0f0f1e] transition-all duration-300"
                    title={s}
                  >
                    <span className="text-xs font-bold">
                      {s.charAt(0)}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Layanan Links */}
            <div>
              <h4 className="text-[#f5f0e8] font-semibold text-sm tracking-wider uppercase mb-6">
                Layanan
              </h4>
              <div className="space-y-3">
                {footerLinks.layanan.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="block text-[#f5f0e8]/40 text-sm hover:text-[#c9a96e] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigasi Links */}
            <div>
              <h4 className="text-[#f5f0e8] font-semibold text-sm tracking-wider uppercase mb-6">
                Navigasi
              </h4>
              <div className="space-y-3">
                {footerLinks.navigasi.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="block text-[#f5f0e8]/40 text-sm hover:text-[#c9a96e] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Kontak Info */}
            <div>
              <h4 className="text-[#f5f0e8] font-semibold text-sm tracking-wider uppercase mb-6">
                Hubungi Kami
              </h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c9a96e"
                    strokeWidth="1.5"
                    className="mt-0.5 flex-shrink-0"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="text-[#f5f0e8]/40">
                    Jl. Fotografi No. 88
                    <br />
                    Jakarta Selatan, 12345
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c9a96e"
                    strokeWidth="1.5"
                    className="flex-shrink-0"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="text-[#f5f0e8]/40">
                    +62 812-3456-7890
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c9a96e"
                    strokeWidth="1.5"
                    className="flex-shrink-0"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span className="text-[#f5f0e8]/40">
                    info@suryaphotography.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#f5f0e8]/5">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#f5f0e8]/30 text-sm">
              © {new Date().getFullYear()} Surya Photography. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-[#f5f0e8]/30 hover:text-[#c9a96e] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[#f5f0e8]/30 hover:text-[#c9a96e] transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`back-to-top ${showTopBtn ? 'show' : ''}`}
        aria-label="Back to top"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}
