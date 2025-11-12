import { fetchFromAPI } from "@lib/api";
import { ENDPOINTS } from "@lib/endpoints";
import KontakContent from "@components/KontakContent";

export default async function KontakPage() {
  try {
    const json = await fetchFromAPI(`${ENDPOINTS.kontak}?populate=*`);
    const data = json?.data;

    if (!data) {
      return (
        <main className="p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-700">Data kontak belum tersedia</h1>
        </main>
      );
    }

    return <KontakContent data={data} />;
  } catch (error) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Gagal memuat data Kontak</h1>
        <p className="text-gray-500 mt-2">{error.message}</p>
      </main>
    );
  }
}
