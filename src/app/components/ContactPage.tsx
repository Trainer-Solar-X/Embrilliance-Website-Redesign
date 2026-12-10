import { useState } from "react";
import { BookOpen, Check, Mail, MailCheck, MessageCircle, PlayCircle } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { MachineHoop } from "./MachineHoop";
import { IconPatch, PageHeader, fieldStyle, labelStyle } from "./PageShell";
import { seeAllButton } from "./buttonStyles";

const topics = ["Buying", "Installing", "Using the software", "Licenses", "Something else"];

/** Support details as given in the original export. */
const support = [
  { icon: Mail, title: "Email support", body: "support@embrilliance.com" },
  { icon: MessageCircle, title: "Live chat", body: "Monday to Friday, 9 AM to 5 PM PST." },
  { icon: BookOpen, title: "Documentation", body: "Extensive help files and tutorials come with the software." },
  { icon: PlayCircle, title: "Video tutorials", body: "Step-by-step guides on our YouTube channel." },
];

function ContactForm() {
  const { navigate } = useNavigation();
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="stitch-border rounded-3xl bg-paper p-8 text-center sm:p-10" role="status">
        <MachineHoop size="sm" className="mx-auto w-36">
          <div className="grid h-20 place-items-center">
            <MailCheck className="h-8 w-8 text-thread" />
          </div>
        </MachineHoop>
        <h2 className="mt-6 font-display text-3xl uppercase leading-none text-ink">Message received!</h2>
        <p className="mx-auto mt-3 max-w-sm text-ink-soft">
          Thanks for reaching out. We'll reply to the email address you gave us.
        </p>
        <button onClick={() => navigate("home")} className={`mt-7 ${seeAllButton}`}>
          Back to home
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="stitch-border rounded-3xl bg-paper p-7 sm:p-9"
    >
      <h2 className="font-display text-2xl uppercase leading-none text-ink">Send us a message</h2>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelStyle}>
            Name
          </label>
          <input id="c-name" required autoComplete="name" className={fieldStyle} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="c-email" className={labelStyle}>
            Email
          </label>
          <input id="c-email" type="email" required autoComplete="email" className={fieldStyle} placeholder="you@example.com" />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelStyle}>What's it about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const on = topic === t;
            return (
              <label
                key={t}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-tangerine ${
                  on ? "border-ink bg-sunflower text-ink" : "border-seam text-ink-soft hover:border-ink-soft"
                }`}
              >
                <input type="radio" name="topic" checked={on} onChange={() => setTopic(t)} className="sr-only" />
                {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="c-message" className={labelStyle}>
          Message
        </label>
        <textarea
          id="c-message"
          required
          rows={6}
          className={`${fieldStyle} resize-y`}
          placeholder="Tell us what you're working on and where you're stuck."
        />
      </div>

      <button
        type="submit"
        className="btn-patch mt-8 w-full rounded-full bg-thread py-4 text-lg font-extrabold text-cream hover:bg-thread-deep"
      >
        Send message
      </button>
    </form>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Questions? We're here to"
        highlight="help."
        intro="Stuck on a design, an install or a license? Send us a note and we'll get back to you."
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <aside aria-labelledby="support-heading">
          <p className="mb-3 eyebrow">Other ways to get help</p>
          <h2 id="support-heading" className="font-display text-3xl uppercase leading-none text-ink">
            Support
          </h2>
          <ul className="mt-8 space-y-7">
            {support.map((s) => (
              <li key={s.title} className="flex gap-4">
                <IconPatch>
                  <s.icon className="h-5 w-5" strokeWidth={2.25} />
                </IconPatch>
                <div>
                  <p className="font-display text-lg uppercase leading-tight text-ink">{s.title}</p>
                  <p className="mt-1 text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
