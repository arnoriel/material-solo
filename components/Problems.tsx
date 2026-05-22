const problems = [
  'Pengiriman material molor',
  'Harga mendadak berubah',
  'Material tidak sesuai pesanan',
  'Driver sulit dihubungi',
  'Sulit cari armada siap jalan mendadak',
  'Proyek ikut tertunda karena material belum datang',
]

export default function Problems() {
  return (
    <section className="bg-navy py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Kenali Masalahnya</span>
            </div>
            <h2 className="font-display font-black text-white uppercase leading-[0.92] text-[clamp(2rem,5vw,4rem)] tracking-tight">
              KENDALA YANG SERING TERJADI SAAT CARI JASA PENGIRIMAN MATERIAL
            </h2>
            <p className="mt-6 text-white/60 font-body text-base leading-relaxed max-w-lg">
              Banyak proyek terhambat karena pengiriman material datang terlambat
              atau tidak sesuai kebutuhan. Tidak sedikit customer yang kesulitan
              mencari driver material yang komunikatif dan siap kirim kapan
              dibutuhkan.
            </p>
          </div>

          {/* Right: problem list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <div
                key={p}
                className="flex items-start gap-4 p-5 border border-white/10 hover:border-orange/40 transition-colors group"
              >
                <span className="font-display font-900 text-4xl text-white/10 group-hover:text-orange/20 transition-colors leading-none mt-0.5 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-body text-white/70 text-sm leading-snug pt-1">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
