export default function Footer() {
  return (
    <footer className="bg-[#050505] text-gray-500 text-center py-8 text-sm">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center">
        <p className="font-metal tracking-widest text-lg mb-2 opacity-30">
          THE ABSURD
        </p>
        <p>
          © {new Date().getFullYear()} The Absurd Band. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
