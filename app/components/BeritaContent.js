"use client";

import { motion } from "framer-motion";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export default function BeritaContent({ data }) {
  if (!data) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Berita tidak ditemukan</h1>
      </main>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  const gambar = data.gambar?.[0];
  const gambarUrl = gambar ? `${gambar.url.startsWith("http") ? "" : "https://miraculous-memory-747e4d76d1.strapiapp.com"}${gambar.url}` : null;

  return (
    <main className="max-w-5xl mx-auto px-6 sm:px-10 py-12 text-gray-900 dark:text-gray-100">
      {/* === Gambar Header === */}
      {gambarUrl && (
        <motion.div
          className="relative w-full h-[240px] sm:h-[380px] mb-10 rounded-2xl overflow-hidden shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={gambarUrl}
            alt={data.judul}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      )}

      {/* === Judul === */}
      <motion.h1
        className="text-4xl sm:text-5xl font-extrabold text-center mb-4 text-[#0a3a67] dark:text-yellow-400"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
      >
        {data.judul}
      </motion.h1>

      {/* === Info Penulis === */}
      <motion.p
        className="text-center text-gray-600 dark:text-gray-400 mb-10"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        custom={1}
      >
        {data.penulis} • {new Date(data.tanggal_terbit).toLocaleDateString("id-ID")}
      </motion.p>

      {/* === Isi Berita === */}
      <motion.section
        className="prose dark:prose-invert max-w-none text-justify leading-relaxed"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <BlocksRenderer
          content={data.isi}
          blocks={{
            paragraph: ({ children }) => <p className="mb-4">{children}</p>,
            list: ({ children, format }) =>
              format === "ordered" ? (
                <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>
              ) : (
                <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>
              ),
            "list-item": ({ children }) => <li className="ml-5">{children}</li>,
            heading: ({ children, level }) => {
              const Tag = `h${level}`;
              return (
                <Tag className="font-bold text-[#0a3a67] dark:text-yellow-400 mt-6 mb-2">
                  {children}
                </Tag>
              );
            },
            quote: ({ children }) => (
              <blockquote className="border-l-4 border-[#f6c000] pl-4 italic my-4">
                {children}
              </blockquote>
            ),
            text: ({ text }) => <span>{text}</span>,
          }}
        />
      </motion.section>
    </main>
  );
}
