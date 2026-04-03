'use client';

import ScrollAnimator from './ScrollAnimator';

const plans = [
  {
    name: 'Basic',
    price: '2.5',
    unit: 'Juta',
    description: 'Cocok untuk sesi foto personal dan keluarga kecil',
    features: [
      '2 Jam Sesi Foto',
      '1 Lokasi',
      '30 Foto Edited',
      'File Digital HD',
      'Revisi 1x',
      'Konsultasi Konsep',
    ],
    notIncluded: [
      'Album Cetak Premium',
      'Video Highlight',
      'Drone Aerial Shot',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    price: '5.5',
    unit: 'Juta',
    description: 'Paket terlengkap untuk momen spesial Anda',
    features: [
      '5 Jam Sesi Foto',
      '3 Lokasi',
      '100 Foto Edited',
      'File Digital HD + RAW',
      'Album Cetak Premium',
      'Video Highlight 3 Menit',
      'Revisi Unlimited',
      'Konsultasi Konsep',
      '2 Fotografer',
    ],
    notIncluded: ['Drone Aerial Shot'],
    popular: true,
  },
  {
    name: 'Ultimate',
    price: '10',
    unit: 'Juta',
    description: 'Paket eksklusif dengan pelayanan VIP penuh',
    features: [
      'Full Day Coverage',
      'Unlimited Lokasi',
      '300+ Foto Edited',
      'File Digital 4K + RAW',
      'Album Cetak Premium (2)',
      'Video Cinematic 5 Menit',
      'Drone Aerial Shot',
      'Revisi Unlimited',
      'Konsultasi & Styling',
      '3 Fotografer + Videographer',
      'Same Day Edit Preview',
    ],
    notIncluded: [],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="harga" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-[#c9a96e]/5 rounded-full blur-[150px] -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollAnimator className="text-center mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.5em] uppercase mb-4">
            Paket Harga
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Investasi untuk <span className="gold-text">Kenangan</span>
          </h2>
          <p className="text-[#f5f0e8]/50 max-w-2xl mx-auto text-lg">
            Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket sudah
            termasuk editing profesional dan konsultasi konsep.
          </p>
        </ScrollAnimator>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <ScrollAnimator key={plan.name} delay={i * 150}>
              <div
                className={`relative rounded-3xl p-8 transition-all duration-500 h-full ${
                  plan.popular
                    ? 'glass-card border-[#c9a96e]/40 popular-glow scale-105 md:scale-110 z-10'
                    : 'glass-card'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 bg-gradient-to-r from-[#c9a96e] to-[#dfc99a] rounded-full text-[#0f0f1e] text-xs font-bold tracking-wider uppercase">
                    Paling Populer
                  </div>
                )}

                {/* Plan Name */}
                <h3
                  className="text-xl font-bold text-[#f5f0e8] mb-2"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {plan.name}
                </h3>
                <p className="text-[#f5f0e8]/40 text-sm mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-[#f5f0e8]/50 text-lg">Rp</span>
                  <span
                    className="gold-text text-5xl font-bold"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-[#f5f0e8]/50 text-lg">
                    {plan.unit}
                  </span>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#c9a96e]/10 flex items-center justify-center flex-shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="text-[#f5f0e8]/70 text-sm">{f}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <div key={f} className="flex items-center gap-3 opacity-40">
                      <div className="w-5 h-5 rounded-full bg-[#f5f0e8]/5 flex items-center justify-center flex-shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </div>
                      <span className="text-[#f5f0e8]/40 text-sm line-through">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <a
                  href="#kontak"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector('#kontak')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`block w-full text-center py-4 rounded-xl font-semibold text-sm tracking-wider uppercase transition-all duration-300 ${
                    plan.popular
                      ? 'shimmer-btn text-[#0f0f1e]'
                      : 'border border-[#f5f0e8]/10 text-[#f5f0e8] hover:border-[#c9a96e] hover:text-[#c9a96e]'
                  }`}
                >
                  Pilih Paket
                </a>
              </div>
            </ScrollAnimator>
          ))}
        </div>

        {/* Custom Package Note */}
        <ScrollAnimator className="text-center mt-12">
          <p className="text-[#f5f0e8]/40 text-sm">
            Butuh paket khusus?{' '}
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#kontak')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#c9a96e] hover:underline"
            >
              Hubungi kami
            </a>{' '}
            untuk konsultasi gratis dan penawaran custom.
          </p>
        </ScrollAnimator>
      </div>
    </section>
  );
}
