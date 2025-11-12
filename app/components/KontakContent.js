"use client";
import {
  EnvelopeIcon,
  PhoneIcon,
  CameraIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

export default function KontakContent({ data }) {
  if (!data) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Data kontak tidak ditemukan
        </h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto p-8 text-gray-900 dark:text-gray-100">
      <h1 className="text-4xl font-bold text-blue-700 dark:text-yellow-400 mb-8 text-center">
        Kontak Kami
      </h1>

      <div className="space-y-6 text-lg">
        {/* Email */}
        {data.email && (
          <p className="flex items-center gap-3">
            <EnvelopeIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <a
              href={`mailto:${data.email}`}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              {data.email}
            </a>
          </p>
        )}

        {/* WhatsApp */}
        {data.whatsapp && (
          <p className="flex items-center gap-3">
            <PhoneIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
            <a
              href={`https://wa.me/${data.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              className="text-green-600 dark:text-green-400 hover:underline"
            >
              {data.whatsapp}
            </a>
          </p>
        )}

        {/* Instagram */}
        {data.instagram && (
          <p className="flex items-center gap-3">
            <CameraIcon className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            <a
              href={`https://instagram.com/${data.instagram.replace("@", "")}`}
              target="_blank"
              className="text-pink-600 dark:text-pink-400 hover:underline"
            >
              {data.instagram}
            </a>
          </p>
        )}

        {/* Lokasi */}
        {data.lokasi && (
          <p className="flex items-center gap-3">
            <MapPinIcon className="w-6 h-6 text-red-600 dark:text-red-400" />
            <span>{data.lokasi}</span>
          </p>
        )}
      </div>
    </main>
  );
}
