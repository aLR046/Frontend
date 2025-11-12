/**
 * 🧠 Skrip Otomatis untuk memperbaiki pemanggilan fetch di proyek Next.js (Strapi)
 * Struktur folder disesuaikan untuk proyek HIMA UNSIA
 * -----------------------------------------------------
 * 📁 Tempatkan di root folder frontend (mis. /mnt/DataApps/hima-website/hima-frontends)
 * Jalankan dengan perintah:  node fix-fetch.js
 */

import fs from "fs";
import path from "path";

const ROOT_DIR = "./app";

function walkAndFix(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walkAndFix(fullPath);
      continue;
    }

    if (!entry.isFile() || !fullPath.endsWith(".js")) continue;

    let code = fs.readFileSync(fullPath, "utf8");
    const originalCode = code;

    // === 1️⃣ Tambahkan import helper jika belum ada ===
    if (!code.includes("fetchFromAPI")) {
      const importPath = fullPath.includes("/components/")
        ? "../../lib/api"
        : "../lib/api";

      code = `import { fetchFromAPI } from "${importPath}";\n` + code;
    }

    // === 2️⃣ Hapus baris lama yang mendefinisikan API_BASE ===
    code = code.replace(/const\s+API_BASE[\s\S]*?;\n/g, "");

    // === 3️⃣ Ganti pola fetch biasa jadi fetchFromAPI ===
    // Contoh sebelum: await fetch("http://localhost:1337/api/beritas?populate=*")
    code = code.replace(
      /await\s+fetch\((["'`])([^"'`]*\/api\/[^"'`]*)\1[^{)]*\)/g,
      (_, __, endpoint) => `await fetchFromAPI("${endpoint.replace(/^https?:\/\/[^/]+/, "")}")`
    );

    // === 4️⃣ Hapus res.json() ganda jika fetchFromAPI sudah return JSON ===
    code = code.replace(/const\s+json\s*=\s*await\s*res\.json\(\);?/g, "");

    // === 5️⃣ Hapus const res = ... karena fetchFromAPI langsung return data ===
    code = code.replace(/const\s+res\s*=\s*await\s*fetchFromAPI\(.*?\);\n?/g, "");

    // === 6️⃣ Pastikan panggilan fetchFromAPI hanya satu kali ===
    code = code.replace(/const\s+json\s*=\s*await\s*fetchFromAPI\(/g, "const json = await fetchFromAPI(");

    // Simpan hanya kalau ada perubahan
    if (code !== originalCode) {
      fs.writeFileSync(fullPath, code, "utf8");
      console.log(`✅ Fixed: ${fullPath}`);
    }
  }
}

console.log("🔍 Memindai folder app...");
walkAndFix(ROOT_DIR);
console.log("✨ Semua file telah diperbarui ke format fetchFromAPI!");
