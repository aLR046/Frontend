import { fetchFromAPI } from "@lib/api";
import BeritaCard from "@components/BeritaCard";

export default async function KategoriPage({ params }) {
  const { slug } = await params;

  try {
    const json = await fetchFromAPI(
      `/api/beritas?filters[kategori][slug][$eq]=${slug}&populate=*`
    );
    const data = json?.data || [];

    if (!data.length) {
      return (
        <main className="p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-700">Belum ada berita di kategori ini</h1>
        </main>
      );
    }

    return (
      <main className="max-w-6xl mx-auto p-8">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-8 text-center">
          Kategori: {slug.replace(/-/g, " ").toUpperCase()}
        </h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((berita) => (
            <BeritaCard key={berita.id} berita={berita} />
          ))}
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Gagal memuat berita untuk kategori ini
        </h1>
        <p className="text-gray-500 mt-2">{error.message}</p>
      </main>
    );
  }
}
