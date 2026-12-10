import { ArrowRight, Briefcase, Laptop, ShieldCheck, Unplug } from "lucide-react";
import { seeAllButton } from "./buttonStyles";
import { useNavigation } from "./AppRouter";
import { SectionHeading } from "./Categories";
import image1 from "figma:asset/8e4ab1a674c2247588d9616925bf70e36e30008a.png";
import image2 from "figma:asset/f665a36bb0c1d4c6af2dddeac4838279ed180054.png";
import image3 from "figma:asset/96f9fcf71207e5186f38312430b4968d7f3475a2.png";

const articles = [
  {
    tag: "Free designs",
    title: "Trending patches, made easily",
    description:
      "A free 9-patch pack from Lisa Shaw, plus how to customize the lettering, all in Embrilliance.",
    image: image1,
  },
  {
    tag: "Free library",
    title: "12 Swirly Days of Christmas",
    description:
      "November always brings crazy schedules. Start decorating early with this free design library.",
    image: image2,
  },
  {
    tag: "Project",
    title: "Kayak can coolers for a summer birthday",
    description:
      "A free kayak icon design, and Lisa Shaw's tips for stitching successfully on neoprene can cozies.",
    image: image3,
  },
];

const promises = [
  { icon: Laptop, title: "Mac + Windows", body: "Both versions come with every license." },
  { icon: Unplug, title: "No dongles", body: "Install and stitch. Nothing to plug in or lose." },
  { icon: Briefcase, title: "Commercial use", body: "A commercial license is included." },
  { icon: ShieldCheck, title: "90-day guarantee", body: "Not for you? Your money back, no fuss." },
];

function Promises() {
  return (
    <section className="relative bg-grape text-cream">
      <ul className="mx-auto grid max-w-6xl gap-px px-5 sm:px-8 md:grid-cols-4">
        {promises.map((p, i) => (
          <li
            key={p.title}
            className={`py-10 md:px-6 ${i > 0 ? "border-t-[3px] border-dashed border-white/30 md:border-l-[3px] md:border-t-0" : ""} ${i === 0 ? "md:pl-0" : ""}`}
          >
            <div className="flex items-center gap-3">
              {/* icon on a small sewn-on patch */}
              <span
                aria-hidden
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-[3px] border-ink bg-sunflower text-ink shadow-[3px_3px_0_var(--ink)] outline-2 outline-dashed outline-ink/30 -outline-offset-[6px]"
              >
                <p.icon className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <p className="font-display text-xl uppercase leading-[1.05] text-sunflower lg:text-[1.35rem]">{p.title}</p>
            </div>
            <p className="mt-3 text-cream/85">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecentProjectsAndNews() {
  const { navigate } = useNavigation();
  return (
    <>
      <Promises />
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="From the studio"
              title="Free designs, projects & tutorials."
            />
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("info", { title: "All articles" });
              }}
              className={`mb-12 ${seeAllButton}`}
            >
              All articles
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {articles.map((a, i) => (
              <a
                key={a.title}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("info", { title: a.title });
                }}
                aria-labelledby={`article-${i}`}
                className="group block rounded-2xl focus-visible:outline-offset-[10px]"
              >
                <div className="overflow-hidden rounded-2xl border-[3px] border-ink bg-linen shadow-[6px_6px_0_var(--ink)] transition-transform group-hover:-rotate-1">
                  <img
                    src={a.image}
                    alt=""
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 eyebrow">
                  {a.tag}
                </p>
                <h3 id={`article-${i}`} className="mt-2 font-display text-2xl leading-tight text-ink group-hover:text-thread">
                  {a.title}
                  {/* arrow slides over on hover; no repeated "Read more" text */}
                  <ArrowRight
                    aria-hidden
                    className="ml-2 inline-block h-6 w-6 -translate-y-0.5 transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                    strokeWidth={3}
                  />
                </h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{a.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
