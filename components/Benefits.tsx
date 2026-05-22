const benefits = [
  'Pengiriman lebih tepat waktu',
  'Komunikasi mudah dan jelas',
  'Cocok untuk proyek kecil maupun besar',
  'Bisa konsultasi kebutuhan material',
  'Pengiriman langsung ke lokasi',
  'Siap pengiriman area Solo Raya',
  'Driver memahami kondisi lapangan',
  'Proses pemesanan simpel via WhatsApp',
]

const useCases = [
  { label: 'Proyek Rumah', icon: '🏠' },
  { label: 'Renovasi Bangunan', icon: '🔨' },
  { label: 'Pembangunan Ruko', icon: '🏗️' },
  { label: 'Cor Jalan', icon: '🛣️' },
  { label: 'Urugan Tanah', icon: '⛏️' },
  { label: 'Proyek Harian', icon: '📦' },
]

export default function Benefits() {
  return (
    <section className="bg-gray-50 py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: benefits list */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Keunggulan Layanan</span>
            </div>
            <h2 className="font-display font-black text-navy uppercase leading-[0.92] text-[clamp(2rem,4.5vw,3.5rem)] tracking-tight mb-10">
              KENAPA BANYAK CUSTOMER MEMILIH LAYANAN KAMI
            </h2>

            <div className="space-y-3">
              {benefits.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-4 p-4 bg-white border border-gray-100 hover:border-orange/30 transition-colors group"
                >
                  <div className="w-6 h-6 bg-navy group-hover:bg-orange transition-colors flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="10" fill="none" stroke="white" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="font-body text-navy/80 text-sm font-500">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: use cases + visual */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Layanan Cocok Untuk</span>
            </div>
            <h3 className="font-display font-800 text-navy uppercase text-2xl tracking-tight mb-8">
              BERBAGAI JENIS PROYEK
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {useCases.map((uc) => (
                <div
                  key={uc.label}
                  className="flex items-center gap-4 p-5 bg-white border border-gray-100 hover:border-orange/30 transition-colors group cursor-default"
                >
                  <span className="text-2xl">{uc.icon}</span>
                  <span className="font-display font-700 text-navy text-sm uppercase tracking-tight group-hover:text-orange transition-colors">
                    {uc.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA card */}
            <div className="bg-navy p-8">
              <h4 className="font-display font-800 text-white uppercase text-2xl tracking-tight leading-tight mb-3">
                SIAP ORDER MATERIAL SEKARANG?
              </h4>
              <p className="text-white/60 font-body text-sm leading-relaxed mb-6">
                Langsung hubungi kami via WhatsApp. Proses cepat, harga transparan,
                material langsung antar ke lokasi.
              </p>
              <a
                href={`https://wa.me/6289681376410?text=Halo%2C%20saya%20ingin%20pesan%20material%20bangunan.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-white font-display font-700 text-sm tracking-widest uppercase px-6 py-3 transition-colors"
              >
                Pesan Sekarang
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
