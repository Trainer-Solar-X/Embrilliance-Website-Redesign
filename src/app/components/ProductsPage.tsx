import { useState } from "react";
import { ArrowRight, Check, Gift, Sparkles } from "lucide-react";
import { MachineHoop } from "./MachineHoop";
import { useNavigation } from "./AppRouter";
import { productGroups, products, type Product, type ProductGroup } from "../data/products";

const linkStyle =
  "font-bold text-ink underline decoration-thread decoration-dashed decoration-2 underline-offset-[6px] hover:text-thread";

function ProductImage({ product }: { product: Product }) {
  if (product.image) {
    return <img src={product.image} alt="" className="h-full w-full object-contain transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105" />;
  }
  // Express Mode has no box art: a simple stitched badge stands in.
  return (
    <div className="grid h-full w-full place-items-center">
      <MachineHoop size="sm" className="mx-auto w-40">
        <div className="grid h-24 place-items-center">
          <span className="font-display text-2xl uppercase text-thread">Free</span>
        </div>
      </MachineHoop>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { navigate, addToCart, cartItems } = useNavigation();
  const inCart = cartItems.some((i) => i.id === product.id);

  return (
    <article className="stitch-border group flex flex-col rounded-2xl bg-paper p-6">
      <div className="mb-5 h-40 overflow-hidden rounded-xl bg-cream p-4">
        <ProductImage product={product} />
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold text-ink">
          {product.page ? (
            <button onClick={() => navigate(product.page!)} className="text-left hover:text-thread">
              {product.name}
            </button>
          ) : (
            product.name
          )}
        </h3>
        <span className="flex-none font-display text-xl font-semibold text-ink">{product.priceLabel}</span>
      </div>
      <p className="mb-6 mt-2 leading-relaxed text-ink-soft">{product.blurb}</p>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
        {product.price !== null &&
          (inCart ? (
            <button
              onClick={() => navigate("cart")}
              aria-label={`${product.name} is in your cart`}
              className="inline-flex items-center gap-1.5 rounded-full bg-thread-wash px-5 py-2.5 font-bold text-thread-deep"
            >
              <Check className="h-4 w-4" strokeWidth={3} /> In your cart
            </button>
          ) : (
            <button
              onClick={() => addToCart(product)}
              aria-label={`Add ${product.name} to cart`}
              className="btn-patch btn-patch-quiet rounded-full bg-paper border-2 border-ink px-5 py-2 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Add to cart
            </button>
          ))}
        {product.id === "express-mode" && (
          <button
            onClick={() => navigate("info", { title: "Download Express Mode" })}
            className="btn-patch rounded-full bg-thread px-5 py-2.5 font-bold text-white hover:bg-thread-deep"
          >
            Download free
          </button>
        )}
        {product.id === "gift-cards" && (
          <button
            onClick={() => navigate("info", { title: "Gift cards" })}
            className="inline-flex items-center gap-2 btn-patch btn-patch-quiet rounded-full bg-paper border-2 border-ink px-5 py-2 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
          >
            <Gift className="h-4 w-4" /> Choose an amount
          </button>
        )}
        {product.page && (
          <button
            onClick={() => navigate(product.page!)}
            aria-label={`Learn more about ${product.name}`}
            className={`inline-flex items-center gap-1 ${linkStyle}`}
          >
            Learn more
          </button>
        )}
      </div>
    </article>
  );
}

export function ProductsPage() {
  const { navigate } = useNavigation();
  const [filter, setFilter] = useState<ProductGroup | "all">("all");
  const groups = productGroups.filter((g) => filter === "all" || g.id === filter);

  const chips: { id: ProductGroup | "all"; label: string; count: number }[] = [
    { id: "all", label: "All software", count: products.length },
    ...productGroups.map((g) => ({
      id: g.id,
      label: g.label,
      count: products.filter((p) => p.group === g.id).length,
    })),
  ];

  return (
    <div className="bg-cream">
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:px-8">
        <p className="mb-4 eyebrow">Embrilliance software</p>
        <h1 className="max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[1.03] tracking-tight text-ink">
          Software for every kind of <em className="font-medium italic text-thread">stitcher.</em>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          From your first edit to commercial digitizing. Every title runs on Mac and Windows, with
          no dongles and a 90-day money-back guarantee.
        </p>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border-2 border-dashed border-thread/40 bg-thread-wash p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-4">
            <Sparkles className="mt-1 h-5 w-5 flex-none text-thread" />
            <div>
              <p className="font-bold text-ink">New to Embrilliance?</p>
              <p className="mt-1 text-ink-soft">Start free with Express Mode, then add titles as you need them.</p>
            </div>
          </div>
          <button
            onClick={() => setFilter("free-gifts")}
            className="btn-patch inline-flex flex-none items-center gap-2 self-start rounded-full bg-thread px-6 py-3 font-bold text-white hover:bg-thread-deep sm:self-auto"
          >
            Try it free <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Filters stay in reach while scrolling the catalog. */}
      <div className="sticky top-20 z-30 border-y border-seam bg-cream/90 backdrop-blur">
        <div
          role="tablist"
          aria-label="Filter software"
          className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 sm:px-8"
        >
          {chips.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={`flex-none rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  active ? "bg-ink text-cream" : "bg-linen text-ink-soft hover:text-ink"
                }`}
              >
                {c.label} <span className={active ? "text-hoop" : "text-ink-soft/60"}>{c.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 sm:px-8">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`group-${g.id}`}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-dashed border-seam pb-5">
              <div>
                <h2 id={`group-${g.id}`} className="font-display text-3xl font-semibold text-ink">
                  {g.label}
                </h2>
                <p className="mt-1 text-ink-soft">{g.intro}</p>
              </div>
              {g.id === "digitizing" && (
                <button onClick={() => navigate("stitchartist-level-1")} className={linkStyle}>
                  Compare the three levels
                </button>
              )}
            </div>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {products
                .filter((p) => p.group === g.id)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
