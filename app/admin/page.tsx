"use client";
import { useMemo, useState } from "react";

export default function AdminPage() {
  const [parkingSlots, setParkingSlots] = useState([
    { id: 1, name: "A-1", isFull: true },
    { id: 2, name: "A-2", isFull: false },
    { id: 3, name: "A-3", isFull: true },
    { id: 4, name: "A-4", isFull: false },
    { id: 5, name: "B-1", isFull: false },
    { id: 6, name: "B-2", isFull: true },
    { id: 7, name: "B-3", isFull: false },
    { id: 8, name: "B-4", isFull: false },
    { id: 9, name: "C-1", isFull: true },
    { id: 10, name: "C-2", isFull: true },
    { id: 11, name: "C-3", isFull: false },
    { id: 12, name: "C-4", isFull: true },
  ]);

  const [hourlyPrice, setHourlyPrice] = useState(80);
  const [prepayFee, setPrepayFee] = useState(20);
  const [isOpen, setIsOpen] = useState(true);

  const dailyVehicleCount = 27;

  const filledCount = useMemo(() => {
    return parkingSlots.filter((s) => s.isFull).length;
  }, [parkingSlots]);

  const occupancyRate = useMemo(() => {
    return Math.round((filledCount / parkingSlots.length) * 100);
  }, [filledCount, parkingSlots.length]);

  const dailyRevenue = useMemo(() => {
    return dailyVehicleCount * prepayFee + filledCount * hourlyPrice;
  }, [dailyVehicleCount, prepayFee, filledCount, hourlyPrice]);

  const toggleSlotStatus = (id: number) => {
    setParkingSlots((prev) =>
      prev.map((slot) =>
        slot.id === id ? { ...slot, isFull: !slot.isFull } : slot
      )
    );
  };

  const handleSavePrices = () => {
    alert(
      `Fiyatlar güncellendi.\nSaatlik ücret: ${hourlyPrice} TL\nÖn ödeme: ${prepayFee} TL`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div>
            <h1 className="text-3xl font-black text-slate-800">
              Yönetici Paneli
            </h1>
            <p className="text-slate-500 font-medium">Canlı Otopark Takibi</p>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Durum
            </span>
            <div
              className={`text-xl font-black ${
                isOpen ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {isOpen ? "AÇIK" : "KAPALI"}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <p className="text-sm text-slate-500 mb-2">Bugünkü Hasılat</p>
            <h2 className="text-3xl font-black text-emerald-600">
              {dailyRevenue} TL
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <p className="text-sm text-slate-500 mb-2">Araç Giriş Sayısı</p>
            <h2 className="text-3xl font-black text-slate-800">
              {dailyVehicleCount}
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <p className="text-sm text-slate-500 mb-2">Doluluk</p>
            <h2 className="text-3xl font-black text-blue-600">
              {filledCount} / {parkingSlots.length}
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <p className="text-sm text-slate-500 mb-2">Doluluk Oranı</p>
            <h2 className="text-3xl font-black text-violet-600">
              %{occupancyRate}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8">
              <h3 className="text-xl font-black text-slate-800 mb-6">
                Otopark Slotları
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {parkingSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => toggleSlotStatus(slot.id)}
                    className={`h-36 rounded-3xl border-2 flex flex-col items-center justify-center transition-all duration-300 shadow-sm
                    ${slot.isFull
                      ? "bg-red-50 border-red-100 text-red-600 shadow-red-100"
                      : "bg-emerald-50 border-emerald-100 text-emerald-600 shadow-emerald-100"}`}
                  >
                    <span className="text-xs font-bold mb-2 opacity-60">
                      {slot.name}
                    </span>

                    {slot.isFull ? (
                      <div className="flex flex-col items-center">
                        <span className="text-3xl mb-1">🚗</span>
                        <span className="text-sm font-black italic">DOLU</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <span className="text-sm font-black tracking-tighter">
                          BOŞ
                        </span>
                        <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 animate-pulse"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-fit">
            <h3 className="text-xl font-black text-slate-800 mb-6">
              Yönetim Ayarları
            </h3>

            <div className="mb-5">
              <label className="block text-sm font-bold text-slate-600 mb-2">
                Otopark Durumu
              </label>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full py-3 rounded-2xl font-bold text-white transition ${
                  isOpen ? "bg-emerald-600" : "bg-red-600"
                }`}
              >
                {isOpen ? "Açık - Kapat" : "Kapalı - Aç"}
              </button>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-bold text-slate-600 mb-2">
                Saatlik Ücret (TL)
              </label>
              <input
                type="number"
                value={hourlyPrice}
                onChange={(e) => setHourlyPrice(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-600 mb-2">
                Rezervasyon Ön Ödeme (TL)
              </label>
              <input
                type="number"
                value={prepayFee}
                onChange={(e) => setPrepayFee(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none"
              />
            </div>

            <button
              onClick={handleSavePrices}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-500 transition mb-4"
            >
              Fiyatları Güncelle
            </button>

            <button
              onClick={() => (window.location.href = "/")}
              className="w-full bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-700 transition shadow-lg shadow-slate-200"
            >
              ← Giriş Ekranına Dön
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}