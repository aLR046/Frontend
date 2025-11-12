// app/lib/api.js
export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://miraculous-memory-747e4d76d1.strapiapp.com";

/**
 * Universal Fetch Wrapper untuk Strapi Cloud v5
 * - Auto retry (singular → plural)
 * - Auto throw error dengan pesan yang jelas
 * - Cache: no-store (selalu fetch terbaru)
 */
export async function fetchFromAPI(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  try {
    const res = await fetch(url, { cache: "no-store", ...options });

    // Jika gagal, coba cek versi plural endpoint (misalnya "/tentang" → "/tentangs")
    if (!res.ok) {
      const retryUrl = url.replace(/\/api\/([^/]+)$/, "/api/$1s");
      if (retryUrl !== url) {
        const retryRes = await fetch(retryUrl, { cache: "no-store", ...options });
        if (retryRes.ok) return retryRes.json();
      }
      throw new Error(`Gagal memuat data dari ${url}`);
    }

    return res.json();
  } catch (err) {
    console.error("Fetch error:", err.message);
    throw err;
  }
}
