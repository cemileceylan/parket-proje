"use client";

type ParkingLot = {
  id: number;
  name: string;
  price: number;
  capacity: number;
  occupied: number;
  x: string;
  y: string;
};

const PARKING_LOTS: ParkingLot[] = [
  { id: 1, name: "Kadıköy Otopark", price: 50, capacity: 100, occupied: 35, x: "62%", y: "70%" },
  { id: 2, name: "Beşiktaş Sahil", price: 70, capacity: 80, occupied: 52, x: "48%", y: "42%" },
  { id: 3, name: "Merkez Otopark", price: 40, capacity: 60, occupied: 55, x: "44%", y: "36%" },
  { id: 4, name: "Üsküdar Meydan", price: 55, capacity: 90, occupied: 20, x: "68%", y: "40%" },
  { id: 5, name: "Bakırköy Park", price: 45, capacity: 75, occupied: 61, x: "28%", y: "82%" },
  { id: 6, name: "Levent Katlı Otopark", price: 85, capacity: 120, occupied: 110, x: "46%", y: "20%" },
];

function getOccupancyRate(occupied: number, capacity: number) {
  return Math.round((occupied / capacity) * 100);
}

function getMarkerClasses(rate: number) {
  if (rate <= 50) return "bg-green-500 ring-green-200";
  if (rate <= 80) return "bg-yellow-400 ring-yellow-200";
  return "bg-red-500 ring-red-200";
}

export default function ParkingMap() {
  return (
    <div className="w-full">
      <div className="bg-white p-4 rounded-2xl shadow mb-4 flex flex-wrap gap-4 text-sm font-bold text-black">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-green-500 inline-block"></span>
          <span>%0 - 50</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-yellow-400 inline-block"></span>
          <span>%50 - 80</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-red-500 inline-block"></span>
          <span>%80+</span>
        </div>
      </div>

      <div className="relative w-full h-[560px] rounded-3xl overflow-hidden border-4 border-blue-500 bg-gradient-to-br from-sky-100 via-slate-100 to-slate-200">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute left-[12%] top-[20%] w-[75%] h-3 bg-white/70 rounded-full rotate-[18deg]" />
          <div className="absolute left-[8%] top-[55%] w-[82%] h-3 bg-white/70 rounded-full -rotate-[12deg]" />
          <div className="absolute left-[30%] top-[10%] w-3 h-[75%] bg-white/70 rounded-full rotate-[8deg]" />
          <div className="absolute left-[62%] top-[18%] w-3 h-[62%] bg-white/70 rounded-full -rotate-[10deg]" />
        </div>

        <div className="absolute left-6 top-6 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl shadow text-black z-20">
          <h2 className="text-lg font-black">İstanbul Otopark Yoğunluğu</h2>
          <p className="text-sm text-slate-500">Renkler doluluk oranını gösterir</p>
        </div>

        {PARKING_LOTS.map((lot) => {
          const rate = getOccupancyRate(lot.occupied, lot.capacity);

          return (
            <div
              key={lot.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
              style={{ left: lot.x, top: lot.y }}
            >
              <button
                className={`w-7 h-7 rounded-full ring-4 shadow-lg transition-transform duration-200 group-hover:scale-125 ${getMarkerClasses(rate)}`}
                aria-label={lot.name}
                title={lot.name}
                type="button"
              />

              <div className="absolute left-1/2 top-10 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition pointer-events-none z-30">
                <div className="min-w-[220px] bg-white text-black rounded-2xl shadow-xl border border-slate-200 p-4">
                  <h3 className="font-black text-base mb-2">{lot.name}</h3>
                  <p className="text-sm">Fiyat: {lot.price} TL/Saat</p>
                  <p className="text-sm">Kapasite: {lot.capacity}</p>
                  <p className="text-sm">Dolu: {lot.occupied}</p>
                  <p className="text-sm">Boş: {lot.capacity - lot.occupied}</p>
                  <p className="text-sm font-black mt-2">Doluluk: %{rate}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}