const phases = [
  {
    n: "I",
    kanji: "創",
    title: "Genesis — Ink the Clan",
    desc: "Reveal the lore. Open the whitelist scrolls. The first 8,888 souls are sealed onto Ethereum.",
    status: "active",
  },
  {
    n: "II",
    kanji: "現",
    title: "Reveal — Step from Shadow",
    desc: "On the full moon, every Neko unmasks. Traits and rarity tags become permanent.",
    status: "upcoming",
  },
  {
    n: "III",
    kanji: "守",
    title: "Staking — The Vow",
    desc: "Stake your Neko at the moonlit shrine. Earn $KAGE, the in-clan currency of silence.",
    status: "upcoming",
  },
  {
    n: "IV",
    kanji: "伝",
    title: "Lore Expansion — The Scrolls",
    desc: "Animated lore drops, physical hanko stamps, and the second clan: Kage Inu.",
    status: "future",
  },
];

export default function Roadmap() {
  return (
    <section
      id="roadmap"
      data-testid="roadmap-section"
      className="relative py-32 md:py-40 noise-overlay border-t border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 md:col-span-6">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6">
              004 / Roadmap
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-light leading-[1] text-[#F9F6F0]">
              The path of
              <br />
              <span className="italic text-[#EF4444]">four moons.</span>
            </h2>
          </div>
        </div>

        <div className="relative">
          {/* center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B91C1C] via-[#B91C1C]/30 to-transparent" />

          <div className="space-y-16 md:space-y-24">
            {phases.map((p, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={p.n}
                  data-testid={`roadmap-phase-${p.n}`}
                  className="relative grid grid-cols-12 gap-6 items-start"
                >
                  {/* Diamond node */}
                  <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2">
                    <div className="relative">
                      <div className="w-3 h-3 bg-[#D4AF37] rotate-45 shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
                      {p.status === "active" && (
                        <div className="absolute inset-0 w-3 h-3 bg-[#D4AF37] rotate-45 animate-ping opacity-60" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`pl-12 md:pl-0 col-span-12 md:col-span-5 ${
                      left ? "" : "md:col-start-8"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-4 mb-4 ${
                        left ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="font-jp text-3xl text-[#EF4444]">
                        {p.kanji}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#A09BAC]">
                        Phase {p.n}
                      </span>
                      {p.status === "active" && (
                        <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] border border-[#D4AF37]/40 px-2 py-0.5">
                          Now
                        </span>
                      )}
                    </div>
                    <h3
                      className={`font-display text-3xl md:text-4xl font-light text-[#F9F6F0] mb-3 ${
                        left ? "md:text-right" : ""
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`text-[#A09BAC] leading-relaxed ${
                        left ? "md:text-right" : ""
                      }`}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
