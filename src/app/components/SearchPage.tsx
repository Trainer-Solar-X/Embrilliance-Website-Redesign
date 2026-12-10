import { ArrowRight, Search } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { MachineHoop } from "./MachineHoop";
import { PageHeader, fieldStyle } from "./PageShell";
import { ProductCard } from "./ProductsPage";
import { seeAllButton } from "./buttonStyles";
import { productGroups, products } from "../data/products";

const suggestions = ["StitchArtist", "Essentials", "AlphaTricks", "Express Mode", "Lettering"];

/** Every word of the query has to appear in the product's name, blurb or group. */
function matches(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((p) => {
    const group = productGroups.find((g) => g.id === p.group)?.label ?? "";
    const haystack = `${p.name} ${p.blurb} ${group}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}

export function SearchPage() {
  const { searchQuery, setSearchQuery, navigate } = useNavigation();
  const query = searchQuery.trim();
  const results = matches(query);

  return (
    <>
      <PageHeader
        eyebrow="Search"
        title={query ? "Results for" : "Find your"}
        highlight={query ? `“${query}”` : "software."}
        intro={
          query
            ? `${results.length} ${results.length === 1 ? "match" : "matches"} across Embrilliance software.`
            : "Search by product name or by what you want to do, like lettering or digitizing."
        }
      >
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 flex max-w-xl gap-3"
        >
          <label htmlFor="search-page-input" className="sr-only">
            Search software
          </label>
          <div className="relative flex-1">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" />
            <input
              id="search-page-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Try “lettering” or “StitchArtist”"
              className={`${fieldStyle} pl-12`}
            />
          </div>
        </form>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        {results.length > 0 ? (
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <li key={p.id} className="grid">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-xl text-center">
            <MachineHoop size="sm" className="mx-auto w-40">
              <div className="grid h-24 place-items-center">
                <Search className="h-9 w-9 text-thread" strokeWidth={2.5} />
              </div>
            </MachineHoop>
            <h2 className="mt-8 font-display text-3xl uppercase leading-none text-ink">
              {query ? "Nothing in the hoop for that." : "What are you looking for?"}
            </h2>
            <p className="mt-3 text-ink-soft">
              {query ? "Try a different word, or start from one of these:" : "Popular searches:"}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setSearchQuery(s)}
                  className="rounded-full border-2 border-ink bg-paper px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-sunflower"
                >
                  {s}
                </button>
              ))}
            </div>
            <button onClick={() => navigate("products")} className={`mt-10 ${seeAllButton}`}>
              See all software
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
