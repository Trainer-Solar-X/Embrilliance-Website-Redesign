import { useState } from "react";
import { ArrowRight, Check, ChevronRight, Expand } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { FeatureComparison } from "./Categories";
import { ImageGalleryLightbox } from "./ImageGalleryLightbox";
import {
  levelPages,
  levels,
  stitchTypes,
  toolsAndMethods,
  type Level,
} from "../data/stitchartist";

const linkStyle =
  "font-bold text-ink underline decoration-thread decoration-dashed decoration-2 underline-offset-[6px] hover:text-thread";

function priceNumber(price: string) {
  return Number(price.replace(/[^0-9.]/g, ""));
}

/** Pill switcher so shoppers can hop between levels without going back. */
function LevelSwitcher({ current }: { current: Level }) {
  const { navigate } = useNavigation();
  return (
    <nav aria-label="StitchArtist levels" className="inline-flex rounded-full bg-linen p-1">
      {levels.map((l) => {
        const active = l.level === current;
        return (
          <button
            key={l.level}
            onClick={() => navigate(l.page)}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-bold transition-colors sm:px-5 ${
              active ? "bg-paper text-ink shadow-sm" : "text-ink-soft hover:text-ink"
            }`}
          >
            Level {l.level}
          </button>
        );
      })}
    </nav>
  );
}

function BuyButtons({ level }: { level: Level }) {
  const { navigate, addToCart } = useNavigation();
  const info = levels[level - 1];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <button
        onClick={() => {
          addToCart({ id: `stitchartist-${level}`, name: info.name, price: priceNumber(info.price), image: info.image });
          navigate("cart");
        }}
        className="inline-flex items-center gap-2 btn-patch rounded-full bg-thread px-7 py-3.5 font-bold text-white shadow-[0_8px_20px_-8px_rgba(15,110,110,0.55)] transition-colors hover:bg-thread-deep"
      >
        Buy now · {info.price}
      </button>
      <button className={linkStyle} onClick={() => navigate("info", { title: "StitchArtist free demo" })}>
        Try the free demo
      </button>
    </div>
  );
}

function newFeatureCount(level: Level) {
  return [...stitchTypes, ...toolsAndMethods].filter((f) => f.from === level).length;
}

export function StitchArtistLevelPage({ level }: { level: Level }) {
  const { navigate } = useNavigation();
  const info = levels[level - 1];
  const page = levelPages[level];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const newStitches = stitchTypes.filter((f) => f.from === level);
  const newTools = toolsAndMethods.filter((f) => f.from === level);

  return (
    <div className="bg-cream">
      {/* ---------- Hero ---------- */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ol className="flex items-center gap-1.5 text-sm font-semibold text-ink-soft">
            <li>
              <button onClick={() => navigate("products")} className="hover:text-thread">
                Software
              </button>
            </li>
            <ChevronRight className="h-4 w-4" aria-hidden />
            <li>StitchArtist</li>
            <ChevronRight className="h-4 w-4" aria-hidden />
            <li className="text-ink" aria-current="page">
              Level {level}
            </li>
          </ol>
          <LevelSwitcher current={level} />
        </div>

        <div className="mt-12 grid items-center gap-14 md:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="mb-4 eyebrow">
              StitchArtist digitizing · {info.audience}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[1.03] tracking-tight text-ink">
              {info.name.replace(/ Level \d/, "")}{" "}
              <em className="font-medium italic text-thread">Level {level}</em>
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">{page.tagline}</p>

            <div className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-5xl font-semibold text-ink">{info.price}</span>
              <span className="text-ink-soft">one-time purchase · Mac &amp; Windows</span>
            </div>
            <div className="mt-7">
              <BuyButtons level={level} />
            </div>

            <ul className="mt-10 grid gap-x-6 gap-y-2.5 border-t-2 border-dashed border-seam pt-6 sm:grid-cols-2">
              {page.included.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.95rem] text-ink">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-thread" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="stitch-border grid place-items-center rounded-3xl bg-paper p-10 shadow-[0_24px_60px_-28px_rgba(43,37,32,0.45)]">
              <img
                src={info.image}
                alt={`${info.name} product box`}
                className="h-64 w-auto -rotate-3 object-contain drop-shadow-xl"
              />
            </div>
            {page.screenshots.length > 0 && (
              <div className="mt-5 grid grid-cols-3 gap-3">
                {page.screenshots.map((s, i) => (
                  <button
                    key={s.title}
                    onClick={() => setLightboxIndex(i)}
                    className="group relative overflow-hidden rounded-xl border border-seam bg-paper"
                    aria-label={`Enlarge screenshot: ${s.title}`}
                  >
                    <img src={s.src} alt={s.alt} className="aspect-[4/3] w-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition group-hover:bg-ink/40 group-hover:opacity-100">
                      <Expand className="h-5 w-5" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Story ---------- */}
      <section className="border-y border-seam bg-paper py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-5 sm:px-8">
          {page.story.map((s, i) => (
            <article
              key={s.title}
              className={`grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12 ${i > 0 ? "border-t-2 border-dashed border-seam pt-14" : ""}`}
            >
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink">{s.title}</h2>
              <div className="max-w-[40rem] space-y-4 text-lg leading-relaxed text-ink-soft">
                {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {s.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-base text-ink">
                        <Check className="mt-1 h-4 w-4 flex-none text-thread" strokeWidth={3} />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Spotlights ---------- */}
      <section className="bg-linen py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-3 eyebrow">In the hoop</p>
          <h2 className="mb-12 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
            Tools you'll reach for.
          </h2>
          <div className="grid gap-7 md:grid-cols-3">
            {page.spotlights.map((s) => (
              <article key={s.title} className="stitch-border flex flex-col rounded-2xl bg-paper p-7">
                {s.image && (
                  <img
                    src={s.image}
                    alt=""
                    className="mb-6 aspect-[4/3] w-full rounded-xl border border-seam object-cover"
                  />
                )}
                <h3 className="font-display text-2xl font-semibold text-ink">{s.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[0.95rem] text-ink">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-thread" strokeWidth={3} />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {page.alsoIncluded && (
            <div className="mt-14">
              <h3 className="mb-6 font-display text-2xl font-semibold text-ink">Also included</h3>
              <ul className="grid gap-px overflow-hidden rounded-2xl border border-seam bg-seam sm:grid-cols-2 lg:grid-cols-4">
                {page.alsoIncluded.map((a) => (
                  <li key={a.title} className="bg-paper p-6">
                    <p className="font-display text-xl font-semibold text-thread">{a.title}</p>
                    <p className="mt-1.5 text-ink-soft">{a.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ---------- What's new at this level ---------- */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-3 eyebrow">
            {level === 1 ? "What you get" : `New in Level ${level}`}
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
            {level === 1
              ? `${newFeatureCount(1)} stitch types and tools to start with.`
              : `${newFeatureCount(level)} stitch types and tools added.`}
          </h2>
          {level > 1 && (
            <p className="mt-4 text-lg text-ink-soft">
              On top of everything in Level {level - 1}.
            </p>
          )}

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {[
              { title: "Stitch types", items: newStitches },
              { title: "Tools & methods", items: newTools },
            ].map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 border-b-2 border-dashed border-seam pb-3 font-display text-xl font-semibold italic text-thread">
                  {col.title} ({col.items.length})
                </h3>
                <ul className="columns-1 gap-8 sm:columns-2 md:columns-1 lg:columns-2">
                  {col.items.map((f) => (
                    <li key={f.name} className="mb-2.5 flex break-inside-avoid gap-2.5 text-[0.95rem] text-ink">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-thread" strokeWidth={3} />
                      {f.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <FeatureComparison />
        </div>
      </section>

      {/* ---------- Next level / closing CTA ---------- */}
      <section className="border-t border-seam bg-linen py-20 text-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-tight">
              You can do this. <em className="font-medium italic text-thread">Happy stitching!</em>
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
              Both Mac and Windows versions, no dongles, and our 90-day money-back guarantee.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                onClick={() => navigate("contact")}
                className="btn-patch btn-patch-quiet rounded-full bg-paper border-2 border-ink px-6 py-3 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                Questions? Contact us
              </button>
            </div>
          </div>

          {page.next ? (
            <div className="rounded-2xl bg-ink p-8 text-cream outline-2 outline-dashed outline-white/20 -outline-offset-[10px]">
              <p className="eyebrow eyebrow-light">Ready for more?</p>
              <h3 className="mt-2 font-display text-3xl font-semibold">
                {levels[page.next.level - 1].name}
              </h3>
              <div className="mt-3 space-y-3 leading-relaxed text-cream/70">
                {page.next.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
              <button
                onClick={() => navigate(levels[page.next!.level - 1].page)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-bold text-ink transition-colors hover:bg-sunflower"
              >
                Explore Level {page.next.level}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="rounded-2xl bg-ink p-8 text-cream outline-2 outline-dashed outline-white/20 -outline-offset-[10px]">
              <p className="eyebrow eyebrow-light">The complete set</p>
              <h3 className="mt-2 font-display text-3xl font-semibold">Every StitchArtist tool, in one level.</h3>
              <button
                onClick={() => navigate("products")}
                className="btn-patch btn-patch-quiet mt-6 inline-flex items-center gap-2 rounded-full border-ink bg-cream px-6 py-3 font-extrabold text-ink hover:bg-sunflower"
              >
                See all Embrilliance software
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {page.screenshots.length > 0 && (
        <ImageGalleryLightbox
          images={page.screenshots.map((s, i) => ({ id: i + 1, ...s }))}
          isOpen={lightboxIndex !== null}
          currentImageIndex={lightboxIndex ?? 0}
          onClose={() => setLightboxIndex(null)}
          onImageChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
