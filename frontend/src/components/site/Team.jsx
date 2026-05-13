import { Twitter } from "lucide-react";

const team = [
  { kanji: "黒", name: "Kuro", role: "Founder · Shadow Hand", bio: "Anonymous architect. Walks between contracts and katana." },
  { kanji: "墨", name: "Sumi", role: "Lead Artist", bio: "Inks every Neko by candlelight. Refuses to sign her work." },
  { kanji: "鉄", name: "Tetsu", role: "Smart Contract Smith", bio: "Forged the Genesis contract during three sleepless full moons." },
  { kanji: "風", name: "Kaze", role: "Community Wind", bio: "Carries the clan's voice across Twitter, Discord, and the realms beyond." },
];

export default function Team() {
  return (
    <section
      id="team"
      data-testid="team-section"
      className="relative py-32 md:py-40 noise-overlay border-t border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 md:col-span-7">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6">
              005 / Clan
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-light leading-[1] text-[#F9F6F0]">
              Four masked
              <br />
              <span className="italic text-[#9F7AEA]">behind the ink.</span>
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 text-[#A09BAC] leading-relaxed">
            The Kage Neko clan is forged by four anonymous shinobi. They will
            never reveal their faces. Their work is the only signature.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {team.map((m, i) => (
            <div
              key={m.name}
              data-testid={`team-member-${m.name.toLowerCase()}`}
              className="group bg-[#050208] p-8 md:p-10 hover:bg-[#0a0612] transition-colors duration-500 relative overflow-hidden"
            >
              {/* Large kanji watermark */}
              <span
                aria-hidden="true"
                className="absolute -bottom-8 -right-2 font-jp text-[12rem] leading-none text-[#9F7AEA]/[0.05] group-hover:text-[#D4AF37]/10 transition-colors duration-700 pointer-events-none select-none"
              >
                {m.kanji}
              </span>

              <div className="relative">
                <div className="h-1 w-10 bg-[#6B46C1] mb-8" />
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#A09BAC] mb-3">
                  0{i + 1}
                </div>
                <h3 className="font-display text-3xl text-[#F9F6F0] mb-1">{m.name}</h3>
                <div className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] mb-6">
                  {m.role}
                </div>
                <p className="text-sm text-[#A09BAC] leading-relaxed mb-8 min-h-[60px]">
                  {m.bio}
                </p>
                <a
                  href="#"
                  data-testid={`team-twitter-${m.name.toLowerCase()}`}
                  aria-label={`${m.name} on Twitter`}
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#A09BAC] hover:text-[#9F7AEA] transition-colors"
                >
                  <Twitter size={12} strokeWidth={1.5} />
                  Follow
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
