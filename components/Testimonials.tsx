const testimonials = [
  {
    name: 'Pak Rudi',
    role: 'Kontraktor · Sukoharjo',
    text: 'Alhamdulillah material cepat datang, proyek jadi lanjut tanpa nunggu lama. Armadanya juga bersih dan tepat waktu.',
    initial: 'R',
  },
  {
    name: 'Bu Sari',
    role: 'Pemilik Rumah · Solo',
    text: 'Driver responsif dan pengirimannya aman sampai lokasi. Pasir yang dikirim juga sesuai pesanan, tidak ada selisih.',
    initial: 'S',
  },
  {
    name: 'Mas Teguh',
    role: 'Pemborong · Klaten',
    text: 'Sudah langganan kirim pasir dan batu untuk proyek rumah. Harga konsisten dan tidak ada perubahan mendadak.',
    initial: 'T',
  },
  {
    name: 'Pak Budi',
    role: 'Developer · Karanganyar',
    text: 'Pesanan sesuai dan harga masih masuk akal. Koordinasi pengiriman ke beberapa titik proyek juga tidak ada masalah.',
    initial: 'B',
  },
]

export default function Testimonials() {
  return (
    <section id="testimoni" className="bg-white py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Kata Customer</span>
            </div>
            <h2 className="font-display font-black text-navy uppercase leading-[0.92] text-[clamp(2rem,5vw,4rem)] tracking-tight">
              TESTIMONI CUSTOMER
            </h2>
          </div>
          <p className="text-gray-400 font-body text-sm max-w-xs">
            Kepercayaan customer adalah prioritas utama kami dalam setiap pengiriman.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`service-card p-8 border ${
                i === 0
                  ? 'border-orange/30 bg-orange/5'
                  : 'border-gray-100 bg-white'
              }`}
            >
              {/* Quote mark */}
              <div className="font-display font-900 text-7xl text-navy/5 leading-none select-none mb-2">
                &ldquo;
              </div>
              <p className="text-navy/70 font-body text-base leading-relaxed mb-6 -mt-4">
                {t.text}
              </p>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
                <div className="w-10 h-10 bg-navy flex items-center justify-center font-display font-800 text-white text-lg flex-shrink-0">
                  {t.initial}
                </div>
                <div>
                  <div className="font-display font-700 text-navy text-sm uppercase tracking-tight">
                    {t.name}
                  </div>
                  <div className="font-body text-gray-400 text-xs mt-0.5">{t.role}</div>
                </div>
                {/* Stars */}
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <svg
                      key={si}
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#EA580C"
                      className="opacity-80"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 font-body text-sm italic">
            * Screenshot chat WhatsApp asli segera tersedia untuk meningkatkan kepercayaan.
          </p>
        </div>
      </div>
    </section>
  )
}
