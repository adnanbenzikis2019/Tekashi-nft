import { Twitter, MessageCircle, ShoppingBag, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-white/5 bg-[#030106] noise-overlay"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-jp text-[#D4AF37] text-3xl">影</span>
              <span className="font-display text-2xl tracking-[0.32em] uppercase text-[#F9F6F0]">
                Kage Neko
              </span>
            </div>
            <p className="text-[#A09BAC] max-w-md leading-relaxed">
              A clan of shadow-bound felines. Forged in ink, sealed in silence,
              reborn on Ethereum.
            </p>
            <div className="mt-8 flex items-center gap-5">
              <a href="https://x.com/kageneko_nft" target="_blank" rel="noopener noreferrer" data-testid="footer-twitter" className="text-[#A09BAC] hover:text-[#9F7AEA] transition-colors" aria-label="Twitter">
                <Twitter size={18} strokeWidth={1.4} />
              </a>
              <button
                type="button"
                data-testid="footer-discord"
                title="Discord — Holders only"
                className="relative text-[#A09BAC] hover:text-[#D4AF37] transition-colors cursor-not-allowed"
                aria-label="Discord (Holders only)"
              >
                <MessageCircle size={18} strokeWidth={1.4} />
                <Lock size={10} strokeWidth={2} className="absolute -bottom-1 -right-1 text-[#D4AF37]" />
              </button>
              <a href="#" data-testid="footer-opensea" className="text-[#A09BAC] hover:text-[#D4AF37] transition-colors" aria-label="OpenSea">
                <ShoppingBag size={18} strokeWidth={1.4} />
              </a>
            </div>
          </div>

          <div className="col-span-6 md:col-span-2 md:col-start-8">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-5">
              Clan
            </div>
            <ul className="space-y-3 text-sm text-[#A09BAC]">
              <li><a href="#about" className="hover:text-[#F9F6F0] transition-colors">Lore</a></li>
              <li><a href="#collection" className="hover:text-[#F9F6F0] transition-colors">Collection</a></li>
              <li><a href="#roadmap" className="hover:text-[#F9F6F0] transition-colors">Roadmap</a></li>
              <li><a href="#faq" className="hover:text-[#F9F6F0] transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-5">
              Shrines
            </div>
            <ul className="space-y-3 text-sm text-[#A09BAC]">
              <li><a href="https://x.com/kageneko_nft" target="_blank" rel="noopener noreferrer" className="hover:text-[#F9F6F0] transition-colors">Twitter / X</a></li>
              <li><span className="text-[#4B455C] flex items-center gap-2">Discord <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/80">Holders only</span></span></li>
              <li><a href="#" className="hover:text-[#F9F6F0] transition-colors">OpenSea</a></li>
              <li><a href="#" className="hover:text-[#F9F6F0] transition-colors">Etherscan</a></li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-5">
              Seal
            </div>
            <div className="font-mono text-xs text-[#A09BAC] leading-relaxed">
              CONTRACT
              <br />
              <span className="text-[#F9F6F0] tracking-wider">0x000...kage</span>
            </div>
            <div className="font-jp text-[#9F7AEA]/40 text-3xl mt-6 tracking-[0.4em]">
              影猫
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#4B455C]">
            © 2026 Kage Neko Clan · All shadows reserved
          </span>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#4B455C]">
            Walk softly. Mint slowly.
          </span>
        </div>
      </div>
    </footer>
  );
}
