export default function Footer() {
  return (
    <footer className="py-12 bg-[#111111] text-[#FDFBF8] text-center border-t border-[var(--color-borders)]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-playfair tracking-widest mb-4">MONALI</h2>
        <p className="text-sm tracking-widest uppercase text-white/50 mb-8">
          Grace in Every Frame
        </p>
        <div className="flex justify-center items-center gap-2 text-sm text-white/40">
          <span>Made with ❤️ by Avi</span>
          <span>|</span>
          <span>For Monali</span>
        </div>
      </div>
    </footer>
  );
}
