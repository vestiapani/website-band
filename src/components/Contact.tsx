import { Star } from "lucide-react";
import { SVGProps } from "react";

const InstagramIcon = ({
  size = 24,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 bg-gradient-to-b from-[#0a0000] to-[#050505] text-white relative overflow-hidden"
    >
      <div className="absolute top-32 right-0 w-64 h-64 bg-[#ff2b2b] rounded-full blur-[150px] opacity-10"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="font-bebas tracking-wider text-5xl text-white mb-6">
          HUBUNGI <span className="text-[#ff2b2b]">KAMI</span>
        </h2>

        <div className="flex items-center justify-center mb-16">
          <div className="divider-line"></div>
          <Star className="text-[#ff2b2b] mx-4 w-6 h-6" fill="currentColor" />
          <div className="divider-line"></div>
        </div>

        <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 shadow-2xl">
          <p className="text-xl mb-10 text-gray-300 font-light">
            Untuk kerja sama, tawaran panggung, atau kolaborasi musik, sapa kami
            di Instagram.
          </p>

          <a
            href="https://www.instagram.com/absurd.band_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 px-10 py-5 bg-[#0a0a0a] border border-[#ff2b2b] text-white rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105"
          >
            {/* Hover Fill Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff0057] to-[#ff2b2b] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>

            <InstagramIcon size={24} className="relative z-10" />
            <span className="relative z-10 tracking-widest font-bebas text-2xl pt-1">
              @ABSURD.BAND_
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
