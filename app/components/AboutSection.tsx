'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollAnimator from './ScrollAnimator';

const stats = [
  { value: 12, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 850, suffix: '+', label: 'Proyek Selesai' },
  { value: 200, suffix: '+', label: 'Klien Puas' },
  { value: 15, suffix: '', label: 'Penghargaan' },
];

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="gold-text text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-serif)' }}>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a96e]/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollAnimator className="text-center mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.5em] uppercase mb-4">
            Tentang Kami
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Cerita di Balik <span className="gold-text">Lensa</span>
          </h2>
          <div className="section-line mx-auto mt-4 animate-on-scroll" />
        </ScrollAnimator>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <ScrollAnimator variant="slide-left">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                  alt="Fotografer profesional sedang bekerja"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1e]/60 to-transparent" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-6 text-center">
                <span
                  className="gold-text text-3xl font-bold block"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  12+
                </span>
                <span className="text-[#f5f0e8]/60 text-sm">
                  Tahun Pengalaman
                </span>
              </div>
              {/* Decorative border */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-[#c9a96e]/30 rounded-tl-2xl" />
            </div>
          </ScrollAnimator>

          {/* Text Side */}
          <ScrollAnimator variant="slide-right">
            <div className="space-y-6">
              <h3
                className="text-2xl md:text-3xl font-bold text-[#f5f0e8]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Mengabadikan Keindahan dalam Setiap{' '}
                <span className="gold-text">Bidikan</span>
              </h3>
              <p className="text-[#f5f0e8]/60 leading-relaxed text-lg">
                Surya Photography adalah studio fotografi profesional yang berdedikasi 
                untuk menangkap momen-momen berharga Anda dengan sentuhan seni yang 
                unik. Dengan pengalaman lebih dari satu dekade, kami telah dipercaya 
                oleh ratusan klien untuk mengabadikan momen terpenting dalam hidup mereka.
              </p>
              <p className="text-[#f5f0e8]/60 leading-relaxed">
                Kami percaya bahwa setiap foto harus menceritakan sebuah kisah. Dengan 
                peralatan terkini dan mata artistik yang terlatih, kami mengubah momen 
                biasa menjadi kenangan yang luar biasa. Dari pernikahan yang megah hingga 
                potret keluarga yang intim, setiap sesi pemotretan ditangani dengan 
                perhatian dan dedikasi penuh.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  'Peralatan Premium',
                  'Editing Profesional',
                  'Konsep Kreatif',
                  'Pelayanan Terbaik',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#c9a96e]" />
                    <span className="text-[#f5f0e8]/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimator>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {stats.map((stat, i) => (
            <ScrollAnimator key={stat.label} delay={i * 150}>
              <div className="text-center glass-card rounded-2xl p-8">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <p className="text-[#f5f0e8]/50 text-sm mt-2 tracking-wider uppercase">
                  {stat.label}
                </p>
              </div>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}
