import { ArrowRight, Check } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { MachineHoop } from "./MachineHoop";
import brianBailieImage from "figma:asset/5a1d402c08e51a1fcbe05335222011754a2b91b9.png";

const promises = ["Mac + Windows", "No dongles", "90-day guarantee"];

export function Hero() {
  const { navigate } = useNavigation();

  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-cream text-ink">
      {/* ---- light overlay: glow, a pale-teal diagonal panel and a faint design grid ---- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(60rem 36rem at 18% 30%, rgb(255 255 255 / 0.85), transparent 70%)",
            "linear-gradient(104deg, transparent 0 56%, rgb(220 239 235 / 0.9) 56% 100%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(15 110 110 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(15 110 110 / 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          backgroundPosition: "center top",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-12 md:py-20 lg:gap-16">
        <div>
          <p className="eyebrow mb-4">Embroidery software for Mac &amp; Windows</p>
          <h1 className="font-display text-[clamp(2.6rem,6.2vw,4.6rem)] uppercase leading-[0.95] tracking-tight">
            Embroidery for the{" "}
            <em className="relative inline-block -rotate-3 text-[1.15em] normal-case text-thread">
              {/* a satin-stitch highlight behind the word */}
              <span aria-hidden className="absolute inset-x-[-0.12em] bottom-[0.08em] -z-0 h-[0.38em] -rotate-1 rounded-sm bg-sunflower" />
              <span className="relative">rest</span>
            </em>{" "}
            of us!
          </h1>
          <p className="mt-7 max-w-[32rem] text-lg leading-relaxed text-ink-soft">
            Fun, easy, affordable software for hobbyists and pros alike: edit, letter, and digitize
            your own designs, from your first applique to commercial logos.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              onClick={() => navigate("products")}
              className="btn-patch inline-flex items-center gap-2 rounded-full bg-thread px-7 py-3.5 text-lg font-extrabold text-cream"
            >
              Shop the software
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => navigate("products")}
              className="font-bold text-ink underline decoration-tangerine decoration-dashed decoration-[3px] underline-offset-[7px] hover:text-thread"
            >
              Try Express Mode free
            </button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm font-extrabold">
                <span aria-hidden className="grid h-6 w-6 place-items-center rounded-md border-2 border-ink bg-sunflower">
                  <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/*
          Photo area: the hoop on a teal swatch, a sticker on one corner and the quote
          on the opposite one. Padding keeps both inside the frame at any width.
        */}
        <figure className="relative mx-auto w-full max-w-[30rem] pb-16 pl-8 pr-8 pt-10 sm:pl-12 sm:pr-10">
          {/* teal fabric swatch, offset evenly behind the hoop */}
          <div
            aria-hidden
            className="absolute bottom-8 left-12 right-2 top-14 rounded-[2.25rem] border-[3px] border-ink bg-thread outline-2 outline-dashed outline-cream/50 -outline-offset-[12px] sm:left-16 sm:right-4"
          />

          <MachineHoop className="relative">
            <img
              src={brianBailieImage}
              alt="Brian Bailie, founder of Embrilliance, teaching a class"
              className="aspect-[4/5] w-full object-cover object-[62%_30%]"
            />
          </MachineHoop>

          {/* top left: sticker, overlapping the hoop's corner with room to breathe */}
          <div className="badge-patch absolute left-0 top-0 h-28 w-28 -rotate-12 bg-sunflower text-ink shadow-[4px_4px_0_var(--ink)] sm:h-32 sm:w-32">
            <span className="font-round flex flex-col items-center leading-none">
              <span className="text-[1.5rem] sm:text-[1.8rem]">Happy</span>{" "}
              <span className="mt-0.5 text-[1.02rem] text-thread sm:text-[1.2rem]">stitching!</span>
            </span>
          </div>

          {/* bottom right: quote */}
          <figcaption className="absolute bottom-0 right-0 max-w-[15.5rem] -rotate-2 rounded-2xl border-[3px] border-ink bg-cream px-5 py-4 text-ink shadow-[6px_6px_0_var(--ink)]">
            <p className="text-base font-semibold leading-snug sm:text-lg">
              “You are smart and creative. <span className="whitespace-nowrap font-extrabold text-thread">You can do this!</span>”
            </p>
            <p className="mt-2 text-sm font-bold text-ink-soft">Brian Bailie, founder</p>
          </figcaption>
        </figure>
      </div>

      {/* running stitch along the hem */}
      <div aria-hidden className="absolute inset-x-0 bottom-5 border-t-[3px] border-dashed border-thread/40" />
    </section>
  );
}
