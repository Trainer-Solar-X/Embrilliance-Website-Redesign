import { ArrowRight } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { MachineHoop } from "./MachineHoop";
import { PageHeader } from "./PageShell";
import { seeAllButton } from "./buttonStyles";
import brianBailieImage from "figma:asset/5a1d402c08e51a1fcbe05335222011754a2b91b9.png";

/*
 * Copy here sticks to what the site already says about Brian and the brand.
 * Replace the story paragraphs with Embrilliance's own "about" text before launch.
 */
export function AboutPage() {
  const { navigate } = useNavigation();

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Embroidery for the"
        highlight="rest of us."
        intro="Fun, easy, affordable software for hobbyists and pros alike."
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
        <figure className="relative mx-auto w-full max-w-[26rem] pb-12 pl-8 pr-6 pt-4 sm:pl-12">
          <div
            aria-hidden
            className="absolute bottom-6 left-12 right-0 top-10 rounded-[2.25rem] border-[3px] border-ink bg-tangerine outline-2 outline-dashed outline-cream/50 -outline-offset-[12px] sm:left-16"
          />
          <MachineHoop className="relative">
            <img
              src={brianBailieImage}
              alt="Brian Bailie, founder of Embrilliance, teaching a class"
              className="aspect-[4/5] w-full object-cover object-[62%_30%]"
            />
          </MachineHoop>
          <figcaption className="absolute bottom-0 right-0 max-w-[15rem] -rotate-2 rounded-2xl border-[3px] border-ink bg-cream px-5 py-4 text-ink shadow-[6px_6px_0_var(--ink)]">
            <p className="font-display text-lg uppercase leading-tight">Brian Bailie</p>
            <p className="text-sm font-bold text-ink-soft">Founder, Embrilliance</p>
          </figcaption>
        </figure>

        <div>
          <p className="mb-3 eyebrow">Meet the founder</p>
          <h2 className="font-display text-4xl uppercase leading-[0.95] text-ink md:text-5xl">
            “You are smart and creative.{" "}
            <span className="text-thread">You can do this!</span>”
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              Brian Bailie founded Embrilliance on a simple idea: embroidery software should be fun,
              easy and affordable, whether you're editing your first design or digitizing commercial
              logos.
            </p>
            <p>
              That's why every license includes both the Mac and Windows versions, there are no
              dongles to plug in or lose, and every title comes with a 90-day money-back guarantee.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => navigate("products")}
              className="btn-patch inline-flex items-center gap-2 rounded-full bg-thread px-7 py-3.5 font-extrabold text-cream hover:bg-thread-deep"
            >
              Shop the software
              <ArrowRight className="h-5 w-5" />
            </button>
            <button onClick={() => navigate("newsletter")} className={seeAllButton}>
              Join the newsletter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
