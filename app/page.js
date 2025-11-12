import HeroSection from "@components/HeroSection";
import BeritaCard from "@components/BeritaCard";
import Link from "next/link";
import { fetchFromAPI } from "@lib/api";

export default async function Home() {
  try {
    const json = await fetchFromAPI(
      "/api/beritas?pagination[limit]=3&sort=tanggal_terbit:desc&populate=*"
    );
    const beritas = json?.data || [];

    return (
      <main className="bg-gray-50 min-h-screen">
        <HeroSection />

        <section className="max-w-6xl mx-auto px-6 py-16 text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a3a67] mb-6">
            Menginspirasi Generasi Digital
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto sm:mx-0">
            Himpunan Mahasiswa Informatika (HIMA) Universitas Siber Asia adalah wadah
            yang mendukung pengembangan keterampilan, inovasi, dan kolaborasi mahasiswa
            di bidang teknologi informasi.
          </p>
        </section>

        <section className="bg-white py-16 rounded-t-3xl shadow-inner">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
              <h2 className="text-3xl font-bold text-[#0a3a67] mb-4 sm:mb-0">
                Berita & Publikasi Terbaru
              </h2>
              <Link href="/berita" className="text-[#0a3a67] font-semibold hover:underline">
                Lihat Semua →
              </Link>
            </div>

            {beritas.length > 0 ? (
              <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {beritas.map((item) => (
                  <BeritaCard key={item.documentId || item.id} berita={item} />
                ))}
              </ul>
            ) : (
              <p className="text-center text-gray-500">
                Belum ada berita yang dipublikasikan.
              </p>
            )}
          </div>
        </section>

        <section className="bg-[#0a3a67] text-white py-16 mt-16">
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
  } catch (error) {
    console.error("Error load homepage:", error);
    return (
      <main className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">Gagal memuat data</h1>
        <p>{error.message}</p>
      </main>
    );
  }
}
