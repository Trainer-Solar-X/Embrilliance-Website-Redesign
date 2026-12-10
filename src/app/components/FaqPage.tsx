import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { useNavigation } from "./AppRouter";
import { PageHeader } from "./PageShell";
import { seeAllButton } from "./buttonStyles";
import { levels } from "../data/stitchartist";

/**
 * Answers only repeat what the rest of the site already says (promises row,
 * level cards, products page), so nothing here is new or unverified.
 */
function useFaqs(): { q: string; a: ReactNode }[] {
  const { navigate } = useNavigation();
  const link = "font-bold text-thread underline decoration-dashed decoration-2 underline-offset-4 hover:text-thread-deep";

  return [
    {
      q: "Does it run on Mac or Windows?",
      a: "Both. The Mac and Windows versions come with every license, so you can stitch on whichever computer you have.",
    },
    {
      q: "Do I need a dongle?",
      a: "No. There's nothing to plug in or lose: install the software and start stitching.",
    },
    {
      q: "Can I try it before I buy?",
      a: (
        <>
          Yes. Start free with Express Mode, then add titles as you need them.{" "}
          <button className={link} onClick={() => navigate("products")}>
            See the software
          </button>
          .
        </>
      ),
    },
    {
      q: "Which StitchArtist level should I start with?",
      a: (
        <>
          Each level includes everything below it.{" "}
          {levels.map((l, i) => (
            <span key={l.level}>
              Level {l.level} is {l.audience.toLowerCase()}, {l.price}{i < levels.length - 1 ? "; " : ". "}
            </span>
          ))}
          <button className={link} onClick={() => navigate("stitchartist-level-1")}>
            Compare the levels
          </button>
          .
        </>
      ),
    },
    {
      q: "Can I use it for designs I sell?",
      a: "A commercial license is included.",
    },
    {
      q: "What if it's not for me?",
      a: "There's a 90-day money-back guarantee. Not for you? Your money back, no fuss.",
    },
  ];
}

export function FaqPage() {
  const { navigate } = useNavigation();
  const faqs = useFaqs();

  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="Frequently asked"
        highlight="questions."
        intro="The quick answers. If yours isn't here, we're happy to help."
      />

      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-20">
        <ul className="space-y-4">
          {faqs.map((f) => (
            <li key={f.q}>
              <details className="group rounded-2xl border-[3px] border-ink bg-paper shadow-[5px_5px_0_var(--ink)] open:bg-paper">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 font-display text-lg uppercase leading-tight text-ink marker:hidden hover:text-thread [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 border-ink bg-sunflower transition-transform group-open:rotate-45"
                  >
                    <Plus className="h-4 w-4" strokeWidth={3} />
                  </span>
                </summary>
                <div className="border-t-2 border-dashed border-seam px-6 pb-6 pt-4 leading-relaxed text-ink-soft">{f.a}</div>
              </details>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-start gap-5 rounded-3xl border-[3px] border-ink bg-thread p-7 text-cream shadow-[6px_6px_0_var(--ink)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl uppercase leading-none">Still stuck?</p>
            <p className="mt-2 text-cream/85">Send us a message and we'll help you out.</p>
          </div>
          <button onClick={() => navigate("contact")} className={`${seeAllButton} !bg-cream hover:!bg-sunflower`}>
            Contact us
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
