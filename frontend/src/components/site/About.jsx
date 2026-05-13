export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-32 md:py-40 noise-overlay"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-8 md:gap-16">
        <div className="col-span-12 md:col-span-4 fade-up">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37]">
              001 / Lore
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-[#F9F6F0]">
            The shadow
            <br />
            <span className="italic text-[#9F7AEA]">remembers.</span>
          </h2>
          <div className="mt-8 font-jp text-[#D4AF37]/70 text-xs tracking-[0.5em]">
            影 · 猫 · 一族
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-8 fade-up">
          <p className="text-lg md:text-xl text-[#F9F6F0] leading-relaxed font-light">
            In the final hours of the Edo era, when lantern light failed and the
            samurai sheathed their blades for the last time, a different order
            slipped between the rooftops — silent, fur-cloaked, eyes lit with violet
            fire.
          </p>
          <p className="text-base md:text-lg text-[#A09BAC] leading-relaxed font-light">
            They were the <span className="text-[#F9F6F0]">Kage Neko</span> — the
            Shadow Cats. Eight thousand eight hundred and eighty-eight feline
            warriors sworn to no shōgun, bound only to the moon and to each
            other. For centuries their names were carved into wooden tags and
            then burned. Tonight, those names return — etched instead onto an
            immutable ledger.
          </p>

          <div className="brush my-12" />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                k: "Origin",
                v: "Edo, 1867",
                jp: "江戸",
              },
              {
                k: "Order",
                v: "Shadow Clan",
                jp: "影一族",
              },
              {
                k: "Vows",
                v: "Silence · Moon · Steel",
                jp: "三誓",
              },
            ].map((b) => (
              <div key={b.k}>
                <div className="font-jp text-[#9F7AEA]/70 text-sm mb-3">{b.jp}</div>
                <div className="text-[10px] uppercase tracking-[0.32em] text-[#A09BAC] mb-2">
                  {b.k}
                </div>
                <div className="font-display text-xl text-[#F9F6F0]">{b.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
