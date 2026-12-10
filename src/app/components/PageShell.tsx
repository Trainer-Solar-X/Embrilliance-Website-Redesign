import type { ReactNode } from "react";

/** Form field look shared by the contact, account and search pages. */
export const fieldStyle =
  "w-full rounded-xl border-[3px] border-ink bg-paper px-4 py-3 font-medium text-ink placeholder:text-ink-soft/60 focus:border-thread focus:outline-none";

export const labelStyle = "mb-1.5 block text-sm font-bold text-ink";

/**
 * Top of an inner page, in the same light style as the home hero:
 * cream with a soft glow and a faint design grid, a mono eyebrow and a chunky title.
 * `highlight` is the word that gets the teal + sunflower treatment.
 */
export function PageHeader({
  eyebrow,
  title,
  highlight,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(50rem 28rem at 15% 20%, rgb(255 255 255 / 0.85), transparent 70%)",
            "linear-gradient(104deg, transparent 0 68%, rgb(220 239 235 / 0.9) 68% 100%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(15 110 110 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(15 110 110 / 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 md:pb-16 md:pt-16">
        <p className="mb-4 eyebrow">{eyebrow}</p>
        <h1 className="max-w-3xl font-display text-[clamp(2.3rem,5.4vw,4rem)] uppercase leading-[0.95] tracking-tight text-ink">
          {title}
          {highlight && (
            <>
              {" "}
              <em className="relative inline-block -rotate-2 normal-case text-thread">
                <span aria-hidden className="absolute inset-x-[-0.12em] bottom-[0.08em] h-[0.38em] -rotate-1 rounded-sm bg-sunflower" />
                <span className="relative">{highlight}</span>
              </em>
            </>
          )}
        </h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
        {children}
      </div>

      {/* running stitch along the hem */}
      <div aria-hidden className="absolute inset-x-0 bottom-4 border-t-[3px] border-dashed border-thread/40" />
    </section>
  );
}

/** Icon on a small sewn-on patch, as in the home page's promises row. */
export function IconPatch({ children, tone = "bg-sunflower" }: { children: ReactNode; tone?: string }) {
  return (
    <span
      aria-hidden
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-[3px] border-ink text-ink shadow-[3px_3px_0_var(--ink)] outline-2 outline-dashed outline-ink/30 -outline-offset-[6px] ${tone}`}
    >
      {children}
    </span>
  );
}
