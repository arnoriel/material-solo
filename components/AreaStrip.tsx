const areas = ['Solo', 'Sukoharjo', 'Karanganyar', 'Klaten', 'Boyolali', 'Wonogiri', 'Sragen']

export default function AreaStrip() {
  return (
    <section className="bg-white border-b border-gray-100 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="section-label text-gray-400 tracking-[0.2em] mb-4">
          Layanan pengiriman material meliputi
        </p>
        <h2 className="font-display font-black text-navy text-[clamp(1.8rem,5vw,3.5rem)] uppercase leading-tight tracking-tight">
          <span className="text-orange">Solo Raya</span> &amp; Sekitarnya
        </h2>
        <p className="mt-4 text-gray-500 font-body text-base max-w-xl mx-auto leading-relaxed">
          Dari pusat kota hingga pinggiran, armada dump truck kami siap menjangkau
          lokasi proyek Anda dengan tepat waktu dan material yang sesuai pesanan.
        </p>

        {/* Area pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {areas.map((area) => (
            <span
              key={area}
              className="font-display font-700 text-sm tracking-widest uppercase px-4 py-2 border-2 border-navy/10 text-navy hover:border-orange hover:text-orange transition-colors cursor-default"
            >
              {area}
            </span>
          ))}
        </div>

        {/* Service cards - like the 3-column layout in reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            {
              icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              ),
              title: 'Pengiriman Material Bangunan',
              desc: 'Pasir, batu split, batu sungai, tanah urug, sirtu — siap antar langsung ke lokasi proyek atau rumah Anda.',
            },
            {
              icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                </svg>
              ),
              title: 'Proyek Konstruksi & Renovasi',
              desc: 'Melayani kebutuhan material untuk pembangunan rumah, ruko, cor jalan, dan urugan lahan skala kecil hingga besar.',
            },
            {
              icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
              ),
              title: 'Konsultasi & Estimasi Kebutuhan',
              desc: 'Tidak yakin berapa kubikasi yang dibutuhkan? Tim kami siap bantu hitung kebutuhan material sesuai ukuran proyek Anda.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="service-card text-left p-8 border border-gray-100 hover:border-orange/20 bg-white"
            >
              <div className="text-navy/30 mb-5">{card.icon}</div>
              <h3 className="font-display font-800 text-navy text-xl uppercase tracking-tight leading-tight mb-3">
                {card.title}
              </h3>
              <p className="text-gray-500 font-body text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-8">
          <a
            href="#material"
            className="inline-flex items-center gap-2 font-display font-700 text-sm tracking-widest uppercase text-navy border-b-2 border-orange pb-0.5 hover:text-orange transition-colors"
          >
            Lihat Semua Material
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
