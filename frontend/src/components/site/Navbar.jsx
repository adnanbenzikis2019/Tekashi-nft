import { useEffect, useState } from "react";
import { Twitter, MessageCircle, ShoppingBag, Menu, X, Lock } from "lucide-react";

const links = [
  { label: "About", id: "about" },
  { label: "Collection", id: "collection" },
  { label: "Mint", id: "mint" },
  { label: "Roadmap", id: "roadmap" },
  { label: "FAQ", id: "faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[#050208]/80 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <button
          data-testid="logo-button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group"
        >
          <span className="font-jp text-[#D4AF37] text-2xl leading-none">影</span>
          <span className="font-display text-[#F9F6F0] tracking-[0.4em] text-xs uppercase">
            Kage&nbsp;Neko
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-${l.id}`}
              onClick={() => scrollTo(l.id)}
              className="text-[11px] uppercase tracking-[0.32em] text-[#A09BAC] hover:text-[#F9F6F0] transition-colors duration-300"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a href="https://x.com/kageneko_nft" target="_blank" rel="noopener noreferrer" data-testid="nav-twitter" className="text-[#A09BAC] hover:text-[#9F7AEA] transition-colors" aria-label="Twitter">
            <Twitter size={16} strokeWidth={1.4} />
          </a>
          <button
            type="button"
            data-testid="nav-discord"
            title="Discord — Holders only"
            className="relative text-[#A09BAC] hover:text-[#D4AF37] transition-colors cursor-not-allowed"
            aria-label="Discord (Holders only)"
          >
            <MessageCircle size={16} strokeWidth={1.4} />
            <Lock size={8} strokeWidth={2} className="absolute -bottom-1 -right-1 text-[#D4AF37]" />
          </button>
          <a href="#" data-testid="nav-opensea" className="text-[#A09BAC] hover:text-[#D4AF37] transition-colors" aria-label="OpenSea">
            <ShoppingBag size={16} strokeWidth={1.4} />
          </a>
          <button
            data-testid="nav-connect-wallet"
            onClick={() => scrollTo("mint")}
            className="ml-2 px-5 py-2.5 border border-[#9F7AEA]/40 text-[11px] uppercase tracking-[0.28em] text-[#F9F6F0] hover:bg-[#9F7AEA]/15 hover:border-[#9F7AEA] transition-all duration-300"
          >
            Connect
          </button>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          className="lg:hidden text-[#F9F6F0]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/5 bg-[#050208]/95 backdrop-blur-md">
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <button
                key={l.id}
                data-testid={`nav-mobile-${l.id}`}
                onClick={() => scrollTo(l.id)}
                className="text-left text-sm uppercase tracking-[0.3em] text-[#A09BAC] hover:text-[#F9F6F0]"
              >
                {l.label}
              </button>
            ))}
            <button
              data-testid="nav-mobile-connect"
              onClick={() => scrollTo("mint")}
              className="mt-3 px-5 py-3 border border-[#9F7AEA]/40 text-xs uppercase tracking-[0.28em] text-[#F9F6F0]"
            >
              Connect Wallet
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
