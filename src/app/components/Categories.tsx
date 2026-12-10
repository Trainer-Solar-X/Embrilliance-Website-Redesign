import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { seeAllButton } from "./buttonStyles";
import { CrossStitchDiamond, SatinColumn, StitchStar } from "./StitchMotifs";
import {
  levels,
  stitchTypes,
  toolsAndMethods,
  type Feature,
  type Level,
} from "../data/stitchartist";

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 eyebrow">{eyebrow}</p>
      <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

/** Each level gets its own thread color, used for its band and price sticker. */
export const levelColor: Record<number, { band: string; sticker: string }> = {
  1: { band: "bg-tangerine text-ink", sticker: "bg-tangerine text-ink" },
  2: { band: "bg-grape text-cream", sticker: "bg-grape text-cream" },
  3: { band: "bg-thread text-cream", sticker: "bg-thread text-cream" },
};

function LevelCard({ level }: { level: (typeof levels)[number] }) {
  const { navigate } = useNavigation();
  const color = levelColor[level.level];
  return (
    <article className="stitch-border group relative flex flex-col rounded-3xl bg-paper p-7 pt-6">
      <span
        className={`self-start rounded-full border-[3px] border-ink px-3.5 py-1 text-sm font-extrabold uppercase tracking-wide ${color.band}`}
      >
        Level {level.level} · {level.audience}
      </span>

      {/* price sticker, sewn on at an angle over the corner */}
      <span
        className={`badge-patch absolute -right-4 -top-6 h-[5.75rem] w-[5.75rem] rotate-12 text-xl shadow-[3px_3px_0_var(--ink)] ${color.sticker}`}
      >
        {level.price}
      </span>

      <img
        src={level.image}
        alt=""
        className="mx-auto my-6 h-40 w-auto object-contain drop-shadow-[4px_4px_0_rgba(29,36,51,0.25)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
      />

      <h3 className="font-display text-2xl leading-tight text-ink">{level.name.replace(" Level ", " Level\u00a0")}</h3>
      <p className="mt-2 leading-relaxed text-ink-soft">{level.summary}</p>

      <ul className="mb-7 mt-5 space-y-2.5 border-t-[3px] border-dashed border-seam pt-5">
        {level.highlights.map((h) => (
          <li key={h} className="flex gap-2.5 text-[0.95rem] text-ink">
            <Check className="mt-0.5 h-4 w-4 flex-none text-thread" strokeWidth={3} />
            {h}
          </li>
        ))}
      </ul>

      <button
        onClick={() => navigate(level.page)}
        className="mt-auto inline-flex items-center justify-center gap-2 btn-patch btn-patch-quiet rounded-full bg-paper border-2 border-ink px-5 py-3 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
      >
        Explore Level {level.level}
        <ArrowRight className="h-4 w-4" />
      </button>
    </article>
  );
}

