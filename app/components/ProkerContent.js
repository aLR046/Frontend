"use client";
import { motion } from "framer-motion";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export default function ProkerContent({ data }) {
  if (!data?.length)
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Belum ada program kerja
        </h1>
      </main>
    );

  const fadeIn = {
    hidden: { opacity: 0, y: 25 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
    }),
  };

  const renderRichText = (content) =>
    typeof content === "string" ? (
      <div dangerouslySetInnerHTML={{ __html: content }} />
    ) : (
      <BlocksRenderer content={content} />
    );

  return (
    <main className="max-w-5xl mx-auto p-6 sm:p-10 text-gray-900 dark:text-gray-100">
      <motion.h1
        className="text-4xl font-extrabold text-center mb-10 text-[#0a3a67] dark:text-yellow-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Program Kerja HIMA Informatika
      </motion.h1>

      <div className="divide-y divide-gray-200 dark:divide-gray-700 border rounded-xl overflow-hidden shadow-md">
        {data.map((item, i) => (
          <motion.div
            key={item.id}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-[#f6c000]/10 dark:hover:bg-[#0a3a67]/30 transition-colors"
          >
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-[#0a3a67] dark:text-yellow-400">
                {item.judul_program}
              </h2>
              {item.deskripsi && (
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-3">
                  {renderRichText(item.deskripsi)}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center sm:gap-8 mt-2 sm:mt-0 text-sm">
              <span className="text-gray-700 dark:text-gray-300">
                {item.divisi || "-"}
              </span>
              <span
                className={`${
                  item.statue === "Selesai"
                    ? "text-green-600 dark:text-green-400"
                    : item.statue === "Berjalan"
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-yellow-600 dark:text-yellow-400"
                } font-semibold`}
              >
                {item.statue || "-"}
              </span>
              <span className="hidden sm:inline-block text-gray-500 dark:text-gray-400">
                {item.periode || "-"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
