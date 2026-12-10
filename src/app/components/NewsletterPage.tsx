import { useState } from "react";
import { ArrowRight, Check, Expand, MailCheck } from "lucide-react";
import { MachineHoop } from "./MachineHoop";
import { useNavigation } from "./AppRouter";
import { ImageGalleryLightbox } from "./ImageGalleryLightbox";
import christmasGnomeEmbroidery from "figma:asset/48cabbdfd25a99a0873de58ef89e1712211de95d.png";
import embroideredEarrings from "figma:asset/b25636e7950aeed5569143e9d22290447aefec33.png";
import floralEmbroidery from "figma:asset/1ad360503f06c93dc5467745f4c85965d9b94292.png";
import booPatch from "figma:asset/d248086349dc9a142b722250ac69eae5fd7df210.png";
import mandalaCoasters from "figma:asset/26e5c9304730de0ca3565056f24113ffaf5bfb5c.png";
import catPatch from "figma:asset/7f77b3162115f5b0f6d753eef22a6d40cc60662d.png";

const benefits = [
  { title: "Free embroidery designs", body: "Ready-to-stitch designs and design libraries, free to subscribers." },
  { title: "Tutorials and tips", body: "Step-by-step guides for getting more out of your software." },
  { title: "Product news", body: "New releases and updates as soon as they're out." },
  { title: "Community spotlights", body: "Projects from fellow Embrilliance stitchers." },
];

const interests = ["Free designs", "Tutorials & tips", "Product news", "Community projects"];

const gallery = [
  { src: christmasGnomeEmbroidery, alt: "Christmas gnome embroidery with “Gnome for the Holidays” text", title: "Holiday embroidery" },
  { src: embroideredEarrings, alt: "Handmade embroidered earrings with green and red tassels", title: "Embroidered accessories" },
  { src: floralEmbroidery, alt: "Floral embroidery on white fabric with decorative text", title: "Floral designs" },
  { src: booPatch, alt: "Purple “Boo!” embroidered patch with a ghost", title: "Halloween patches" },
  { src: mandalaCoasters, alt: "Pink and teal mandala embroidered coasters", title: "Decorative coasters" },
  { src: catPatch, alt: "Black cat embroidered patch with “COLTON” text and green eyes", title: "Custom patches" },
];

const fieldStyle =
  "w-full rounded-xl border border-seam bg-cream px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-thread focus:bg-paper focus:outline-none";

