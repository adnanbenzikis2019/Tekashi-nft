import { ArrowDownRight } from "lucide-react";

const HERO_IMG =
  "https://customer-assets.emergentagent.com/job_1191087c-b054-4efe-aa2b-502e68e4d8fe/artifacts/xbw8xivj_179c687d-a660-49f1-9333-4318faa29798.png";

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full overflow-hidden noise-overlay pt-24"
    >
      {/* Background art */}
      <div className="absolute inset-0">
        <div
          className="absolute right-[-6%] top-[2%] w-[78%] md:w-[58%] aspect-square opacity-90"
          style={{
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            maskImage:
              "radial-gradient(ellipse at 60% 40%, #000 55%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 60% 40%, #000 55%, transparent 78%)",
          }}
          aria-hidden="true"
        />
        {/* Ensō moon */}
        <div className="absolute top-[14%] right-[6%] md:right-[18%] w-[280px] h-[280px] md:w-[420px] md:h-[420px] enso opacity-60 pointer-events-none" />
        {/* Left fade overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050208] via-[#050208]/85 to-transparent" />
        {/* Bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050208] to-transparent" />
      </div>

      {/* Vertical kanji watermark */}
      <div className="hidden md:flex absolute right-6 top-[18%] flex-col gap-1 vertical-kanji font-jp text-[#D4AF37]/60 text-sm tracking-[0.4em] z-10">
        <span>暗</span>
        <span>殺</span>
        <span>者</span>
      </div>

      {/* Massive watermark kanji */}
      <div
        className="absolute left-[-2%] bottom-[-6%] font-jp text-[28vw] md:text-[22vw] leading-none text-white/[0.025] pointer-events-none select-none"
        aria-hidden="true"
      >
        影猫
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-6 pt-12 md:pt-24 pb-32">
        <div className="col-span-12 md:col-span-7 lg:col-span-6 fade-up">
          {/* Tag */}
          <div className="flex items-center gap-4 mb-10">
            <span className="h-px w-10 bg-[#D4AF37]/60" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-mono">
              Genesis · Ethereum · 8,888
            </span>
          </div>

          <h1 className="font-display text-[#F9F6F0] text-6xl md:text-8xl lg:text-[9rem] font-light leading-[0.92] tracking-tight">
            Kage
            <br />
            <span className="italic text-[#9F7AEA]">Neko.</span>
          </h1>

          <p className="mt-10 max-w-xl text-[#A09BAC] text-base md:text-lg leading-relaxed font-light">
            A clan of <span className="text-[#F9F6F0]">8,888 shadow-bound felines</span>{" "}
            walking the moonlit edge between Edo legend and on-chain immortality.
            Forged in ink. Sealed in silence. Reborn on Ethereum.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              data-testid="hero-cta-mint"
              onClick={() => scrollTo("mint")}
              className="group inline-flex items-center gap-3 bg-[#9F7AEA] text-[#050208] px-7 py-4 text-[11px] uppercase tracking-[0.32em] font-semibold hover:bg-[#D4AF37] transition-all duration-500"
            >
              Enter the Shadow
              <ArrowDownRight
                size={16}
                strokeWidth={2}
                className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"
              />
            </button>
            <button
              data-testid="hero-cta-lore"
              onClick={() => scrollTo("about")}
              className="inline-flex items-center gap-3 border border-white/15 text-[#F9F6F0] px-7 py-4 text-[11px] uppercase tracking-[0.32em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-500"
            >
              Read the Lore
            </button>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-3 max-w-md gap-6">
            {[
              { k: "Supply", v: "8,888" },
              { k: "Price", v: "0.08 Ξ" },
              { k: "Chain", v: "Ethereum" },
            ].map((s) => (
              <div key={s.k} className="border-t border-white/10 pt-4">
                <div className="text-[10px] uppercase tracking-[0.32em] text-[#A09BAC]">
                  {s.k}
                </div>
                <div className="font-mono text-xl text-[#F9F6F0] mt-2">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[9px] tracking-[0.5em] uppercase text-[#A09BAC] font-mono">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-[#D4AF37] to-transparent animate-pulse" />
      </div>
    </section>
  );
}
