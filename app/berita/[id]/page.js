import { fetchFromAPI } from "@lib/api";
import BeritaContent from "@components/BeritaContent";

export default async function BeritaDetail({ params }) {
  const { id } = await params;

  try {
    const json = await fetchFromAPI(`/api/beritas/${id}?populate=*`);
    const data = json?.data;

    if (!data) {
      return (
        <main className="p-10 text-center">
          <h1 className="text-2xl font-bold text-red-600">Berita tidak ditemukan</h1>
        </main>
      );
    }

    return <BeritaContent data={data} />;
  } catch (error) {
    console.error("Fetch error:", error);
    return (
      <main className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">Gagal memuat berita</h1>
        <p className="text-gray-500 mt-2">{error.message}</p>
      </main>
    );
  }
}
