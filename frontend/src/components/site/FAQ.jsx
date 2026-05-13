import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    q: "What is KAGE NEKO?",
    a: "KAGE NEKO is a collection of hand-inked shadow cat warriors minted on the Ethereum blockchain. Every Neko carries unique traits drawn from Edo-period mythology, samurai lore, and the silence between heartbeats.",
  },
  {
    q: "When does mint open?",
    a: "Mint opens on the next recorded full moon — date is locked in the countdown above. OG holders enter first, followed by a public phase if supply remains.",
  },
  {
    q: "How much is a Neko?",
    a: "OG mint is FREE. Every OG Neko earns $NEKO — the in-clan token paid out simply for holding. No gas wars. No hidden fees. Final supply will be announced before the moon turns full.",
  },
  {
    q: "How were the Nekos made?",
    a: "Each piece was hand-painted in a traditional ink-on-paper style by our lead artist Sumi, then assembled into unique combinations. No AI generation. No copy-paste.",
  },
  {
    q: "What can I do with my Neko?",
    a: "Holding an OG Neko earns you $NEKO automatically. After reveal you may stake at the moonlit shrine for boosted yield, gain full commercial rights to your character, and enter the private clan Discord.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="relative py-32 md:py-40 noise-overlay border-t border-white/5"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 md:col-span-7">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6">
              006 / Questions
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-light leading-[1] text-[#F9F6F0]">
              Whispers
              <br />
              <span className="italic text-[#9F7AEA]">from the gate.</span>
            </h2>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="w-full"
          data-testid="faq-accordion"
        >
          {items.map((it, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              data-testid={`faq-item-${i}`}
              className="border-b border-white/10 first:border-t"
            >
              <AccordionTrigger className="py-7 text-left hover:no-underline group">
                <div className="flex items-center gap-6 w-full">
                  <span className="font-mono text-xs text-[#D4AF37] w-10">
                    0{i + 1}
                  </span>
                  <span className="font-display text-xl md:text-2xl text-[#F9F6F0] group-hover:text-[#9F7AEA] transition-colors duration-300 flex-1">
                    {it.q}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-7 pl-16 pr-4">
                <p className="text-[#A09BAC] text-base leading-relaxed max-w-2xl">
                  {it.a}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
