// src/AppContent.tsx
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Categories } from "./Categories";
import { RecentProjectsAndNews } from "./RecentProjectsAndNews";
import { Footer } from "./Footer";
import { CartPage } from "./CartPage";
import { StitchArtistLevelPage } from "./StitchArtistLevelPage";
import { NewsletterPage } from "./NewsletterPage";
import { ProductsPage } from "./ProductsPage";
import { SearchPage } from "./SearchPage";
import { ContactPage } from "./ContactPage";
import { AccountPage } from "./AccountPage";
import { AboutPage } from "./AboutPage";
import { FaqPage } from "./FaqPage";
import { InfoPage } from "./InfoPage";
import { useNavigation } from "./AppRouter";



export function AppContent() {
  const { currentPage } = useNavigation();

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <>
            <Hero />
            <Categories />
            <RecentProjectsAndNews />
          </>
        );
      case "products":
        return <ProductsPage />;
      case "contact":
        return <ContactPage />;
      case "account":
        return <AccountPage />;
      case "cart":
        return <CartPage />;

      case "search":
        return <SearchPage />;
      case "stitchartist-level-1":
        return <StitchArtistLevelPage key={1} level={1} />;
      case "stitchartist-level-2":
        return <StitchArtistLevelPage key={2} level={2} />;
      case "stitchartist-level-3":
        return <StitchArtistLevelPage key={3} level={3} />;
      case "newsletter":
        return <NewsletterPage />;
      case "about":
        return <AboutPage />;
      case "faq":
        return <FaqPage />;
      default:
        // "info" and any page without content yet
        return <InfoPage />;
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}