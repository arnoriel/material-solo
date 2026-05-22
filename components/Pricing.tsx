const prices = [
  { material: 'Pasir Bangunan', price: 'Mulai Rp 300.000', note: 'Per ritasi' },
  { material: 'Batu Split', price: 'Mulai Rp 350.000', note: 'Per ritasi' },
  { material: 'Batu Sungai', price: 'Mulai Rp 400.000', note: 'Per ritasi' },
  { material: 'Tanah Urug', price: 'Menyesuaikan Lokasi', note: 'Tergantung jarak' },
  { material: 'Sirtu', price: 'Menyesuaikan Volume', note: 'Hubungi kami' },
]

const WA_LINK = `https://wa.me/6289681376410?text=Halo%2C%20saya%20ingin%20tanya%20harga%20material%20sesuai%20lokasi%20saya.`

export default function Pricing() {
  return (
    <section id="harga" className="bg-navy py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: header */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Estimasi Harga</span>
            </div>
            <h2 className="font-display font-black text-white uppercase leading-[0.92] text-[clamp(2rem,5vw,4rem)] tracking-tight">
              ESTIMASI HARGA MATERIAL &amp; PENGIRIMAN
            </h2>
            <p className="mt-6 text-white/60 font-body text-sm leading-relaxed max-w-md">
              Harga dapat berubah tergantung lokasi pengiriman, volume material, dan
              kondisi lapangan. Hubungi kami untuk mendapatkan estimasi harga yang
              akurat sesuai kebutuhan proyek Anda.
            </p>

            {/* CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-white font-display font-700 text-sm tracking-widest uppercase px-7 py-4 mt-8 transition-colors"
            >
              Tanyakan Harga Sesuai Lokasi
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>

            {/* Note cards */}
            <div className="mt-8 space-y-3">
              {[
                { icon: '📍', text: 'Harga bervariasi berdasarkan jarak dan lokasi pengiriman' },
                { icon: '📦', text: 'Volume material mempengaruhi total biaya pengiriman' },
                { icon: '📞', text: 'Konsultasi gratis via WhatsApp sebelum order' },
              ].map((note) => (
                <div key={note.text} className="flex items-start gap-3 text-white/50 text-xs font-body">
                  <span className="text-base">{note.icon}</span>
                  <span className="leading-relaxed pt-0.5">{note.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: price table */}
          <div>
            <table className="pricing-table w-full border-collapse">
              <thead>
                <tr>
                  <th className="font-display font-700 text-xs tracking-widest uppercase text-white/40 text-left py-3 px-4 border-b border-white/10">
                    Material
                  </th>
                  <th className="font-display font-700 text-xs tracking-widest uppercase text-white/40 text-left py-3 px-4 border-b border-white/10">
                    Harga Mulai
                  </th>
                  <th className="font-display font-700 text-xs tracking-widest uppercase text-white/40 text-left py-3 px-4 border-b border-white/10">
                    Keterangan
                  </th>
                </tr>
              </thead>
              <tbody>
                {prices.map((p, i) => (
                  <tr key={p.material} className={i % 2 === 0 ? 'bg-white/5' : ''}>
                    <td className="font-display font-700 text-white text-base uppercase tracking-tight py-4 px-4 border-b border-white/5">
                      {p.material}
                    </td>
                    <td className="font-display font-700 text-orange text-base py-4 px-4 border-b border-white/5">
                      {p.price}
                    </td>
                    <td className="font-body text-white/40 text-xs py-4 px-4 border-b border-white/5">
                      {p.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 bg-orange/10 border border-orange/20 p-5">
              <p className="font-display font-700 text-orange text-sm uppercase tracking-tight mb-1">
                HARGA TERBAIK DIJAMIN
              </p>
              <p className="text-white/60 font-body text-xs leading-relaxed">
                Kami berkomitmen memberikan harga yang wajar dan transparan. Tidak ada
                biaya tersembunyi. Harga final dikonfirmasi sebelum pengiriman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