function SignupCard() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [picked, setPicked] = useState<string[]>(interests);
  const [done, setDone] = useState(false);

  const toggle = (i: string) =>
    setPicked((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  if (done) {
    return (
      <div className="rounded-3xl bg-paper p-8 text-center shadow-[0_24px_60px_-28px_rgba(43,37,32,0.45)] sm:p-10">
        <MachineHoop size="sm" className="mx-auto w-36">
          <div className="grid h-20 place-items-center">
            <MailCheck className="h-8 w-8 text-thread" />
          </div>
        </MachineHoop>
        <h2 className="mt-6 font-display text-3xl font-semibold text-ink">
          Welcome to the family{firstName.trim() ? `, ${firstName.trim()}` : ""}!
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Your first newsletter, with free designs and tutorials, is on its way to{" "}
          <span className="font-semibold text-ink">{email}</span>.
        </p>
        <button
          onClick={() => setDone(false)}
          className="mt-6 font-bold text-ink underline decoration-thread decoration-dashed decoration-2 underline-offset-[6px] hover:text-thread"
        >
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="stitch-border rounded-3xl bg-paper p-8 shadow-[0_24px_60px_-28px_rgba(43,37,32,0.45)] sm:p-10"
    >
      <h2 className="font-display text-3xl font-semibold text-ink">Sign up, it's free</h2>
      <p className="mt-1 text-ink-soft">Unsubscribe any time.</p>

      <div className="mt-7 space-y-5">
        <div>
          <label htmlFor="nl-name" className="mb-1.5 block text-sm font-bold text-ink">
            First name <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input
            id="nl-name"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="nl-email" className="mb-1.5 block text-sm font-bold text-ink">
            Email address
          </label>
          <input
            id="nl-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldStyle}
          />
        </div>

        <fieldset>
          <legend className="mb-2.5 text-sm font-bold text-ink">Send me</legend>
          <div className="flex flex-wrap gap-2">
            {interests.map((i) => {
              const on = picked.includes(i);
              return (
                <label
                  key={i}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-thread ${
                    on ? "border-thread bg-thread-wash text-thread-deep" : "border-seam text-ink-soft hover:border-ink-soft"
                  }`}
                >
                  <input type="checkbox" checked={on} onChange={() => toggle(i)} className="sr-only" />
                  {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  {i}
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <button
        type="submit"
        className="btn-patch mt-8 w-full rounded-full bg-thread py-4 text-lg font-bold text-white shadow-[0_8px_20px_-8px_rgba(15,110,110,0.55)] transition-colors hover:bg-thread-deep"
      >
        Join the newsletter
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
        By subscribing, you agree to receive emails from Embrilliance.
      </p>
    </form>
  );
}

export function NewsletterPage() {
  const { navigate } = useNavigation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="bg-cream">
      {/* ---------- Signup ---------- */}
      <section className="mx-auto grid max-w-6xl items-start gap-14 px-5 pb-24 pt-14 sm:px-8 md:grid-cols-[1fr_1fr] md:pt-20">
        <div>
          <p className="mb-4 eyebrow">The Embrilliance newsletter</p>
          <h1 className="font-display text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[1.03] tracking-tight text-ink">
            Free designs, straight to your <em className="font-medium italic text-thread">hoop.</em>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            Join the Embrilliance community for free designs, tutorials, and inspiration from fellow
            creators, delivered to your inbox.
          </p>

          <ul className="mt-10 space-y-5 border-t-2 border-dashed border-seam pt-8">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-4">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-thread-wash">
                  <Check className="h-4 w-4 text-thread" strokeWidth={3} />
                </span>
                <div>
                  <p className="font-display text-xl font-semibold text-ink">{b.title}</p>
                  <p className="mt-0.5 text-ink-soft">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:sticky md:top-28">
          <SignupCard />
        </div>
      </section>

      {/* ---------- Community gallery ---------- */}
      <section className="border-t border-seam bg-linen py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-3 eyebrow">From the community</p>
              <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
                Made with Embrilliance.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Get inspired by work from our community of creators. Yours could be in the next newsletter!
              </p>
            </div>
          </div>

          <ul className="grid auto-rows-[11rem] grid-cols-2 gap-4 md:auto-rows-[14rem] md:grid-cols-4">
            {gallery.map((g, i) => (
              <li
                key={g.title}
                // Tiles a 4×3 grid on desktop and a 2×5 grid on phones with no gaps.
                className={
                  i === 0
                    ? "col-span-2 row-span-2"
                    : i === 2
                      ? "md:row-span-2"
                      : i === 4
                        ? "md:col-span-2"
                        : i === 5
                          ? "col-span-2"
                          : ""
                }
              >
                <button
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Enlarge photo: ${g.title}`}
                  className="group relative h-full w-full overflow-hidden rounded-2xl bg-paper"
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/75 to-transparent p-4 pt-10 text-left">
                    <span className="font-display text-lg font-semibold text-cream">{g.title}</span>
                    <Expand className="h-4 w-4 text-cream opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink p-8 text-cream outline-2 outline-dashed outline-white/20 -outline-offset-[10px] sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl font-semibold">Made something you're proud of?</p>
              <p className="mt-1 text-cream/70">Share it with us and get featured in the newsletter and gallery.</p>
            </div>
            <button
              onClick={() => navigate("contact")}
              className="inline-flex flex-none items-center gap-2 rounded-full bg-cream px-6 py-3 font-bold text-ink transition-colors hover:bg-sunflower"
            >
              Submit your project <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <ImageGalleryLightbox
        images={gallery.map((g, i) => ({ id: i + 1, ...g }))}
        isOpen={lightboxIndex !== null}
        currentImageIndex={lightboxIndex ?? 0}
        onClose={() => setLightboxIndex(null)}
        onImageChange={setLightboxIndex}
      />
    </div>
  );
}
