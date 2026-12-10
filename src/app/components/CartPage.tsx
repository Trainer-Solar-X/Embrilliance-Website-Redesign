import { ArrowLeft, ArrowRight, Check, Lightbulb, Plus, ShoppingBag, X } from "lucide-react";
import { seeAllButton } from "./buttonStyles";
import { MachineHoop } from "./MachineHoop";
import { useNavigation, type CartItem, type Page } from "./AppRouter";
import { addOns, formatPrice } from "../data/products";
import { levels } from "../data/stitchartist";

const linkStyle =
  "font-bold text-ink underline decoration-thread decoration-dashed decoration-2 underline-offset-[6px] hover:text-thread";

const promises = [
  "90-day money-back guarantee",
  "Mac and Windows versions included",
  "No dongles to plug in or lose",
];

/** StitchArtist cart ids look like "stitchartist-2". */
function stitchArtistLevel(item: CartItem): number | null {
  const m = /^stitchartist-([123])$/.exec(item.id);
  return m ? Number(m[1]) : null;
}

function pageFor(item: CartItem): Page | null {
  const level = stitchArtistLevel(item);
  return level ? levels[level - 1].page : null;
}

/** Each StitchArtist level includes the ones below it, so owning two is almost always a mistake. */
function LevelOverlapNotice({ items }: { items: CartItem[] }) {
  const { removeFromCart } = useNavigation();
  const inCart = items.filter((i) => stitchArtistLevel(i) !== null);
  if (inCart.length < 2) return null;

  const highest = inCart.reduce((a, b) => (stitchArtistLevel(a)! > stitchArtistLevel(b)! ? a : b));
  const lower = inCart.filter((i) => i !== highest);

  return (
    <div className="flex gap-4 rounded-2xl border-2 border-dashed border-thread/40 bg-thread-wash p-5">
      <Lightbulb className="mt-0.5 h-5 w-5 flex-none text-thread" />
      <div>
        <p className="font-bold text-ink">You have more than one StitchArtist level.</p>
        <p className="mt-1 text-ink-soft">
          {highest.name} already includes every tool in the levels below it, so you only need one.
        </p>
        <button
          onClick={() => lower.forEach((i) => removeFromCart(i.id))}
          className={`mt-3 ${linkStyle}`}
        >
          Keep only {highest.name}
        </button>
      </div>
    </div>
  );
}

function CartLine({ item }: { item: CartItem }) {
  const { removeFromCart, navigate } = useNavigation();
  const page = pageFor(item);
  const Name = page ? "button" : "span";

  return (
    <li className="flex items-center gap-5 py-6">
      <div className="h-24 w-24 flex-none overflow-hidden rounded-xl border border-seam bg-cream p-2">
        <img src={item.image} alt="" className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0 flex-1">
        <Name
          {...(page ? { onClick: () => navigate(page) } : {})}
          className="text-left font-display text-xl font-semibold text-ink hover:text-thread"
        >
          {item.name}
        </Name>
        <p className="mt-1 text-sm text-ink-soft">
          Instant download · Mac &amp; Windows
          {item.quantity > 1 && ` · Qty ${item.quantity}`}
        </p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-ink-soft hover:text-thread"
        >
          <X className="h-3.5 w-3.5" /> Remove
        </button>
      </div>
      <p className="font-display text-xl font-semibold text-ink">
        {formatPrice(item.price * item.quantity)}
      </p>
    </li>
  );
}

