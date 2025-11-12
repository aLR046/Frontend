import { fetchFromAPI } from "@lib/api";
import { ENDPOINTS } from "@lib/endpoints";
import KetuaHero from "@components/KetuaHero";
import PengurusCard from "@components/PengurusCard";

export default async function PengurusPage() {
  try {
    const json = await fetchFromAPI(`${ENDPOINTS.pengurus}?populate=*&sort=urutan:asc`);
    const pengurus = json?.data || [];

    if (!pengurus.length) {
      return (
        <main className="p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-700">Belum ada data pengurus</h1>
        </main>
      );
    }

    const ketua = pengurus.find((p) => p.jabatan === "Ketua");
    const lainnya = pengurus.filter((p) => p.jabatan !== "Ketua");

    return (
      <main className="max-w-6xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-blue-700 mb-10 text-center">
          Struktur Pengurus HIMA Informatika {ketua?.periode || ""}
        </h1>

        {ketua && <KetuaHero ketua={ketua} />}

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Pengurus Lainnya</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {lainnya.map((item) => (
            <PengurusCard key={item.id} item={item} />
          ))}
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Gagal memuat data pengurus</h1>
        <p className="text-gray-500 mt-2">{error.message}</p>
      </main>
    );
  }
}
