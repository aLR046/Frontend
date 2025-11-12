"use client";

import { motion } from "framer-motion";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export default function TentangContent({ data }) {
  if (!data) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">Data tidak ditemukan</h1>
      </main>
    );
  }

  const bannerUrl = data.gambar_banner?.url
    ? `${data.gambar_banner.url.startsWith("http") ? "" : "https://miraculous-memory-747e4d76d1.strapiapp.com"}${data.gambar_banner.url}`
    : null;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <main className="max-w-6xl mx-auto px-6 sm:px-10 py-12 text-gray-900 dark:text-gray-100">
      {/* === Banner === */}
      {bannerUrl && (
        <motion.div
          className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden mb-10 shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={bannerUrl}
            alt="Banner HIMA"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      )}

      {/* === Judul === */}
      <motion.h1
        className="text-4xl sm:text-5xl font-extrabold text-center mb-3 text-[#0a3a67] dark:text-yellow-400"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
      >
        {data.judul}
      </motion.h1>

      {/* === Periode === */}
      {data.tahun_periode && (
        <motion.p
          className="text-center text-gray-600 dark:text-gray-400 mb-10"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          Periode {data.tahun_periode}
        </motion.p>
      )}

      {/* === Deskripsi === */}
      <motion.section
        className="prose dark:prose-invert max-w-none mb-10 text-justify"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <BlocksRenderer
          content={data.deskripsi}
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
            text: ({ text }) => <span>{text}</span>,
          }}
        />
      </motion.section>

      {/* === Visi === */}
      {data.visi && (
        <motion.section
          className="mb-10"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-[#0a3a67] dark:text-yellow-400 mb-4">Visi</h2>
          <BlocksRenderer
            content={data.visi}
            blocks={{
              paragraph: ({ children }) => <p className="mb-3">{children}</p>,
              list: ({ children, format }) =>
                format === "ordered" ? (
                  <ol className="list-decimal list-inside space-y-1">{children}</ol>
                ) : (
                  <ul className="list-disc list-inside space-y-1">{children}</ul>
                ),
              "list-item": ({ children }) => <li className="ml-5">{children}</li>,
            }}
          />
        </motion.section>
      )}

      {/* === Misi === */}
      {data.misi && (
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-[#0a3a67] dark:text-yellow-400 mb-4">Misi</h2>
          <BlocksRenderer
            content={data.misi}
            blocks={{
              paragraph: ({ children }) => <p className="mb-3">{children}</p>,
              list: ({ children, format }) =>
                format === "ordered" ? (
                  <ol className="list-decimal list-inside space-y-1">{children}</ol>
                ) : (
                  <ul className="list-disc list-inside space-y-1">{children}</ul>
                ),
              "list-item": ({ children }) => <li className="ml-5">{children}</li>,
              text: ({ text }) => <span>{text}</span>,
            }}
          />
        </motion.section>
      )}
    </main>
  );
}