function Suggestions({ exclude }: { exclude: Set<string> }) {
  const { addToCart } = useNavigation();
  const options = addOns.filter((a) => !exclude.has(a.id));
  if (options.length === 0) return null;

  return (
    <section className="mt-20">
      <p className="mb-3 eyebrow">Add to your toolkit</p>
      <h2 className="mb-8 font-display text-3xl font-semibold text-ink">Pairs well with your hoop.</h2>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((a) => (
          <li key={a.id} className="stitch-border flex flex-col rounded-2xl bg-paper p-5">
            <div className="mb-4 h-32 overflow-hidden rounded-xl bg-cream p-3">
              <img src={a.image} alt="" className="h-full w-full object-contain" />
            </div>
            <h3 className="font-display text-lg font-semibold text-ink">{a.name}</h3>
            <p className="mb-4 mt-1 text-sm leading-relaxed text-ink-soft">{a.blurb}</p>
            <div className="mt-auto flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-ink">{formatPrice(a.price)}</span>
              <button
                onClick={() => addToCart(a)}
                aria-label={`Add ${a.name} to cart`}
                className="inline-flex items-center gap-1 btn-patch btn-patch-quiet rounded-full bg-paper border-2 border-ink px-3.5 py-1.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EmptyCart() {
  const { navigate } = useNavigation();
  return (
    <div className="mx-auto max-w-xl py-10 text-center">
      <MachineHoop size="sm" className="mx-auto w-44">
        <div className="grid h-28 place-items-center">
          <ShoppingBag className="h-10 w-10 text-thread" />
        </div>
      </MachineHoop>
      <h1 className="mt-8 font-display text-4xl font-semibold text-ink">Nothing in the hoop yet.</h1>
      <p className="mt-3 text-lg text-ink-soft">
        Your cart is empty. Find the software that fits how you stitch.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <button
          onClick={() => navigate("stitchartist-level-1")}
          className="btn-patch rounded-full bg-thread px-7 py-3.5 font-bold text-white hover:bg-thread-deep"
        >
          Find your StitchArtist level
        </button>
        <button onClick={() => navigate("products")} className={seeAllButton}>
          See all software
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function CartPage() {
  const { cartItems, navigate } = useNavigation();
  const itemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const inCart = new Set(cartItems.map((i) => i.id));

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
        {cartItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <button
              onClick={() => navigate("products")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-thread"
            >
              <ArrowLeft className="h-4 w-4" /> Keep shopping
            </button>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">Your cart</h1>
            <p className="mt-2 text-ink-soft">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-6">
                <LevelOverlapNotice items={cartItems} />
                <ul className="divide-y-2 divide-dashed divide-seam rounded-2xl border border-seam bg-paper px-6">
                  {cartItems.map((item) => (
                    <CartLine key={item.id} item={item} />
                  ))}
                </ul>
              </div>

              <aside className="rounded-2xl bg-ink p-7 text-cream lg:sticky lg:top-28">
                <h2 className="font-display text-2xl font-semibold">Order summary</h2>
                <dl className="mt-6 space-y-3 text-cream/80">
                  <div className="flex justify-between">
                    <dt>Subtotal</dt>
                    <dd>{formatPrice(total)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Delivery</dt>
                    <dd>Instant download</dd>
                  </div>
                </dl>
                <div className="mt-5 flex items-baseline justify-between border-t-2 border-dashed border-white/20 pt-5">
                  <span className="font-bold">Total</span>
                  <span className="font-display text-4xl font-semibold">{formatPrice(total)}</span>
                </div>
                <p className="mt-1 text-right text-xs text-cream/50">Taxes, if any, are added at checkout.</p>

                <button
                  onClick={() => navigate("info", { title: "Checkout" })}
                  className="btn-patch mt-7 w-full rounded-full bg-thread py-4 text-lg font-bold text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)] transition-colors hover:bg-thread-deep"
                >
                  Continue to checkout
                </button>

                <ul className="mt-7 space-y-2.5 text-sm text-cream/80">
                  {promises.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-hoop" strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-white/10 pt-5 text-sm text-cream/60">
                  Questions before you buy?{" "}
                  <button onClick={() => navigate("contact")} className="font-bold text-cream underline underline-offset-4 hover:text-hoop">
                    Contact us
                  </button>
                </p>
              </aside>
            </div>
          </>
        )}

        <Suggestions exclude={inCart} />
      </div>
    </div>
  );
}
