import "./globals.css";
import Navbar from "@components/Navbar";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "HIMATIKA",
  description: "Portal resmi Himpunan Mahasiswa Informatika Universitas Siber Asia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
        <Navbar />
        <main className="max-w-7xl mx-auto pt-28 px-6">{children}</main>

        <footer className="bg-[#0a3a67] dark:bg-black text-gray-100 text-center py-6 mt-10 border-t-4 border-[#f6c000]">
          <p className="text-sm font-medium tracking-wide">
            © {new Date().getFullYear()} HIMATIKA UNSIA · Prodi Informatika
          </p>
        </footer>

        <Analytics />
      </body>
    </html>
  );
}
