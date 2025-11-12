"use client";

import { motion } from "framer-motion";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export default function KetuaHero({ ketua }) {
  if (!ketua) return null;

  const fotoUrl = ketua?.foto?.url || "/default-ketua.jpg";

  const renderRichText = (content) =>
    typeof content === "string" ? (
      <div
        className="mt-6 text-gray-100 leading-relaxed max-w-2xl text-center"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    ) : (
      <BlocksRenderer
        content={content}
        blocks={{
          paragraph: ({ children }) => (
            <p className="mb-4 leading-relaxed">{children}</p>
          ),
          list: ({ children, format }) =>
            format === "ordered" ? (
              <ol className="list-decimal list-inside space-y-1">{children}</ol>
            ) : (
              <ul className="list-disc list-inside space-y-1">{children}</ul>
            ),
          "list-item": ({ children }) => <li>{children}</li>,
        }}
      />
    );

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mb-16 px-6 sm:px-12 py-12 rounded-3xl shadow-2xl relative overflow-hidden
                 bg-gradient-to-br from-[#0a3a67] to-[#124b8c] text-white border border-[#f6c000]/40"
    >
      {/* === BACKGROUND LIGHT EFFECT === */}
      <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_top_left,rgba(255,230,0,0.2),transparent)] animate-pulse" />

      {/* === KONTEN === */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* FOTO KETUA */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-6"
        >
          <img
            src={fotoUrl}
            alt={ketua.nama}
            className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover shadow-2xl ring-4 ring-[#f6c000] transition-transform duration-500 hover:scale-105"
          />
        </motion.div>

        {/* NAMA & JABATAN */}
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-2 text-[#f6c000] drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          {ketua.nama}
        </h2>
        {ketua.jabatan && (
          <span className="inline-block bg-[#f6c000] text-[#0a3a67] px-5 py-2 rounded-full text-sm sm:text-base font-bold shadow-lg mb-3 uppercase">
            {ketua.jabatan}
          </span>
        )}
        {ketua.divisi && <p className="italic text-gray-200 mb-1">{ketua.divisi}</p>}
        {ketua.periode && (
          <p className="text-gray-300 text-sm mb-4">
            Periode <strong>{ketua.periode}</strong>
          </p>
        )}

        {/* SAMBUTAN */}
        {ketua.sambutan && renderRichText(ketua.sambutan)}
      </div>

      {/* === GRADIENT BORDER === */}
      <div className="absolute inset-x-0 bottom-0 h-[6px] bg-gradient-to-r from-[#f6c000] via-yellow-400 to-[#f6c000]" />
    </motion.section>
  );
}
