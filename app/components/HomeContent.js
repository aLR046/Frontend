import HeroSection from "./HeroSection";
import BeritaCard from "./BeritaCard";
import Link from "next/link";
import { fetchFromAPI } from "@lib/api";

export default async function HomeContent() {
  // Ambil 3 berita terbaru
  let beritas = [];
  try {
    const data = await fetchFromAPI("/api/beritas?pagination[limit]=3&sort=tanggal_terbit:desc&populate=*");
    beritas = data?.data || [];
  } catch (error) {
    console.error("Gagal memuat berita:", error.message);
  }

  return (
    <main className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* === HERO SECTION === */}
      <HeroSection beritas={beritas} />

      {/* === PENGANTAR SINGKAT === */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center sm:text-left">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a3a67] dark:text-[#f6c000] mb-6">
          Menginspirasi Generasi Digital
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto sm:mx-0">
          Himpunan Mahasiswa Informatika (HIMA) Universitas Siber Asia adalah wadah yang
          mendukung pengembangan keterampilan, inovasi, dan kolaborasi mahasiswa di
          bidang teknologi informasi. Kami berkomitmen menciptakan lingkungan yang
          kreatif dan berdaya saing global.
        </p>
      </section>

      {/* === BERITA TERBARU === */}
      <section className="bg-white dark:bg-gray-800 py-16 rounded-t-3xl shadow-inner">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-[#0a3a67] dark:text-[#f6c000] mb-4 sm:mb-0">
              Berita & Publikasi Terbaru
            </h2>
            <Link
              href="/berita"
              className="text-[#0a3a67] dark:text-[#f6c000] font-semibold hover:underline"
            >
              Lihat Semua →
            </Link>
          </div>

          {beritas.length > 0 ? (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {beritas.map((item) => (
                <BeritaCard key={item.documentId} berita={item} />
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">
              Belum ada berita yang dipublikasikan.
            </p>
          )}
        </div>
      </section>

      {/* === QUOTE PENUTUP === */}
      <section className="bg-[#0a3a67] dark:bg-black text-white py-16 mt-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-4 text-[#f6c000]">
            “Informatika Berkarya, Inovatif, dan Kolaboratif”
          </h3>
          <p className="text-gray-200 max-w-3xl mx-auto leading-relaxed">
            HIMA Informatika UNSIA hadir untuk mengembangkan potensi mahasiswa dalam
            akademik, sosial, dan teknologi guna membentuk generasi Informatika yang
            unggul dan berdampak positif bagi masyarakat digital.
          </p>
        </div>
      </section>
    </main>
  );
}
