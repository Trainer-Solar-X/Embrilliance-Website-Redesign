import { useState } from "react";
import { Camera, Music2, Play, ThumbsUp } from "lucide-react";
import { useNavigation, type Page } from "./AppRouter";
import { Wordmark } from "./Header";

type FooterLink = { name: string; page?: Page };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Software",
    links: [
      { name: "StitchArtist Level 1", page: "stitchartist-level-1" },
      { name: "StitchArtist Level 2", page: "stitchartist-level-2" },
      { name: "StitchArtist Level 3", page: "stitchartist-level-3" },
      { name: "Essentials", page: "products" },
      { name: "AlphaTricks", page: "products" },
      { name: "All software", page: "products" },
    ],
  },
  {
    title: "Help",
    links: [
      { name: "System requirements" },
      { name: "Downloads" },
      { name: "Tutorials" },
      { name: "FAQ", page: "faq" },
      { name: "Contact us", page: "contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Brian Bailie", page: "about" },
      { name: "Newsletter", page: "newsletter" },
      { name: "Community" },
      { name: "Partners" },
    ],
  },
];

const socials = [
  { name: "Instagram", icon: Camera },
  { name: "TikTok", icon: Music2 },
  { name: "Facebook", icon: ThumbsUp },
  { name: "YouTube", icon: Play },
];

function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return <p className="font-display text-lg italic text-sunflower">Thanks! Watch your inbox for free designs.</p>;
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setSent(true);
      }}
      className="flex max-w-md gap-2"
    >
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-cream placeholder:text-cream/40 focus:border-sunflower focus:outline-none"
      />
      <button
        type="submit"
        className="btn-patch rounded-full bg-thread px-6 py-3 font-bold text-white hover:bg-thread-deep"
      >
        Subscribe
      </button>
    </form>
  );
}

export function Footer() {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 border-b-2 border-dashed border-white/15 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-6 max-w-sm leading-relaxed text-cream/70">
              Free designs, projects and tutorials in your inbox, straight from the studio.
            </p>
            <div className="mt-5">
              <NewsletterSignup />
            </div>
            <div className="mt-8 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-sunflower hover:text-sunflower"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 eyebrow eyebrow-light">
                {col.title}
              </h2>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        // Links without content yet open the "coming soon" page under their own name.
                        if (link.page) navigate(link.page);
                        else navigate("info", { title: link.name });
                      }}
                      className="text-cream/75 transition-colors hover:text-cream"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 py-7 text-sm text-cream/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Embrilliance™. Happy stitching!</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "License agreement"].map((name) => (
              <a
                key={name}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("info", { title: name });
                }}
                className="hover:text-cream"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
