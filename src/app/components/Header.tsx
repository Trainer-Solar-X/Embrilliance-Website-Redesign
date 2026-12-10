import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { useNavigation, Page } from "./AppRouter";
import embrillianceLogo from "figma:asset/d8d12914eccc13c23e7be5f8fc807486efda55bc.png";

const navItems: { name: string; page: Page }[] = [
  { name: "Software", page: "products" },
  { name: "StitchArtist", page: "stitchartist-level-1" },
  { name: "Newsletter", page: "newsletter" },
  { name: "Contact", page: "contact" },
];

/** The original Embrilliance banner logo (needle, wordmark, BriTon Leap). */
export function Wordmark({ light = false }: { light?: boolean }) {
  const img = (
    <img
      src={embrillianceLogo}
      alt="Embrilliance: Embroidery for the rest of us"
      className="h-9 w-auto max-w-[min(62vw,440px)] object-contain object-left sm:h-11"
    />
  );
  // On dark backgrounds the logo sits on a cream patch so its black type stays readable.
  return light ? (
    <span className="inline-block rounded-2xl border-[3px] border-ink bg-cream px-4 py-3 outline-2 outline-dashed outline-seam -outline-offset-[8px]">
      {img}
    </span>
  ) : (
    img
  );
}

const iconButton =
  "relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-linen";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { navigate, currentPage, cartItems, searchQuery, setSearchQuery } = useNavigation();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const go = (page: Page) => {
    navigate(page);
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate("search");
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-cream">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-2">
          <button
            className={`${iconButton} md:hidden`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <button onClick={() => go("home")} aria-label="Embrilliance home">
            <Wordmark />
          </button>
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => {
            const active =
              currentPage === item.page ||
              (item.name === "StitchArtist" && currentPage.startsWith("stitchartist"));
            return (
              <button
                key={item.name}
                onClick={() => go(item.page)}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-[0.95rem] font-bold transition-colors ${
                  active ? "bg-ink text-cream" : "text-ink hover:bg-linen"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            className={iconButton}
            aria-label="Search"
            aria-expanded={isSearchOpen}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="h-5 w-5" />
          </button>
          <button className={iconButton} aria-label="My account" onClick={() => go("account")}>
            <User className="h-5 w-5" />
          </button>
          <button
            className={iconButton}
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            onClick={() => go("cart")}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-thread px-1 text-[0.7rem] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t border-seam">
          <form onSubmit={handleSearch} className="mx-auto flex max-w-6xl gap-2 px-5 py-4 sm:px-8">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search software, tutorials, free designs…"
              aria-label="Search"
              className="flex-1 rounded-full border border-seam bg-paper px-5 py-2.5 text-ink placeholder:text-ink-soft/70 focus:border-thread focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="btn-patch rounded-full bg-thread px-6 py-2.5 font-semibold text-white hover:bg-thread-deep"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {isMenuOpen && (
        <nav className="border-t border-seam md:hidden" aria-label="Main">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => go(item.page)}
                className="rounded-lg px-3 py-3 text-left font-semibold text-ink hover:bg-linen"
              >
                {item.name}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
