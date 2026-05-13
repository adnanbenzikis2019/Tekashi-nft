import { useEffect, useState } from "react";
import { ArrowDownRight } from "lucide-react";

const HERO_IMAGES = [
  "https://customer-assets.emergentagent.com/job_1191087c-b054-4efe-aa2b-502e68e4d8fe/artifacts/xbw8xivj_179c687d-a660-49f1-9333-4318faa29798.png",
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/xddp8fpv_cbc470d0-39a1-465b-bee4-7e806d301e0c.png",
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/17yq1n7h_561c5b20-0cf3-4f1d-94a2-477fea8da46e.png",
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/nhvt54z7_5dbe968f-f3a5-4843-b6be-6dfa937936cd.png",
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/c86i0s4x_2825c785-45af-4569-b66e-721a245aff07.png",
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/eg5cz3bt_85b1ffe0-db82-4feb-8455-6db5cd448a92.png",
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/hqd1c11o_3ebec5c7-c07c-4449-a6ef-d60c9f0f6570.png",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    // Preload
    HERO_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % HERO_IMAGES.length);
    }, 4200);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full overflow-hidden noise-overlay pt-24"
    >
      {/* Background art slideshow */}
      <div className="absolute inset-0">
        <div
          className="absolute right-[-6%] top-[2%] w-[78%] md:w-[58%] aspect-square"
          style={{
            maskImage:
              "radial-gradient(ellipse at 60% 40%, #000 55%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 60% 40%, #000 55%, transparent 78%)",
          }}
          aria-hidden="true"
        >
          {HERO_IMAGES.map((src, i) => (
            <div
              key={src}
              data-testid={`hero-slide-${i}`}
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-[1600ms] ease-in-out"
              style={{
                backgroundImage: `url(${src})`,
                opacity: i === idx ? 0.95 : 0,
                transform: i === idx ? "scale(1)" : "scale(1.04)",
                transition:
                  "opacity 1600ms ease-in-out, transform 6000ms ease-out",
              }}
            />
          ))}
        </div>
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
          <div className="flex items-center gap-4 mb-10">
            <span className="h-px w-10 bg-[#D4AF37]/60" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-mono">
              Genesis · Ethereum · Supply TBA
            </span>
          </div>

          <h1 className="font-display text-[#F9F6F0] text-6xl md:text-8xl lg:text-[9rem] font-light leading-[0.92] tracking-tight">
            Kage
            <br />
            <span className="italic text-[#EF4444]">Neko.</span>
          </h1>

          <p className="mt-10 max-w-xl text-[#A09BAC] text-base md:text-lg leading-relaxed font-light">
            A clan of <span className="text-[#F9F6F0]">shadow-bound felines</span>{" "}
            walking the moonlit edge between Edo legend and on-chain immortality.
            Forged in ink. Sealed in silence. Reborn on Ethereum.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              data-testid="hero-cta-mint"
              onClick={() => scrollTo("mint")}
              className="group inline-flex items-center gap-3 bg-[#EF4444] text-[#050208] px-7 py-4 text-[11px] uppercase tracking-[0.32em] font-semibold hover:bg-[#D4AF37] transition-all duration-500"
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

          <div className="mt-16 grid grid-cols-3 max-w-md gap-6">
            {[
              { k: "Supply", v: "TBA" },
              { k: "OG Mint", v: "Free" },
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

      {/* Slide indicators */}
      <div className="absolute bottom-24 right-8 md:right-16 z-10 hidden md:flex items-center gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            data-testid={`hero-indicator-${i}`}
            onClick={() => setIdx(i)}
            aria-label={`Show Neko ${i + 1}`}
            className={`h-px transition-all duration-500 ${
              i === idx ? "w-10 bg-[#EF4444]" : "w-5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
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
