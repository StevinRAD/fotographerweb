'use client';

import { useState } from 'react';
import ScrollAnimator from './ScrollAnimator';

const contactInfo = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: 'Telepon / WhatsApp',
    value: '+62 812-3456-7890',
    href: 'https://wa.me/6281234567890',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Email',
    value: 'info@suryaphotography.com',
    href: 'mailto:info@suryaphotography.com',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Alamat Studio',
    value: 'Jl. Fotografi No. 88, Jakarta',
    href: '#',
  },
];

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/suryaphotography',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/suryaphotography',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/suryaphotography',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@suryaphotography',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.28 0 .55.04.81.11v-3.5a6.37 6.37 0 0 0-.81-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.79a8.24 8.24 0 0 0 4.83 1.54V6.88a4.84 4.84 0 0 1-1.07-.19z" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const waMessage = `Halo Surya Photography!%0A%0ANama: ${formData.name}%0AEmail: ${formData.email}%0ASubjek: ${formData.subject}%0APesan: ${formData.message}`;
    window.open(`https://wa.me/6281234567890?text=${waMessage}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="kontak" className="py-24 md:py-32 relative bg-[#0a0a18]">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#c9a96e]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollAnimator className="text-center mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.5em] uppercase mb-4">
            Kontak
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Mari <span className="gold-text">Berkolaborasi</span>
          </h2>
          <p className="text-[#f5f0e8]/50 max-w-2xl mx-auto text-lg">
            Ceritakan ide dan kebutuhan Anda, kami siap membantu mewujudkan
            visi fotografi Anda
          </p>
        </ScrollAnimator>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <ScrollAnimator variant="slide-left" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 md:p-10 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[#f5f0e8]/60 text-sm mb-2 block">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="text-[#f5f0e8]/60 text-sm mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@email.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#f5f0e8]/60 text-sm mb-2 block">
                  Subjek
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="form-input appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-[#0f0f1e]">
                    Pilih layanan yang diminati
                  </option>
                  <option value="Pernikahan" className="bg-[#0f0f1e]">
                    Fotografi Pernikahan
                  </option>
                  <option value="Potret" className="bg-[#0f0f1e]">
                    Potret Profesional
                  </option>
                  <option value="Komersial" className="bg-[#0f0f1e]">
                    Fotografi Komersial
                  </option>
                  <option value="Acara" className="bg-[#0f0f1e]">
                    Dokumentasi Acara
                  </option>
                  <option value="Produk" className="bg-[#0f0f1e]">
                    Fotografi Produk
                  </option>
                  <option value="Lainnya" className="bg-[#0f0f1e]">
                    Lainnya
                  </option>
                </select>
              </div>

              <div>
                <label className="text-[#f5f0e8]/60 text-sm mb-2 block">
                  Pesan
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Ceritakan kebutuhan fotografi Anda..."
                  className="form-input resize-none"
                />
              </div>

              <button
                type="submit"
                className="shimmer-btn w-full py-4 rounded-xl text-[#0f0f1e] font-semibold tracking-wider uppercase text-sm"
              >
                {submitted ? '✓ Pesan Terkirim!' : 'Kirim Pesan via WhatsApp'}
              </button>
            </form>
          </ScrollAnimator>

          {/* Contact Info */}
          <ScrollAnimator variant="slide-right" className="lg:col-span-2">
            <div className="space-y-8">
              {/* Info Cards */}
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-6 flex items-start gap-4 group block"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center text-[#c9a96e] flex-shrink-0 group-hover:bg-[#c9a96e] group-hover:text-[#0f0f1e] transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-[#f5f0e8]/40 text-xs tracking-wider uppercase mb-1">
                      {info.label}
                    </p>
                    <p className="text-[#f5f0e8] font-medium group-hover:text-[#c9a96e] transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}

              {/* Social Links */}
              <div className="glass-card rounded-2xl p-6">
                <p className="text-[#f5f0e8]/40 text-xs tracking-wider uppercase mb-4">
                  Ikuti Kami
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-[#f5f0e8]/5 flex items-center justify-center text-[#f5f0e8]/60 hover:bg-[#c9a96e] hover:text-[#0f0f1e] transition-all duration-300"
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Working Hours */}
              <div className="glass-card rounded-2xl p-6">
                <p className="text-[#f5f0e8]/40 text-xs tracking-wider uppercase mb-4">
                  Jam Operasional
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#f5f0e8]/60">Senin - Jumat</span>
                    <span className="text-[#c9a96e]">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#f5f0e8]/60">Sabtu</span>
                    <span className="text-[#c9a96e]">10:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#f5f0e8]/60">Minggu</span>
                    <span className="text-[#f5f0e8]/40">Dengan Perjanjian</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
