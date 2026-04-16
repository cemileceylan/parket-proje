"use client";

import { useMemo, useState } from "react";

type ParkingStep = "entry" | "parked" | "receipt";

export default function OnayPage() {
  const hourlyRate = 80; // saatlik ücret
  const parkingLotName = "Kadıköy Merkez Park";
  const slotName = "A-2";

  const [step, setStep] = useState<ParkingStep>("entry");
  const [entryTime, setEntryTime] = useState<string | null>(null);
  const [exitTime, setExitTime] = useState<string | null>(null);
  const [randomHours, setRandomHours] = useState<number | null>(null);
  const [randomMinutes, setRandomMinutes] = useState<number | null>(null);

  const totalDurationText = useMemo(() => {
    if (randomHours === null || randomMinutes === null) return "-";
    return `${randomHours} saat ${randomMinutes} dk`;
  }, [randomHours, randomMinutes]);

  const totalFee = useMemo(() => {
    if (randomHours === null || randomMinutes === null) return 0;

    const totalHours = randomHours + randomMinutes / 60;
    return Math.round(totalHours * hourlyRate);
  }, [randomHours, randomMinutes]);

  const handleEntry = () => {
    const now = new Date();

    const hours = Math.floor(Math.random() * 5) + 1; // 1-5 saat
    const minutes = Math.floor(Math.random() * 60); // 0-59 dk

    setEntryTime(now.toLocaleString("tr-TR"));
    setRandomHours(hours);
    setRandomMinutes(minutes);
    setStep("parked");
  };

  const handleExit = () => {
    const now = new Date();
    setExitTime(now.toLocaleString("tr-TR"));
    setStep("receipt");
  };

  const handleReset = () => {
    setStep("entry");
    setEntryTime(null);
    setExitTime(null);
    setRandomHours(null);
    setRandomMinutes(null);
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-10 rounded-[40px] shadow-xl max-w-md w-full border-t-8 border-emerald-500">
        {step === "entry" && (
          <>
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-2xl font-black text-slate-800 mb-2">
              Ödeme Başarılı!
            </h1>
            <p className="text-slate-500 text-sm mb-8">
              Rezervasyonunuz onaylandı. Otoparka giriş yapmak için QR kodunuzu okutun.
            </p>

            <div className="bg-slate-100 aspect-square w-48 mx-auto rounded-3xl flex items-center justify-center mb-8 border-2 border-dashed border-slate-300">
              <span className="text-slate-400 font-bold uppercase tracking-tighter text-xs">
                QR KOD OKUTUN
              </span>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl mb-8">
              <p className="text-xs text-emerald-600 font-bold uppercase">
                Park Alanınız
              </p>
              <p className="text-3xl font-black text-emerald-700">{slotName}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl mb-8 text-left">
              <p className="text-sm text-slate-500">Otopark</p>
              <p className="font-bold text-slate-800 mb-3">{parkingLotName}</p>

              <p className="text-sm text-slate-500">Saatlik Ücret</p>
              <p className="font-bold text-slate-800">{hourlyRate} TL</p>
            </div>

            <button
              onClick={handleEntry}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold mb-3"
            >
              QR ile Giriş Yap
            </button>

            <button
              onClick={() => (window.location.href = "/")}
              className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold"
            >
              Ana Sayfaya Dön
            </button>
          </>
        )}

        {step === "parked" && (
          <>
            <div className="text-6xl mb-4">🚗</div>
            <h1 className="text-2xl font-black text-slate-800 mb-2">
              Araç Otoparka Girdi
            </h1>
            <p className="text-slate-500 text-sm mb-8">
              Park süresi sistem tarafından oluşturuldu. Çıkış yaptığınızda ücret hesaplanacaktır.
            </p>

            <div className="bg-emerald-50 p-4 rounded-2xl mb-4 text-left">
              <p className="text-sm text-slate-500">Park Alanı</p>
              <p className="font-bold text-emerald-700 mb-3">{slotName}</p>

              <p className="text-sm text-slate-500">Giriş Saati</p>
              <p className="font-bold text-slate-800 mb-3">{entryTime}</p>

              <p className="text-sm text-slate-500">Tahmini / Random Süre</p>
              <p className="font-bold text-slate-800">{totalDurationText}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl mb-8 text-left">
              <p className="text-sm text-slate-500">Saatlik Ücret</p>
              <p className="font-bold text-slate-800">{hourlyRate} TL</p>
            </div>

            <button
              onClick={handleExit}
              className="w-full bg-red-500 text-white py-4 rounded-2xl font-bold mb-3"
            >
              Çıkış Yap
            </button>

            <button
              onClick={() => (window.location.href = "/")}
              className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold"
            >
              Ana Sayfaya Dön
            </button>
          </>
        )}

        {step === "receipt" && (
          <>
            <div className="text-6xl mb-4">🧾</div>
            <h1 className="text-2xl font-black text-slate-800 mb-2">
              ParkET Fişi
            </h1>
            <p className="text-slate-500 text-sm mb-8">
              Çıkış işleminiz tamamlandı. Toplam ücret aşağıda hesaplandı.
            </p>

            <div className="bg-slate-50 p-5 rounded-3xl mb-8 text-left space-y-3 border border-slate-200">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Otopark</span>
                <span className="font-bold text-slate-800 text-right">
                  {parkingLotName}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Park Alanı</span>
                <span className="font-bold text-slate-800">{slotName}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Giriş</span>
                <span className="font-bold text-slate-800 text-right">
                  {entryTime}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Çıkış</span>
                <span className="font-bold text-slate-800 text-right">
                  {exitTime}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Toplam Süre</span>
                <span className="font-bold text-slate-800">
                  {totalDurationText}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Saatlik Ücret</span>
                <span className="font-bold text-slate-800">
                  {hourlyRate} TL
                </span>
              </div>

              <div className="border-t pt-3 flex justify-between gap-4">
                <span className="text-slate-700 font-black">Toplam Tutar</span>
                <span className="text-2xl font-black text-emerald-600">
                  {totalFee} TL
                </span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold mb-3"
            >
              Yeni İşlem Başlat
            </button>

            <button
              onClick={() => (window.location.href = "/")}
              className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold"
            >
              Ana Sayfaya Dön
            </button>
          </>
        )}
      </div>
    </div>
  );
}