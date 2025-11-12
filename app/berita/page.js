import { fetchFromAPI } from "@lib/api";
import { ENDPOINTS } from "@lib/endpoints";
import BeritaCard from "@components/BeritaCard";

export default async function BeritaPage() {
  try {
    const json = await fetchFromAPI(`${ENDPOINTS.berita}?populate=*&sort=tanggal_terbit:desc`);
    const data = json?.data || [];

    if (!data.length) {
      return (
        <main className="max-w-5xl mx-auto p-8 text-center">
          <h1 className="text-3xl font-bold text-blue-700">Belum ada berita</h1>
        </main>
      );
    }

    return (
      <main className="max-w-6xl mx-auto p-8">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-8 text-center">
          Publikasi & Berita
        </h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((berita) => (
            <BeritaCard key={berita.id} berita={berita} />
          ))}
        </div>
      </main>
    );
  } catch (error) {
    console.error("Gagal memuat berita:", error);
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Gagal memuat data berita</h1>
        <p className="text-gray-500 mt-2">{error.message}</p>
      </main>
    );
  }
}
