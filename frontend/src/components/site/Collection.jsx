import { Lock } from "lucide-react";

const HERO_IMG =
  "https://customer-assets.emergentagent.com/job_1191087c-b054-4efe-aa2b-502e68e4d8fe/artifacts/xbw8xivj_179c687d-a660-49f1-9333-4318faa29798.png";
const NEKO_SAMURAI =
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/xddp8fpv_cbc470d0-39a1-465b-bee4-7e806d301e0c.png";
const NEKO_SHINOBI =
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/17yq1n7h_561c5b20-0cf3-4f1d-94a2-477fea8da46e.png";
const NEKO_RONIN =
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/nhvt54z7_5dbe968f-f3a5-4843-b6be-6dfa937936cd.png";
const NEKO_MUJIHI =
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/c86i0s4x_2825c785-45af-4569-b66e-721a245aff07.png";
const NEKO_SAKURA =
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/eg5cz3bt_85b1ffe0-db82-4feb-8455-6db5cd448a92.png";
const NEKO_YUREI =
  "https://customer-assets.emergentagent.com/job_kage-inspire/artifacts/hqd1c11o_3ebec5c7-c07c-4449-a6ef-d60c9f0f6570.png";

const cards = [
  { id: "001", name: "Tsukimi", rarity: "Legendary", kanji: "暗", img: HERO_IMG },
  { id: "002", name: "Hanzō", rarity: "Mythic", kanji: "侍", img: NEKO_SAMURAI },
  { id: "003", name: "Yami", rarity: "Legendary", kanji: "忍", img: NEKO_SHINOBI },
  { id: "004", name: "Rōnin", rarity: "Epic", kanji: "浪", img: NEKO_RONIN },
  { id: "005", name: "Mujihi", rarity: "Mythic", kanji: "慈", img: NEKO_MUJIHI },
  { id: "006", name: "Sakura", rarity: "Legendary", kanji: "武", img: NEKO_SAKURA },
  { id: "007", name: "Yūrei", rarity: "Mythic", kanji: "幽", img: NEKO_YUREI },
  { id: "008", name: "—", rarity: "Rare", kanji: "謎" },
];

function RarityTag({ rarity }) {
  const color =
    rarity === "Legendary" || rarity === "Mythic"
      ? "text-[#D4AF37] border-[#D4AF37]/40"
      : rarity === "Epic"
      ? "text-[#EF4444] border-[#EF4444]/40"
      : "text-[#A09BAC] border-white/15";
  return (
    <span
      className={`px-2.5 py-1 text-[9px] tracking-[0.3em] uppercase border ${color}`}
    >
      {rarity}
    </span>
  );
}

export default function Collection() {
  return (
    <section
      id="collection"
      data-testid="collection-section"
      className="relative py-32 md:py-40 noise-overlay border-t border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6">
              002 / Collection
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-light leading-[1] text-[#F9F6F0]">
              Supply
              <br />
              <span className="italic text-[#EF4444]">to be</span>
              <br />
              announced.
            </h2>
          </div>
          <p className="md:max-w-sm text-[#A09BAC] leading-relaxed">
            Each Neko is hand-inked, then forged into a one-of-one on Ethereum.
            OG mint is free — and every OG earns $NEKO. Final clan size will be
            revealed on the night of the full moon.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {cards.map((c, i) => (
            <div
              key={c.id}
              data-testid={`nft-card-${c.id}`}
              className="group relative aspect-[9/13] bg-[#0a0612] border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 overflow-hidden"
              style={{ animation: `fade-up 0.9s ${i * 0.05}s both ease-out` }}
            >
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                <span className="font-mono text-[10px] text-[#A09BAC]">
                  #{c.id}
                </span>
                <RarityTag rarity={c.rarity} />
              </div>

              {c.img ? (
                <div className="absolute inset-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-[1200ms]"
                    style={{ backgroundImage: `url(${c.img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050208] via-transparent to-transparent" />
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="absolute inset-6 enso opacity-30" />
                  <span className="font-jp text-[#EF4444]/30 group-hover:text-[#D4AF37]/60 transition-colors duration-700 text-[7rem] leading-none">
                    {c.kanji}
                  </span>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-4 z-10 flex items-end justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-[#A09BAC]">
                    Neko
                  </div>
                  <div className="font-display text-lg text-[#F9F6F0]">
                    {c.name}
                  </div>
                </div>
                {!c.img && (
                  <Lock
                    size={14}
                    strokeWidth={1.4}
                    className="text-[#A09BAC] group-hover:text-[#D4AF37] transition-colors"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#"
            data-testid="collection-view-all"
            className="inline-block text-[11px] uppercase tracking-[0.4em] text-[#A09BAC] hover:text-[#D4AF37] transition-colors border-b border-[#A09BAC]/30 hover:border-[#D4AF37] pb-1"
          >
            View Full Roster on OpenSea →
          </a>
        </div>
      </div>
    </section>
  );
}
