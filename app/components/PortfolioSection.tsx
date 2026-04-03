'use client';

import { useState } from 'react';
import ScrollAnimator from './ScrollAnimator';

const categories = ['Semua', 'Pernikahan', 'Potret', 'Komersial', 'Landscape', 'Acara'];

const portfolioItems = [
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    title: 'Pernikahan Romantis',
    category: 'Pernikahan',
    span: 'col-span-1 row-span-1 md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
    title: 'Potret Elegan',
    category: 'Potret',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    title: 'Produk Premium',
    category: 'Komersial',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    title: 'Gunung Megah',
    category: 'Landscape',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    title: 'Konferensi Besar',
    category: 'Acara',
    span: 'col-span-1 row-span-1 md:col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
    title: 'Potret Natural',
    category: 'Potret',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80',
    title: 'Sunset Wedding',
    category: 'Pernikahan',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    title: 'Fashion Editorial',
    category: 'Komersial',
    span: 'col-span-1 row-span-1 md:col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80',
    title: 'Keindahan Alam',
    category: 'Landscape',
    span: 'col-span-1 row-span-1',
  },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredItems =
    activeCategory === 'Semua'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portofolio" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#c9a96e]/5 rounded-full blur-[150px] -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollAnimator className="text-center mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.5em] uppercase mb-4">
            Portofolio
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Karya <span className="gold-text">Terbaik</span> Kami
          </h2>
          <p className="text-[#f5f0e8]/50 max-w-2xl mx-auto text-lg">
            Koleksi foto pilihan dari berbagai sesi pemotretan yang telah kami lakukan
          </p>
        </ScrollAnimator>

        {/* Category Filter */}
        <ScrollAnimator className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm tracking-wider uppercase transition-all duration-400 ${
                activeCategory === cat
                  ? 'bg-[#c9a96e] text-[#0f0f1e] font-semibold shadow-lg shadow-[#c9a96e]/20'
                  : 'bg-transparent border border-[#f5f0e8]/10 text-[#f5f0e8]/60 hover:border-[#c9a96e]/50 hover:text-[#c9a96e]'
              }`}
            >
              {cat}
            </button>
          ))}
        </ScrollAnimator>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px] stagger-children">
          {filteredItems.map((item, i) => (
            <ScrollAnimator
              key={item.title + activeCategory}
              delay={i * 80}
              variant="scale"
              className={`${item.span}`}
            >
              <div className="img-hover-zoom relative rounded-2xl h-full cursor-pointer group">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="portfolio-overlay rounded-2xl">
                  <div>
                    <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase">
                      {item.category}
                    </span>
                    <h4
                      className="text-[#f5f0e8] text-lg font-bold mt-1"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {item.title}
                    </h4>
                  </div>
                </div>
                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#c9a96e]/0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-[#c9a96e]/20 backdrop-blur-sm transition-all duration-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </div>
              </div>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}
