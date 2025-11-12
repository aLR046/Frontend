import { fetchFromAPI } from "@lib/api";
import { ENDPOINTS } from "@lib/endpoints";
import TentangContent from "@components/TentangContent";

export default async function TentangPage() {
  try {
    const json = await fetchFromAPI(`${ENDPOINTS.tentang}?populate=*`);
    const data = json?.data;

    if (!data) {
      return (
        <main className="p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-700">Data belum tersedia</h1>
        </main>
      );
    }

    return <TentangContent data={data} />;
  } catch (error) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Gagal memuat data Tentang</h1>
        <p className="text-gray-500 mt-2">{error.message}</p>
      </main>
    );
  }
}
