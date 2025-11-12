"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function BeritaCard({ berita }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const gambarUrl =
    berita?.gambar?.[0]?.url ||
    "https://miraculous-memory-747e4d76d1.media.strapiapp.com/pngtree_no_image_available_icon_flatvector_illustration_thumbnail_graphic_illustration_vector_png_image_12323920_aef372f812.png";

  if (loading) {
    return (
      <div className="animate-pulse bg-white dark:bg-gray-800 rounded-xl shadow-md p-4">
        <div className="w-full h-40 bg-gray-200 dark:bg-gray-700 mb-3 rounded"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
      </div>
    );
  }

  return (
    <motion.li
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={gambarUrl}
          alt={berita.judul}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5 flex flex-col justify-between h-[210px]">
        <div>
          <h3 className="text-lg font-bold text-[#0a3a67] dark:text-[#f6c000] mb-2 line-clamp-2">
            <Link href={`/berita/${berita.documentId || berita.id}`}>
              {berita.judul}
            </Link>
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {berita.penulis} •{" "}
            {new Date(berita.tanggal_terbit).toLocaleDateString("id-ID")}
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
            {berita.isi?.[0]?.children?.[0]?.text || "Belum ada deskripsi."}
          </p>
        </div>
        <Link
          href={`/berita/${berita.documentId || berita.id}`}
          className="mt-4 text-sm font-semibold text-[#0a3a67] dark:text-[#f6c000] hover:underline"
        >
          Baca Selengkapnya →
        </Link>
      </div>
    </motion.li>
  );
}
