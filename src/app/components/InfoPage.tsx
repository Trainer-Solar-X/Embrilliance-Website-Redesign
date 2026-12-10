import { ArrowRight, Scissors } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { MachineHoop } from "./MachineHoop";
import { PageHeader } from "./PageShell";
import { seeAllButton } from "./buttonStyles";

/**
 * Placeholder for links whose real content isn't written yet (system requirements,
 * legal pages, articles...). Navigate here with { title } as page data.
 */
export function InfoPage() {
  const { navigate, pageData } = useNavigation();
  const title: string = pageData?.title ?? "This page";

  return (
    <>
      <PageHeader eyebrow="Coming soon" title={title} />

      <div className="mx-auto max-w-xl px-5 py-16 text-center sm:px-8 md:py-24">
        <MachineHoop size="sm" className="mx-auto w-40">
          <div className="grid h-24 place-items-center">
            <Scissors className="h-9 w-9 text-thread" strokeWidth={2.5} />
          </div>
        </MachineHoop>
        <h2 className="mt-8 font-display text-3xl uppercase leading-none text-ink">Still in the hoop.</h2>
        <p className="mt-3 text-ink-soft">
          We're still stitching this page. In the meantime, we're happy to answer questions directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate("contact")}
            className="btn-patch inline-flex items-center gap-2 rounded-full bg-thread px-7 py-3.5 font-extrabold text-cream hover:bg-thread-deep"
          >
            Contact us
            <ArrowRight className="h-5 w-5" />
          </button>
          <button onClick={() => navigate("home")} className={seeAllButton}>
            Back to home
          </button>
        </div>
      </div>
    </>
  );
}
