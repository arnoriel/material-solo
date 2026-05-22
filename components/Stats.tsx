import Image from 'next/image'

const stats = [
  { value: '500+', label: 'Pengiriman Selesai' },
  { value: '7', label: 'Kota Terlayani' },
  { value: '3+', label: 'Tahun Pengalaman' },
  { value: '24/7', label: 'Siap Dihubungi' },
]

const solutions = [
  'Fast respon WhatsApp',
  'Pengiriman area Solo Raya',
  'Armada dump truck siap jalan',
  'Bisa pengiriman rutin proyek',
  'Harga transparan',
  'Driver berpengalaman lapangan',
]

export default function Stats() {
  return (
    <section className="relative bg-navy overflow-hidden" id="layanan">
      {/* Background image with overlay */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1759579478320-366db89f647d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RHVtcCUyMHRydWNrJTIwbWF0ZXJpYWx8ZW58MHx8MHx8fDA%3D"
          alt="Dump truck material"
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Solusi Kami</span>
            </div>
            <h2 className="font-display font-black text-white uppercase leading-[0.92] text-[clamp(2.2rem,5.5vw,4.5rem)] tracking-tight">
              SOLUSI PENGIRIMAN MATERIAL SOLO RAYA YANG LEBIH CEPAT DAN JELAS
            </h2>
            <p className="mt-6 text-white/60 font-body text-base leading-relaxed">
              Kami membantu pengiriman berbagai kebutuhan material bangunan langsung
              ke lokasi proyek, rumah, toko, maupun lahan pembangunan dengan proses
              cepat dan komunikasi yang jelas.
            </p>

            {/* Solution bullets */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {solutions.map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="10" fill="none" stroke="white" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="text-white/80 font-body text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-white/10 p-8 hover:border-orange/40 transition-colors group"
              >
                <div className="font-display font-900 text-5xl md:text-6xl text-white group-hover:text-orange transition-colors leading-none">
                  {stat.value}
                </div>
                <div className="font-display font-600 text-white/40 text-xs tracking-widest uppercase mt-2 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
