import { fetchFromAPI } from "@lib/api";
import { ENDPOINTS } from "@lib/endpoints";
import ProkerContent from "@components/ProkerContent";

export default async function ProkerPage() {
  try {
    const endpoint = ENDPOINTS.proker || "/api/prokers";
    const res = await fetchFromAPI(`${endpoint}?populate=*`);
    const data = res.data || [];

    return <ProkerContent data={data} />;
  } catch (error) {
    console.error("Gagal memuat halaman proker:", error.message);

    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Terjadi kesalahan saat memuat data Program Kerja.
        </h1>
        <p className="mt-2 text-gray-600">Silakan coba beberapa saat lagi.</p>
      </main>
    );
  }
}
