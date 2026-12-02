export function DiscoverHero() {
  return (
    <section className="soft-grid relative mt-7 overflow-hidden rounded-[28px] border border-white/10 bg-[#141820]">
      <div className="hero-glow absolute inset-0" />
      <div className="relative grid min-h-[310px] items-center gap-8 px-6 py-9 sm:px-10 lg:grid-cols-[1.15fr_.85fr] lg:px-14">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.22em] text-[#c4f05d]">
            <span className="h-px w-7 bg-[#c4f05d]" /> Curaduría para las amantes del cine
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-.05em] sm:text-5xl lg:text-[50px]">
            Tu próxima <br /><span className="text-zinc-400">película favorita.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-zinc-400">
            Explora historias que se quedan contigo. Encuentra grandes estrenos y descubre tu próxima película favorita.
          </p>
          <a href="#catalog" className="mt-6 inline-flex rounded-full bg-[#c4f05d] px-5 py-3 text-xs font-bold text-[#15190d] transition hover:bg-[#d5ff75]">
            Explorar catálogo ↗
          </a>
        </div>

        <div className="relative hidden h-[250px] lg:block">
          <div className="absolute right-[28%] top-4 h-[225px] w-[150px] rotate-[-9deg] overflow-hidden rounded-xl border border-white/20 bg-zinc-800 shadow-2xl flex flex-col justify-between p-2">
            <div className="flex justify-between w-full opacity-40">
              {[...Array(5)].map((_, i) => <div key={i} className="h-2 w-1.5 rounded-sm bg-white" />)}
            </div>
            <div className="h-[80%] w-full rounded-md bg-gradient-to-br from-[#68734b] to-[#171a21] border border-white/10 relative overflow-hidden flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white/60 border-b-[6px] border-b-transparent ml-0.5" />
              </div>
            </div>
            <div className="flex justify-between w-full opacity-40">
              {[...Array(5)].map((_, i) => <div key={i} className="h-2 w-1.5 rounded-sm bg-white" />)}
            </div>
          </div>

          <div className="absolute right-[8%] top-0 h-[250px] w-[168px] rotate-[7deg] overflow-hidden rounded-xl border border-white/20 bg-zinc-800 shadow-2xl flex flex-col justify-between p-2">
            <div className="flex justify-between w-full opacity-40">
              {[...Array(6)].map((_, i) => <div key={i} className="h-2 w-1.5 rounded-sm bg-white" />)}
            </div>
            <div className="h-[82%] w-full rounded-md bg-gradient-to-br from-[#6b4149] to-[#171a21] border border-white/10 relative overflow-hidden flex items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[11px] border-l-white/60 border-b-[7px] border-b-transparent ml-0.5" />
              </div>
            </div>
            <div className="flex justify-between w-full opacity-40">
              {[...Array(6)].map((_, i) => <div key={i} className="h-2 w-1.5 rounded-sm bg-white" />)}
            </div>
          </div>

          <div className="absolute bottom-2 right-[50%] rounded-xl border border-white/10 bg-[#101319]/90 px-3 py-2 shadow-xl backdrop-blur">
            <p className="text-[9px] uppercase tracking-widest text-zinc-500">Selección de MARCO</p>
            <p className="mt-1 text-xs font-bold">Descubre algo nuevo</p>
          </div>
        </div>
      </div>
    </section>
  )
}