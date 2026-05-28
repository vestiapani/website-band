"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { createClient } from "@/utils/supabase/clients";
import { galleryImages } from "@/data"; // Import data lokal

export default function Gallery() {
  const [images, setImages] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchGallery = async () => {
      // 1. Ambil data dari Supabase
      const { data } = await supabase
        .from("gallery")
        .select("*")
        .order("created_at", { ascending: false });

      // 2. Format ID data dari Supabase
      const formattedDbData = (data || []).map((item) => ({
        ...item,
        id: `db-${item.id}`,
      }));

      // 3. Format data lokal (dari sekadar string URL menjadi bentuk Object)
      const formattedLocalData = galleryImages.map((url, index) => ({
        id: `local-${index}`,
        image: url,
      }));

      // 4. Gabungkan (Data Supabase di atas, Lokal di bawah)
      setImages([...formattedDbData, ...formattedLocalData]);
    };

    fetchGallery();
  }, [supabase]);

  return (
    <section
      id="gallery"
      className="py-32 bg-gradient-to-b from-[#120000] to-[#0a0000] relative"
    >
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-center font-bebas tracking-wider text-5xl text-white mb-6">
          GALERI <span className="text-[#ff2b2b]">VISUAL</span>
        </h2>

        <div className="flex items-center justify-center mb-16">
          <div className="divider-line"></div>
          <Star className="text-[#ff2b2b] mx-4 w-6 h-6" fill="currentColor" />
          <div className="divider-line"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative overflow-hidden rounded-xl bg-black aspect-[3/4] border border-white/5 hover:border-[#ff2b2b]/50 transition-colors duration-500"
            >
              <Image
                src={img.image}
                alt="Galeri The Absurd"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
