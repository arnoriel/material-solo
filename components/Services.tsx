import Image from 'next/image'

const materials = [
  {
    name: 'Pasir Bangunan',
    desc: 'Cocok untuk kebutuhan cor, plester, pondasi, dan pembangunan rumah. Kualitas bersih dan grading sesuai standar konstruksi.',
    img: 'https://images.unsplash.com/photo-1694521788304-1d42378498da?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29uc3RydWN0aW9uJTIwc2FuZHxlbnwwfHwwfHx8MA%3D%3D',
    tag: 'Paling Diminati',
  },
  {
    name: 'Batu Sungai',
    desc: 'Digunakan untuk pondasi bangunan, talud, dan kebutuhan konstruksi lainnya. Ukuran bervariasi sesuai kebutuhan.',
    img: 'https://images.unsplash.com/photo-1692253060760-ea990a15d843?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxha2UlMjByb2NrfGVufDB8fDB8fHww',
    tag: null,
  },
  {
    name: 'Batu Split',
    desc: 'Material ideal untuk pengecoran dan proyek konstruksi. Ukuran seragam untuk hasil cor yang optimal dan kuat.',
    img: 'https://images.unsplash.com/photo-1620914695139-9507be60a425?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BsaXQlMjBzdG9uZXxlbnwwfHwwfHx8MA%3D%3D',
    tag: null,
  },
  {
    name: 'Tanah Urug',
    desc: 'Cocok untuk pemerataan lahan dan kebutuhan urugan proyek. Tersedia dalam volume kecil hingga besar sesuai kebutuhan.',
    img: 'https://images.unsplash.com/photo-1606811883055-0d24f05c8bcd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGxhbmQlMjBmb3IlMjBjb25zdHJ1Y3Rpb258ZW58MHx8MHx8fDA%3D',
    tag: null,
  },
  {
    name: 'Sirtu',
    desc: 'Campuran pasir dan batu untuk kebutuhan pembangunan jalan, urugan, dan proyek konstruksi skala besar.',
    img: 'https://images.unsplash.com/photo-1681880511033-b9582a379ce2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FuZCUyMGFuZCUyMHN0b25lJTIwZm9yJTIwY29uc3RydWN0aW9ufGVufDB8fDB8fHww',
    tag: null,
  },
  {
    name: 'Material Proyek',
    desc: 'Melayani pengiriman material proyek dalam jumlah kecil hingga besar. Cocok untuk kontraktor dan pemborong aktif.',
    img: 'https://images.unsplash.com/photo-1613744358026-dd879eba3a8a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHJvamVjdCUyMG1hdGVyaWFsc3xlbnwwfHwwfHx8MA%3D%3D',
    tag: 'Custom Order',
  },
]

export default function Services() {
  return (
    <section id="material" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="section-label text-orange tracking-[0.2em]">Material Tersedia</span>
            </div>
            <h2 className="font-display font-black text-navy uppercase leading-[0.92] text-[clamp(2rem,5vw,4rem)] tracking-tight">
              MATERIAL YANG SIAP KAMI KIRIM
            </h2>
          </div>
          <p className="text-gray-500 font-body text-sm max-w-xs leading-relaxed md:text-right">
            Semua material dikirim langsung ke lokasi menggunakan dump truck dan
            ditangani oleh driver berpengalaman.
          </p>
        </div>

        {/* Grid - matches 2 column with full-bleed images like reference "From Concept to Creation" */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((mat) => (
            <div
              key={mat.name}
              className="service-card group relative overflow-hidden border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={mat.img}
                  alt={mat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-all duration-300" />
                {mat.tag && (
                  <span className="absolute top-3 left-3 bg-orange text-white font-display font-700 text-xs tracking-widest uppercase px-3 py-1">
                    {mat.tag}
                  </span>
                )}
                {/* Arrow icon on hover */}
                <div className="absolute bottom-3 right-3 w-8 h-8 bg-orange flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-0.5 bg-orange" />
                  <span className="font-display font-700 text-orange text-xs tracking-widest uppercase">
                    Solo Raya
                  </span>
                </div>
                <h3 className="font-display font-800 text-navy text-xl uppercase tracking-tight leading-tight mb-2">
                  {mat.name}
                </h3>
                <p className="text-gray-500 font-body text-sm leading-relaxed">{mat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
