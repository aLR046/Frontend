"use client";
import { motion } from "framer-motion";

export default function PengurusCard({ item }) {
  const fotoUrl = item?.foto?.url || "/default-profile.jpg";

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 
                 rounded-2xl shadow-md overflow-hidden flex flex-col items-center text-center p-6
                 hover:shadow-xl hover:border-[#f6c000] transition-all duration-300"
    >
      {/* FOTO */}
      <div className="relative mb-4">
        <img
          src={fotoUrl}
          alt={item.nama}
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover shadow-lg ring-4 ring-[#0a3a67]
                     transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* NAMA */}
      <h3 className="text-lg sm:text-xl font-extrabold mb-1 text-[#0a3a67] dark:text-[#f6c000]">
        {item.nama}
      </h3>

      {/* JABATAN */}
      {item.jabatan && (
        <span className="inline-block mt-1 mb-2 bg-[#f6c000] text-[#0a3a67] px-3 py-1 rounded-full text-xs font-bold shadow-md uppercase tracking-wide">
          {item.jabatan}
        </span>
      )}

      {/* DIVISI & PERIODE */}
      {item.divisi && <p className="text-gray-600 dark:text-gray-300 italic mb-1">{item.divisi}</p>}
      {item.periode && (
        <p className="text-gray-500 dark:text-gray-400 text-xs">Periode {item.periode}</p>
      )}
    </motion.div>
  );
}
