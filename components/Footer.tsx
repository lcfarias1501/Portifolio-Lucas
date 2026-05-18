export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
            LF
          </div>
          <span className="text-sm text-zinc-600">Lucas Farias</span>
        </div>

        <p className="text-xs text-zinc-700">
          © {year} Lucas Cardoso Farias · Built with Next.js & Tailwind CSS
        </p>

        <div className="flex items-center gap-5">
          <a
            href="mailto:lcfarias1501@gmail.com"
            className="text-xs text-zinc-600 hover:text-white transition-colors"
          >
            Email
          </a>
          <a
            href="https://wa.me/351915607914"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-600 hover:text-green-400 transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-600 hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
