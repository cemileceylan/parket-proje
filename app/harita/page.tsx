"use client";

import ParkingMap from "../components/ParkingMap";

export default function HaritaPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6 text-black">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 mb-6">
          <h1 className="text-3xl font-black text-blue-900 mb-2">
            Otopark Haritası
          </h1>
          <p className="text-slate-500">
            Doluluk oranına göre renkli otopark görünümü
          </p>
        </div>

        <ParkingMap />
      </div>
    </div>
  );
}