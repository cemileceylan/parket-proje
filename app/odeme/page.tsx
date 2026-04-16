
"use client";
export default function PaycellSimulasyon() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
        {/* Paycell Header */}
        <div className="bg-[#003399] p-6 text-center">
          <h2 className="text-white font-bold text-xl italic tracking-tighter">paycell</h2>
          <p className="text-blue-100 text-xs mt-1">Güvenli Ödeme Sayfası</p>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="space-y-4">
            <input type="text" placeholder="Kart Üzerindeki İsim" className="w-full p-4 border rounded-xl outline-none focus:border-blue-500" />
            <input type="text" placeholder="Kart Numarası (**** **** **** ****)" className="w-full p-4 border rounded-xl outline-none focus:border-blue-500" />
            <div className="flex gap-4">
              <input type="text" placeholder="AA/YY" className="w-1/2 p-4 border rounded-xl outline-none" />
              <input type="text" placeholder="CVV" className="w-1/2 p-4 border rounded-xl outline-none" />
            </div>
          </div>

          <button 
            onClick={() => {
              alert("Ödeme Başarıyla Alındı! Otopark yeriniz ayrıldı.");
              window.location.href = "/driver";
            }}
            className="w-full bg-[#ffcc00] text-[#003399] font-black py-4 rounded-xl text-lg hover:bg-yellow-400"
          >
            Ödemeyi Tamamla
          </button>
        </div>
      </div>
    </div>
  );
}