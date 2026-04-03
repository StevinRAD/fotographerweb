'use client';

import ScrollAnimator from './ScrollAnimator';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: 'Pernikahan',
    description:
      'Dokumentasi pernikahan lengkap mulai dari pre-wedding, akad, hingga resepsi dengan gaya yang elegan dan romantis.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: 'Potret',
    description:
      'Foto potret profesional untuk keperluan personal, profil bisnis, atau media sosial dengan pencahayaan studio terbaik.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Komersial',
    description:
      'Fotografi produk, katalog, dan branding untuk kebutuhan bisnis Anda dengan kualitas tinggi dan konsep yang menarik.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    title: 'Acara',
    description:
      'Dokumentasi acara perusahaan, seminar, konser, dan event spesial lainnya dengan tim profesional dan berpengalaman.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" />
        <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z" />
        <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z" />
        <path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z" />
        <path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z" />
        <path d="M10 9.5C10 10.33 9.33 11 8.5 11h-5C2.67 11 2 10.33 2 9.5S2.67 8 3.5 8h5c.83 0 1.5.67 1.5 1.5z" />
        <path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z" />
      </svg>
    ),
    title: 'Produk',
    description:
      'Fotografi produk e-commerce, flat lay, dan katalog dengan setup studio profesional untuk meningkatkan penjualan.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: 'Landscape',
    description:
      'Fotografi pemandangan alam, arsitektur, dan urban dengan teknik advanced untuk hasil yang memukau dan dramatis.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  },
];

export default function ServicesSection() {
  return (
    <section id="layanan" className="py-24 md:py-32 relative bg-[#0a0a18]">
      {/* Background accents */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#c9a96e]/5 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#c9a96e]/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollAnimator className="text-center mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.5em] uppercase mb-4">
            Layanan Kami
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Bidang <span className="gold-text">Keahlian</span>
          </h2>
          <p className="text-[#f5f0e8]/50 max-w-2xl mx-auto text-lg">
            Kami menawarkan berbagai layanan fotografi profesional yang disesuaikan
            dengan kebutuhan setiap klien
          </p>
        </ScrollAnimator>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
          {services.map((service, i) => (
            <ScrollAnimator key={service.title} delay={i * 100}>
              <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer h-full">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1e] via-transparent to-transparent" />
                  {/* Icon */}
                  <div className="absolute bottom-4 left-6 w-14 h-14 rounded-xl bg-[#c9a96e]/20 backdrop-blur-sm flex items-center justify-center text-[#c9a96e] border border-[#c9a96e]/20 group-hover:bg-[#c9a96e] group-hover:text-[#0f0f1e] transition-all duration-500">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold text-[#f5f0e8] mb-3 group-hover:text-[#c9a96e] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-[#f5f0e8]/50 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  {/* Arrow */}
                  <div className="mt-4 flex items-center gap-2 text-[#c9a96e] text-sm font-medium opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    <span>Selengkapnya</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}
