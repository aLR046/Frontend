"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection({ beritas = [] }) {
  return (
    <section
      className="relative overflow-hidden 
      bg-gradient-to-br from-[#0a3a67] via-[#103d6b] to-[#08294e]
      text-white py-20 sm:py-28 rounded-3xl shadow-lg mt-8"
    >
      {/* === Background Glow === */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(246,192,0,0.25),transparent_70%)]" />

      {/* === Konten Utama === */}
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        {/* === Teks Sambutan === */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center md:text-left flex-1"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Selamat Datang di{" "}
            <span className="text-[#f6c000]">HIMATIKA Universitas Siber Asia</span>
          </h1>

          <p className="text-lg text-gray-200 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
            HIMATIKA adalah Wadah Aspirasi, Inovasi, dan Kreasi Mahasiswa Informatika untuk
            Mencetak Pemimpin Teknologi Masa Depan. HIMATIKA juga adalah Rumah bagi
            Mahasiswa Informatika. Maka dari itu, mari kita Bersinergi, Belajar, dan Bertumbuh
            Bersama dalam Naungan Himpunan Mahasiswa Informatika Universitas Siber Asia.
          </p>

          {/* === Tombol Aksi === */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/berita"
              className="border-2 border-[#f6c000] text-white font-semibold px-6 py-3 rounded-full
              hover:bg-[#f6c000]/20 hover:scale-105 active:scale-95 transition duration-300"
            >
              Lihat Publikasi
            </Link>

            <Link
              href="/kontak"
              className="border-2 border-[#f6c000] text-white font-semibold px-6 py-3 rounded-full
              hover:bg-[#f6c000]/20 hover:scale-105 active:scale-95 transition duration-300"
            >
              Hubungi Kami
            </Link>
          </div>
        </motion.div>

        {/* === Gambar Dekoratif / Ilustrasi === */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <img
            src="/hero-hima.png"
            alt="Mahasiswa Informatika"
            className="w-[260px] sm:w-[340px] md:w-[420px] lg:w-[480px] object-contain drop-shadow-2xl"
          />
        </motion.div>
      </div>

      {/* === Slider Berita Terbaru === */}
      {beritas.length > 0 && (
        <div className="relative max-w-6xl mx-auto px-6 mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-[#f6c000]">
            Berita Terbaru
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beritas.map((item, i) => {
              const gambar =
                item?.gambar?.[0]?.url ||
                "https://miraculous-memory-747e4d76d1.media.strapiapp.com/pngtree_no_image_available_icon_flatvector_illustration_thumbnail_graphic_illustration_vector_png_image_12323920_aef372f812.png";

              return (
                <motion.div
                  key={item.documentId}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:bg-white/20 transition-all group"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={gambar}
                      alt={item.judul}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-[#f6c000] mb-2 line-clamp-2">
                      {item.judul}
                    </h3>
                    <p className="text-sm text-gray-200 mb-3 line-clamp-3">
                      {item.penulis || "Anonim"} –{" "}
                      {new Date(item.tanggal_terbit).toLocaleDateString("id-ID")}
                    </p>
                    <Link
                      href={`/berita/${item.documentId}`}
                      className="text-sm font-semibold text-[#f6c000] hover:underline"
                    >
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* === Bottom Wave === */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-[60px] fill-[#f6c000]"
        >
          <path d="M0,0V46.29c47.29,22,104.06,29,158,17.39C230.32,52.7,284.38,20.42,339,9.36c54.6-11,107.38,6.12,158,24.89,50.62,18.76,99.43,39.36,151,44.18,51.54,4.83,107.16-6.11,158-24.89,50.84-18.77,95.77-45.39,146-49.84C1002.28-1.84,1057,15.53,1112,28.06c55,12.52,109.52,19.33,168,10.34V0Z"></path>
        </svg>
      </div>
    </section>
  );
}
