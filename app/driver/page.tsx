"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ParkingLot = {
  id: number;
  name: string;
  price: number;
  capacity: number;
  occupied: number;
};

type CurrentUser = {
  name?: string;
  phone?: string;
};

const EXISTING_RESERVATIONS = [
  { lotId: 1, date: "2026-04-20" },
  { lotId: 2, date: "2026-04-21" },
  { lotId: 5, date: "2026-04-22" },
];

const PARKING_LOTS: ParkingLot[] = [
  { id: 1, name: "Kadıköy Otopark", price: 50, capacity: 100, occupied: 72 },
  { id: 2, name: "Beşiktaş Sahil", price: 70, capacity: 80, occupied: 61 },
  { id: 3, name: "Merkez Otopark", price: 40, capacity: 60, occupied: 21 },
  { id: 4, name: "Üsküdar Meydan", price: 55, capacity: 90, occupied: 64 },
  { id: 5, name: "Bakırköy Park", price: 45, capacity: 75, occupied: 58 },
  { id: 6, name: "Levent Katlı Otopark", price: 85, capacity: 120, occupied: 97 },
];

export default function DriverPage() {
  const router = useRouter();

  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [selectedLot, setSelectedLot] = useState<ParkingLot | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [duration, setDuration] = useState(1);
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("parket_current_user");

    if (user) {
      try {
        setCurrentUser(JSON.parse(user));
      } catch {
        localStorage.removeItem("parket_current_user");
      }
    }

    setCheckedAuth(true);
  }, []);

  useEffect(() => {
    if (checkedAuth && !currentUser) {
      router.replace("/");
    }
  }, [checkedAuth, currentUser, router]);

  const handleLogout = () => {
    localStorage.removeItem("parket_current_user");
    router.push("/");
  };

  const handlePaycellPayment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedLot || !selectedDate) {
      alert("Lütfen bir otopark ve tarih seçiniz!");
      return;
    }

    const isBooked = EXISTING_RESERVATIONS.some(
      (res) => res.lotId === selectedLot.id && res.date === selectedDate
    );

    if (isBooked) {
      alert("Seçtiğiniz tarihte bu otopark doludur!");
      return;
    }

    const query = `?name=${encodeURIComponent(
      selectedLot.name
    )}&price=${selectedLot.price}&date=${selectedDate}&duration=${duration}`;

    router.push("/odeme" + query);
  };

  if (!checkedAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black">
        Yükleniyor...
      </div>
    );
  }

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-black">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-blue-900">
              Hoş geldin, {currentUser.name || currentUser.phone || "Sürücü"}
            </h1>
            <p className="text-slate-500">
              Uygun bir otopark seçerek devam edin.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-slate-800 text-white px-5 py-3 rounded-2xl font-bold"
          >
            Çıkış Yap
          </button>
        </header>

        <div className="grid gap-4 mb-8">
          {PARKING_LOTS.map((lot) => {
            const rate = Math.round((lot.occupied / lot.capacity) * 100);

            return (
              <button
                key={lot.id}
                onClick={() => setSelectedLot(lot)}
                className={`p-5 rounded-3xl border-2 transition-all text-left ${
                  selectedLot?.id === lot.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-white bg-white shadow-sm"
                }`}
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <div>
                    <div className="font-bold text-lg">{lot.name}</div>
                    <div className="text-sm text-slate-500">
                      Kapasite: {lot.capacity} | Dolu: {lot.occupied} | Boş:{" "}
                      {lot.capacity - lot.occupied}
                    </div>
                  </div>

                  <span className="font-black text-blue-600 whitespace-nowrap">
                    {lot.price} TL/Saat
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${rate}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-slate-600">
                    %{rate}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <form
          onSubmit={handlePaycellPayment}
          className="bg-white p-6 rounded-3xl shadow-xl space-y-5 border border-slate-100"
        >
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Tarih Seçin
            </label>
            <input
              type="date"
              required
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Süre (Saat)
            </label>
            <select
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
              onChange={(e) => setDuration(Number(e.target.value))}
              value={duration}
            >
              {[1, 2, 3, 5, 8, 12].map((h) => (
                <option key={h} value={h}>
                  {h} Saat
                </option>
              ))}
            </select>
          </div>

          <div className="bg-blue-900 p-6 rounded-2xl flex justify-between items-center text-white">
            <span className="text-sm font-bold opacity-80 uppercase">
              Toplam Tutar
            </span>
            <span className="text-3xl font-black">
              {selectedLot ? selectedLot.price * duration : 0} TL
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-[#ffcc00] text-[#003399] font-black py-5 rounded-2xl shadow-lg hover:opacity-90 transition-all active:scale-95"
          >
            Paycell ile Öde
          </button>
        </form>
      </div>
    </div>
  );
}