function FeatureTable({ features }: { features: Feature[] }) {
  const groups: { from: Level; label: string }[] = [
    { from: 1, label: "In every level" },
    { from: 2, label: "New in Level 2" },
    { from: 3, label: "New in Level 3" },
  ];
  return (
    <table className="w-full border-collapse text-left">
      <thead className="sticky top-20 z-10 bg-paper">
        <tr className="border-b-2 border-seam">
          <th scope="col" className="py-3 pr-4 text-sm font-bold text-ink-soft">
            Feature
          </th>
          {[1, 2, 3].map((l) => (
            <th key={l} scope="col" className="w-20 py-3 text-center text-sm font-bold text-ink-soft">
              Level {l}
            </th>
          ))}
        </tr>
      </thead>
      {groups.map((g) => (
        <tbody key={g.from}>
          <tr>
            <th
              colSpan={4}
              scope="colgroup"
              className="pb-2 pt-6 font-display text-lg font-semibold italic text-thread"
            >
              {g.label}
            </th>
          </tr>
          {features
            .filter((f) => f.from === g.from)
            .map((f) => (
              <tr key={f.name} className="border-b border-dashed border-seam last:border-0">
                <td className="py-2.5 pr-4 text-[0.95rem] text-ink">{f.name}</td>
                {[1, 2, 3].map((l) => (
                  <td key={l} className="py-2.5 text-center">
                    {l >= f.from ? (
                      <Check className="mx-auto h-4 w-4 text-thread" strokeWidth={3} aria-label="Included" />
                    ) : (
                      <Minus className="mx-auto h-4 w-4 text-seam" aria-label="Not included" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      ))}
    </table>
  );
}

export function FeatureComparison() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"stitches" | "tools">("stitches");
  const total = stitchTypes.length + toolsAndMethods.length;

  return (
    <div className="mt-14 rounded-2xl border border-seam bg-paper">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="feature-comparison"
        className="flex w-full items-center justify-between gap-4 px-7 py-6 text-left"
      >
        <span>
          <span className="block font-display text-2xl font-semibold text-ink">
            Compare every feature
          </span>
          <span className="text-ink-soft">
            All {total} stitch types and tools, side by side.
          </span>
        </span>
        <ChevronDown
          className={`h-6 w-6 flex-none text-thread transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div id="feature-comparison" className="border-t border-seam px-7 pb-8 pt-5">
          <div role="tablist" className="mb-2 inline-flex rounded-full bg-linen p-1">
            {(
              [
                ["stitches", `Stitch types (${stitchTypes.length})`],
                ["tools", `Tools & methods (${toolsAndMethods.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  tab === id ? "bg-paper text-ink shadow-sm" : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <FeatureTable features={tab === "stitches" ? stitchTypes : toolsAndMethods} />
        </div>
      )}
    </div>
  );
}

export function Categories() {
  const { navigate } = useNavigation();
  return (
    <section
      className="relative overflow-hidden bg-linen py-24"
      // The design grid from embroidery software: fine lines, heavier every fifth.
      style={{
        backgroundImage: [
          "linear-gradient(rgb(29 36 51 / 0.1) 1.5px, transparent 1.5px)",
          "linear-gradient(90deg, rgb(29 36 51 / 0.1) 1.5px, transparent 1.5px)",
          "linear-gradient(rgb(29 36 51 / 0.05) 1px, transparent 1px)",
          "linear-gradient(90deg, rgb(29 36 51 / 0.05) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "160px 160px, 160px 160px, 32px 32px, 32px 32px",
        backgroundPosition: "center center",
      }}
    >
      {/* ---- background details ---- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* center crosshair, like the middle marks of a hoop's sewing field */}
        <div className="absolute inset-y-0 left-1/2 hidden border-l-[3px] border-dashed border-thread/25 md:block" />
        <div className="absolute inset-x-0 top-1/2 hidden border-t-[3px] border-dashed border-thread/25 md:block" />

        <SatinColumn className="absolute right-[5%] top-14 hidden w-80 -rotate-6 md:block" />
        <CrossStitchDiamond color="var(--thread)" className="absolute right-[12%] top-36 hidden h-10 rotate-6 md:block" />
        <StitchStar fill="var(--grape)" center="var(--sunflower)" className="absolute -left-10 top-[46%] h-28 rotate-12" />
        <StitchStar fill="var(--tangerine)" center="var(--sunflower)" className="absolute -right-8 top-[34%] h-20 -rotate-12" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="StitchArtist digitizing"
            title="Pick the level that fits your hoop."
            intro="Each level includes everything below it. Start where you're comfortable and move up when you're ready."
          />
          <button
            onClick={() => navigate("products")}
            className={`mb-12 ${seeAllButton}`}
          >
            See all software
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {levels.map((level) => (
            <LevelCard key={level.level} level={level} />
          ))}
        </div>

        <FeatureComparison />
      </div>
    </section>
  );
}
