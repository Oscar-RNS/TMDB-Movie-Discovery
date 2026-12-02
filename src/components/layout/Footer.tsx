export function Footer() {
  return (
    <footer className="mx-auto mt-14 flex max-w-[1440px] flex-col justify-between gap-3 border-t border-white/[.08] px-5 py-6 text-[11px] text-zinc-600 sm:flex-row lg:px-10">
      <span className="brand font-bold tracking-widest text-zinc-400">TMDB MOVIE</span>
      <p>Powered by <span className="text-yellow-500"><a href="https://orns.me">ORNS</a></span> with <span className="text-cyan-400 font-medium">React</span></p>
    </footer>
  )
}
