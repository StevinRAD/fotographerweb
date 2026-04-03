'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollAnimator from './ScrollAnimator';

const testimonials = [
  {
    name: 'Anisa & Reza',
    role: 'Pasangan Pengantin',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    text: 'Surya Photography benar-benar menangkap setiap momen indah di pernikahan kami. Hasilnya luar biasa, melebihi ekspektasi kami. Sangat profesional dan sabar mengarahkan pose.',
    rating: 5,
  },
  {
    name: 'Budi Santoso',
    role: 'CEO, TechVenture',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    text: 'Untuk kebutuhan foto produk perusahaan kami, Surya Photography memberikan hasil yang sangat profesional. Detail produk tertangkap sempurna dengan pencahayaan yang artistik.',
    rating: 5,
  },
  {
    name: 'Maya Putri',
    role: 'Model & Influencer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    text: 'Sudah beberapa kali menggunakan jasa Surya Photography untuk foto portfolio. Selalu puas dengan hasilnya! Fotografernya kreatif dan tahu cara mengambil angle terbaik.',
    rating: 5,
  },
  {
    name: 'Dian & Andi',
    role: 'Pasangan Pengantin',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    text: 'Pre-wedding kami di Bali ditangani dengan sangat profesional. Setiap foto seperti karya seni. Tim yang ramah dan menyenangkan diajak bekerja sama. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Hendri Wijaya',
    role: 'Marketing Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    text: 'Kami mempercayakan dokumentasi acara tahunan perusahaan kepada Surya Photography. Hasilnya konsisten berkualitas tinggi dan selalu tepat waktu dalam pengiriman.',
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="#c9a96e"
          className="drop-shadow-sm"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationId: number;
    let scrollPos = 0;

    const scroll = () => {
      if (!isPaused && container) {
        scrollPos += 0.5;
        if (scrollPos >= container.scrollWidth / 2) {
          scrollPos = 0;
        }
        container.scrollLeft = scrollPos;
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  // Double the items for infinite scroll
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimoni" className="py-24 md:py-32 relative bg-[#0a0a18]">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a96e]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollAnimator className="text-center mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.5em] uppercase mb-4">
            Testimoni
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Apa Kata <span className="gold-text">Klien</span> Kami
          </h2>
          <p className="text-[#f5f0e8]/50 max-w-2xl mx-auto text-lg">
            Kepuasan klien adalah prioritas utama kami dalam setiap proyek
          </p>
        </ScrollAnimator>
      </div>

      {/* Scrolling Testimonials */}
      <ScrollAnimator>
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-6 overflow-hidden px-6 cursor-grab"
          style={{ scrollbarWidth: 'none' }}
        >
          {doubledTestimonials.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="testimonial-card rounded-2xl p-8 min-w-[360px] max-w-[400px] flex-shrink-0 hover:border-[#c9a96e]/20 transition-all duration-500"
            >
              {/* Quote Icon */}
              <div className="text-[#c9a96e]/20 mb-4">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <p className="text-[#f5f0e8]/70 leading-relaxed mb-6 text-sm">
                &ldquo;{t.text}&rdquo;
              </p>

              <StarRating count={t.rating} />

              <div className="flex items-center gap-4 mt-5 pt-5 border-t border-[#f5f0e8]/5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#c9a96e]/30"
                />
                <div>
                  <h4 className="text-[#f5f0e8] font-semibold text-sm">
                    {t.name}
                  </h4>
                  <p className="text-[#c9a96e] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollAnimator>
    </section>
  );
}
