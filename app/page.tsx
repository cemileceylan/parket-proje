"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "register" | "otp";

type UserType = {
  name: string;
  phone: string;
};

export default function HomePage() {
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("login");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("0000");

  const normalizePhone = (value: string) => value.replace(/\D/g, "");

  const handleSendOtp = () => {
    const cleanPhone = normalizePhone(phone);

    if (!cleanPhone) {
      alert("Lütfen telefon numarası gir.");
      return;
    }

    const savedUsers: UserType[] = JSON.parse(
      localStorage.getItem("parket_users") || "[]"
    );

    const isDemoUser = cleanPhone === "5554443322";
    const foundUser = savedUsers.find((user) => user.phone === cleanPhone);

    if (!isDemoUser && !foundUser) {
      alert("Bu numara kayıtlı değil. Yeni kayıt oluştur.");
      return;
    }

    const fakeOtp = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedOtp(fakeOtp);
    setMode("otp");
  };

  const handleLogin = () => {
    const cleanPhone = normalizePhone(phone);

    const savedUsers: UserType[] = JSON.parse(
      localStorage.getItem("parket_users") || "[]"
    );

    let currentUser: UserType | null = null;

    if (cleanPhone === "5554443322") {
      currentUser = {
        name: "Demo Kullanıcı",
        phone: "5554443322",
      };
    } else {
      currentUser =
        savedUsers.find((user) => user.phone === cleanPhone) || null;
    }

    if (!currentUser) {
      alert("Kullanıcı bulunamadı.");
      return;
    }

    localStorage.setItem("parket_current_user", JSON.stringify(currentUser));
    router.push("/driver");
  };

  const handleRegister = () => {
    const cleanPhone = normalizePhone(registerPhone);

    if (!registerName.trim() || !cleanPhone) {
      alert("Ad soyad ve telefon gir.");
      return;
    }

    const savedUsers: UserType[] = JSON.parse(
      localStorage.getItem("parket_users") || "[]"
    );

    const alreadyExists =
      cleanPhone === "5554443322" ||
      savedUsers.some((user) => user.phone === cleanPhone);

    if (alreadyExists) {
      alert("Bu telefon zaten kayıtlı.");
      return;
    }

    const newUser: UserType = {
      name: registerName.trim(),
      phone: cleanPhone,
    };

    localStorage.setItem(
      "parket_users",
      JSON.stringify([...savedUsers, newUser])
    );

    setPhone(cleanPhone);
    setGeneratedOtp(String(Math.floor(1000 + Math.random() * 9000)));
    setMode("otp");
    alert("Kayıt başarılı. OTP ekranına geçildi.");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 text-black">
      <div className="w-full max-w-md bg-white rounded-[32px] shadow-xl p-8 border border-slate-200">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-blue-900 mb-2">ParkET</h1>
          <p className="text-slate-500">Telefon numarası ile giriş yap</p>
        </div>

        <div className="flex bg-slate-100 rounded-2xl p-1 mb-6">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-3 rounded-2xl font-bold transition ${
              mode === "login" || mode === "otp"
                ? "bg-white shadow text-blue-900"
                : "text-slate-500"
            }`}
          >
            Giriş
          </button>

          <button
            onClick={() => setMode("register")}
            className={`flex-1 py-3 rounded-2xl font-bold transition ${
              mode === "register"
                ? "bg-white shadow text-blue-900"
                : "text-slate-500"
            }`}
          >
            Kayıt Ol
          </button>
        </div>

        {mode === "login" && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-sm">
              <p className="font-bold text-blue-900 mb-1">Demo giriş</p>
              <p>Telefon: 5554443322</p>
              <p>OTP: ne yazarsan kabul</p>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">
                Telefon Numarası
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="5554443322"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              />
            </div>

            <button
              onClick={handleSendOtp}
              className="w-full bg-blue-900 text-white py-4 rounded-2xl font-black"
            >
              OTP Gönder
            </button>

            <button
              onClick={() => router.push("/admin")}
              className="w-full bg-slate-800 text-white py-4 rounded-2xl font-black"
            >
              Admin Paneli
            </button>
          </div>
        )}

        {mode === "register" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Ad Soyad</label>
              <input
                type="text"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                placeholder="Ad Soyad"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">
                Telefon Numarası
              </label>
              <input
                type="tel"
                value={registerPhone}
                onChange={(e) => setRegisterPhone(e.target.value)}
                placeholder="05xxxxxxxxx"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              />
            </div>

            <button
              onClick={handleRegister}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black"
            >
              Kayıt Ol
            </button>
          </div>
        )}

        {mode === "otp" && (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-sm">
              <p className="font-bold text-emerald-700 mb-1">
                Gösterimlik OTP: {generatedOtp}
              </p>
              <p>Hackathon demosu için ne girersen kabul edecek.</p>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">OTP Kodu</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="0000"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-[#ffcc00] text-[#003399] py-4 rounded-2xl font-black"
            >
              Giriş Yap ve Devam Et
            </button>

            <button
              onClick={() => setMode("login")}
              className="w-full bg-slate-200 text-slate-700 py-4 rounded-2xl font-bold"
            >
              Geri Dön
            </button>
          </div>
        )}
      </div>
    </div>
  );
}