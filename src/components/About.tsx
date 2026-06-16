import { Star } from "lucide-react";

export default function About() {
  const members = [
    { name: "Al", role: "Vokalis", ig: "https://www.instagram.com/alghi_1/" },
    {
      name: "Ivan",
      role: "Keyboardis",
      ig: "https://www.instagram.com/vestiapani_/",
    },
    { name: "Bayu", role: "Bassis", ig: "https://www.instagram.com/ubayu_/" },
    {
      name: "Satrio",
      role: "Drummer",
      ig: "https://www.instagram.com/_cucunyapabloescbr/",
    },
    {
      name: "Agis",
      role: "Gitaris Rhythm",
      ig: "https://www.instagram.com/agisirawan_30/",
    },
    {
      name: "Bryan",
      role: "Gitaris Lead",
      ig: "https://www.instagram.com/bryn.hulu/",
    },
  ];

  return (
    <section
      id="about"
      className="py-32 bg-gradient-to-b from-[#050505] to-[#120000] relative"
    >
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="font-bebas tracking-wider text-5xl text-white mb-6">
          TENTANG <span className="text-[#ff2b2b]">BAND</span>
        </h2>

        <div className="flex items-center justify-center mb-16">
          <div className="divider-line"></div>
          <Star className="text-[#ff2b2b] mx-4 w-6 h-6" fill="currentColor" />
          <div className="divider-line"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed">
            <strong className="text-white font-bold">The Absurd</strong> adalah
            nyawa dari distorsi dan melodi yang lahir pada pertengahan{" "}
            <strong className="text-[#ff2b2b] font-bold">2024</strong>.
            Perjalanan kami dimulai dari panggung{" "}
            <em className="italic text-white">Teknik Berekspresi (TB)</em> dan{" "}
            <em className="italic text-white">PKKMB</em>, menghajar telinga dan
            menyalakan jiwa penonton.
          </p>

          <div>
            <h3 className="font-bebas text-2xl tracking-widest text-gray-400 mb-8">
              FORMASI KAMI
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {members.map((member, index) => (
                <a
                  key={index}
                  href={member.ig}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-[#ff2b2b] hover:bg-[#ff2b2b]/10 transition-all duration-300 flex items-center gap-2"
                >
                  <span className="font-bold text-white group-hover:text-[#ff2b2b] transition-colors">
                    {member.name}
                  </span>
                  <span className="text-gray-500 text-sm block">
                    / {member.role}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
