import Image from 'next/image'

const docs = [
  {
    label: 'SEBELUM MATERIAL DATANG',
    sublabel: 'Kondisi Awal',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    tag: 'Before',
    tagColor: 'bg-gray-600',
  },
  {
    label: 'MATERIAL SUDAH DI LOKASI',
    sublabel: 'Proses Bongkar',
    img: 'https://images.unsplash.com/photo-1689596312367-39a4461504c1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGNvbnN0cnVjdGlvbiUyMG1hdGVyaWFsc3xlbnwwfHwwfHx8MA%3D%3D',
    tag: 'After',
    tagColor: 'bg-orange',
  },
  {
    label: 'ARMADA DUMP TRUCK',
    sublabel: 'Siap Jalan',
    img: 'https://images.unsplash.com/photo-1686945127938-0296f10937ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZHVtcCUyMHRydWNrfGVufDB8fDB8fHww',
    tag: 'Fleet',
    tagColor: 'bg-navy',
  },
]

export default function BeforeAfter() {
  return (
    <section className="bg-gray-50 py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-orange" />
            <span className="section-label text-orange tracking-[0.2em]">Dokumentasi</span>
          </div>
          <h2 className="font-display font-black text-navy uppercase leading-[0.92] text-[clamp(2rem,5vw,4rem)] tracking-tight">
            DOKUMENTASI PENGIRIMAN MATERIAL
          </h2>
        </div>

        {/* Photo grid - like the project gallery in reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {docs.map((doc) => (
            <div key={doc.label} className="group relative overflow-hidden">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={doc.img}
                  alt={doc.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/40 transition-colors duration-300" />

                {/* Tag bottom left */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`${doc.tagColor} font-display font-700 text-white text-xs tracking-widest uppercase px-2 py-0.5`}
                    >
                      {doc.tag}
                    </span>
                  </div>
                  <div className="font-display font-800 text-white text-lg uppercase tracking-tight leading-tight">
                    {doc.label}
                  </div>
                  <div className="font-body text-white/60 text-xs mt-0.5">{doc.sublabel}</div>
                </div>

                {/* Arrow */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-8 p-5 border border-orange/20 bg-orange/5">
          <p className="font-body text-gray-600 text-sm leading-relaxed">
            <span className="font-700 text-orange">Catatan:</span> Dokumentasi foto
            asli driver dan dump truck akan segera ditambahkan. Foto akan diperbarui
            secara berkala untuk meningkatkan kepercayaan dan transparansi layanan.
          </p>
        </div>
      </div>
    </section>
  )
}
