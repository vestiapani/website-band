"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/utils/supabase/clients";
import { Star, Play, X } from "lucide-react";
import { portfolioData } from "@/data";

export default function Portfolio() {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const fetchEvents = async () => {
      // 1. Ambil data dari Supabase
      const { data } = await supabase
        .from("portfolio")
        .select("*")
        .order("created_at", { ascending: false });

      // 2. Modifikasi ID data dari Supabase agar tidak bentrok
      const formattedDbData = (data || []).map((item) => ({
        ...item,
        id: `db-${item.id}`,
      }));

      // 3. Modifikasi data lokal
      const formattedLocalData = portfolioData.map((item) => ({
        id: `local-${item.id}`,
        title: item.title,
        description: item.desc,
        image: item.image,
      }));

      // 4. Gabungkan keduanya
      setEvents([...formattedDbData, ...formattedLocalData]);
    };

    fetchEvents();
  }, [supabase]);

  return (
    <section
      id="portfolio"
      className="py-32 bg-[#050505] relative border-t border-white/5"
    >
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-center font-bebas tracking-wider text-5xl text-white mb-6 drop-shadow-md">
          PANGGUNG <span className="text-[#ff2b2b]">KAMI</span>
        </h2>

        <div className="flex items-center justify-center mb-16">
          <div className="divider-line"></div>
          <Star className="text-[#ff2b2b] mx-4 w-6 h-6" fill="currentColor" />
          <div className="divider-line"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {events.map((event) => (
            <div
              key={event.id}
              className="group relative cursor-pointer overflow-hidden rounded-2xl w-full max-w-md border border-white/10 bg-black/50 hover:border-[#ff2b2b]/50 transition-all duration-500 shadow-xl"
              onClick={() => setSelectedEvent(event)}
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  width={600}
                  height={337}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80"></div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-[#ff2b2b]/90 p-4 rounded-full backdrop-blur-sm shadow-[0_0_20px_rgba(255,43,43,0.6)]">
                    <Play
                      className="text-white w-8 h-8 ml-1"
                      fill="currentColor"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-bebas text-2xl text-white tracking-wide mb-1">
                  {event.title}
                </h3>
                <div className="w-12 h-1 bg-[#ff2b2b] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup Detail Event (Sudah Diperbaiki) */}
      {selectedEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity duration-300">
          {/* Tambahan: max-h-[90vh] dan flex-col agar kotak dibatasi maksimal 90% layar */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl max-w-4xl w-full text-white relative shadow-2xl overflow-hidden animate-fade-in-up flex flex-col max-h-[90vh]">
            {/* Tombol Close - Diberi z-50 agar selalu di atas konten yang di-scroll */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 z-50 bg-black/50 p-2 rounded-full text-gray-400 hover:text-white hover:bg-[#ff2b2b] transition-colors backdrop-blur-sm"
            >
              <X size={24} />
            </button>

            {/* Area yang bisa di-scroll (overflow-y-auto) */}
            <div className="overflow-y-auto custom-scrollbar w-full flex-1">
              <div className="relative">
                <Image
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  width={800}
                  height={450}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent h-full"></div>
              </div>

              {/* pb-8 ditambahkan agar ada ruang kosong di bawah saat di-scroll mentok */}
              <div className="p-8 pb-12 -mt-16 relative z-10 text-center">
                <h2 className="text-4xl font-bebas text-white tracking-wider mb-4">
                  {selectedEvent.title}
                </h2>
                <div className="w-16 h-1 bg-[#ff2b2b] rounded-full mx-auto mb-6"></div>
                <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto whitespace-pre-wrap">
                  {selectedEvent.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
