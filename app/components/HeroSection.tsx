'use client';

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80)',
        }}
      />

      {/* Gradient Overlay */}
      <div className="hero-gradient absolute inset-0" />

      {/* Animated Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              width: `${8 + i * 6}px`,
              height: `${8 + i * 6}px`,
              top: `${15 + i * 14}%`,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${5 + i * 1.5}s`,
            }}
          />
        ))}
      </div>

      {/* Decorative Ring */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full border border-[#c9a96e]/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animation: 'rotateSlow 60s linear infinite' }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full border border-[#c9a96e]/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animation: 'rotateSlow 40s linear infinite reverse' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Subtitle */}
        <p
          className={`text-[#c9a96e] text-sm md:text-base tracking-[0.5em] uppercase mb-6 transition-all duration-1000 ${
            loaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          ● Profesional Fotografi
        </p>

        {/* Main Title */}
        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 transition-all duration-1000 ${
            loaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{
            fontFamily: 'var(--font-serif)',
            transitionDelay: '500ms',
          }}
        >
          <span className="text-[#f5f0e8]">Abadikan</span>
          <br />
          <span className="gold-text">Momen Berharga</span>
          <br />
          <span className="text-[#f5f0e8]">Anda</span>
        </h1>

        {/* Description */}
        <p
          className={`text-[#f5f0e8]/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-1000 ${
            loaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '700ms' }}
        >
          Kami menangkap setiap detail dengan keindahan dan presisi.
          Dari momen pernikahan hingga potret profesional — setiap
          foto menceritakan kisah Anda.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${
            loaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '900ms' }}
        >
          <a
            href="#portofolio"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector('#portofolio')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="shimmer-btn px-10 py-4 rounded-full text-[#0f0f1e] font-semibold text-base tracking-wider uppercase"
          >
            Lihat Karya Kami
          </a>
          <a
            href="#kontak"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector('#kontak')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-10 py-4 rounded-full border border-[#f5f0e8]/20 text-[#f5f0e8] font-semibold text-base tracking-wider uppercase hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all duration-300"
          >
            Hubungi Kami
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#f5f0e8]/40 text-xs tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-12 relative overflow-hidden">
          <div
            className="w-full h-full bg-[#c9a96e]"
            style={{ animation: 'scrollDown 2s ease-in-out infinite' }}
          />
        </div>
      </div>
    </section>
  );
}
