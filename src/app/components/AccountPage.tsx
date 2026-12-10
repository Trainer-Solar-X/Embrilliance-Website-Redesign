import { useState } from "react";
import { ArrowRight, Check, Download, KeyRound, Receipt, Settings } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { IconPatch, PageHeader, fieldStyle, labelStyle } from "./PageShell";

/** The four shortcuts from the original account page. */
const actions = [
  { icon: Download, title: "My downloads", body: "Install or reinstall your software.", tone: "bg-sunflower" },
  { icon: Receipt, title: "Order history", body: "Past purchases and receipts.", tone: "bg-tangerine" },
  { icon: KeyRound, title: "License keys", body: "Find the keys for everything you own.", tone: "bg-thread-wash" },
  { icon: Settings, title: "Account settings", body: "Password, email and preferences.", tone: "bg-cream" },
];

function AccountInfo() {
  const [saved, setSaved] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
      onChange={() => setSaved(false)}
      className="stitch-border rounded-3xl bg-paper p-7 sm:p-9"
    >
      <h2 className="font-display text-2xl uppercase leading-none text-ink">Account information</h2>
      <div className="mt-7 space-y-5">
        <div>
          <label htmlFor="a-name" className={labelStyle}>
            Name
          </label>
          <input id="a-name" autoComplete="name" className={fieldStyle} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="a-email" className={labelStyle}>
            Email
          </label>
          <input id="a-email" type="email" autoComplete="email" className={fieldStyle} placeholder="you@example.com" />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-patch rounded-full bg-thread px-7 py-3.5 font-extrabold text-cream hover:bg-thread-deep">
          Update information
        </button>
        {saved && (
          <p role="status" className="inline-flex items-center gap-1.5 font-bold text-thread">
            <Check className="h-4 w-4" strokeWidth={3} />
            Saved
          </p>
        )}
      </div>
    </form>
  );
}

export function AccountPage() {
  const { navigate } = useNavigation();

  return (
    <>
      <PageHeader
        eyebrow="My account"
        title="Your stitching"
        highlight="headquarters."
        intro="Your downloads, license keys and orders, all in one place."
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_1.15fr]">
        <AccountInfo />

        <section aria-labelledby="quick-heading">
          <p className="mb-3 eyebrow">Quick actions</p>
          <h2 id="quick-heading" className="font-display text-3xl uppercase leading-none text-ink">
            Jump to
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {actions.map((a) => (
              <li key={a.title}>
                <button
                  onClick={() => navigate("info", { title: a.title })}
                  className="group flex h-full w-full flex-col items-start gap-4 rounded-2xl border-[3px] border-ink bg-paper p-5 text-left shadow-[5px_5px_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_var(--ink)]"
                >
                  <IconPatch tone={a.tone}>
                    <a.icon className="h-5 w-5" strokeWidth={2.25} />
                  </IconPatch>
                  <span>
                    <span className="flex items-center gap-1.5 font-display text-lg uppercase leading-tight text-ink group-hover:text-thread">
                      {a.title}
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={3} />
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft">{a.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
