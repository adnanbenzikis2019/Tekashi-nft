import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// Countdown kept for future re-enable. Currently mint date is TBA so cells render 00.
// eslint-disable-next-line no-unused-vars
function useCountdown(targetIso) {
  const target = useMemo(() => new Date(targetIso).getTime(), [targetIso]);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s, finished: diff === 0 };
}

function Cell({ value, label, testid }) {
  return (
    <div
      className="flex-1 min-w-[68px] md:min-w-[110px] border border-white/10 bg-[#0a0612] px-3 py-5 md:px-6 md:py-8 text-center hover:border-[#EF4444]/40 transition-colors"
      data-testid={testid}
    >
      <div className="font-mono text-3xl md:text-5xl text-[#F9F6F0] tabular-nums">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-2 text-[9px] md:text-[10px] tracking-[0.4em] uppercase text-[#A09BAC]">
        {label}
      </div>
    </div>
  );
}

export default function Mint() {
  const [stats, setStats] = useState({
    total_supply: "TBA",
    minted: 0,
    price_label: "OG · Free · Earn $NEKO",
    max_per_wallet: "TBA",
    mint_date_iso: "2026-09-21T20:00:00Z",
    chain: "Ethereum",
  });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    axios
      .get(`${API}/mint/stats`)
      .then((r) => {
        if (!cancelled) setStats(r.data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const cd = { d: 0, h: 0, m: 0, s: 0, finished: false };

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Enter a valid email, shinobi.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/waitlist`, { email, source: "mint" });
      toast.success("You are sealed into the clan ledger.");
      setEmail("");
    } catch {
      toast.error("The shadow wavered. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="mint"
      data-testid="mint-section"
      className="relative py-32 md:py-40 noise-overlay border-t border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 md:gap-16">
          {/* Left meta */}
          <div className="col-span-12 md:col-span-4 fade-up">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6">
              003 / Mint
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-[1.05] text-[#F9F6F0]">
              When the moon
              <br />
              <span className="italic text-[#EF4444]">turns full.</span>
            </h2>

            <div className="mt-10 space-y-5">
              {[
                ["Supply", stats.total_supply],
                ["OG Price", "Free"],
                ["Reward", "Earn $NEKO"],
                ["Max / Wallet", stats.max_per_wallet],
                ["Chain", stats.chain],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span className="text-[10px] uppercase tracking-[0.32em] text-[#A09BAC]">
                    {k}
                  </span>
                  <span className="font-mono text-sm text-[#F9F6F0]">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right countdown + cta */}
          <div className="col-span-12 md:col-span-8 relative">
            <div className="relative border border-white/10 bg-[#050208] p-8 md:p-14 overflow-hidden glow-pulse">
              {/* corner glows */}
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#EF4444] rounded-full blur-[140px] opacity-15 pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#D4AF37] rounded-full blur-[140px] opacity-10 pointer-events-none" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
                  <span className="text-[10px] tracking-[0.4em] uppercase text-[#EF4444] font-mono">
                    Mint date · TBA
                  </span>
                </div>

                <div className="flex gap-2 md:gap-4">
                  <Cell value={cd.d} label="Days" testid="cd-days" />
                  <Cell value={cd.h} label="Hours" testid="cd-hours" />
                  <Cell value={cd.m} label="Min" testid="cd-min" />
                  <Cell value={cd.s} label="Sec" testid="cd-sec" />
                </div>

                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <button
                    data-testid="mint-coming-soon-btn"
                    disabled
                    aria-disabled="true"
                    className="px-8 py-4 bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#EF4444] text-[11px] uppercase tracking-[0.4em] cursor-not-allowed"
                  >
                    Mint · Coming Soon
                  </button>
                  <form
                    onSubmit={submit}
                    noValidate
                    className="flex-1 flex items-stretch border border-white/15 focus-within:border-[#EF4444]/60 transition-colors"
                  >
                    <input
                      data-testid="waitlist-email-input"
                      type="email"
                      placeholder="enter the shadow ledger — your@email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 bg-transparent px-5 py-3.5 text-sm text-[#F9F6F0] placeholder:text-[#A09BAC]/60 outline-none"
                    />
                    <button
                      type="submit"
                      data-testid="waitlist-submit-btn"
                      disabled={loading}
                      className="px-6 bg-[#F9F6F0] text-[#050208] text-[11px] uppercase tracking-[0.32em] font-semibold hover:bg-[#D4AF37] transition-colors disabled:opacity-50"
                    >
                      {loading ? "…" : "Join"}
                    </button>
                  </form>
                </div>

                <p className="mt-6 text-xs text-[#A09BAC] leading-relaxed max-w-lg">
                  Whitelist closes at the new moon. No gas wars. No bots. The
                  clan opens once, then closes for good.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
