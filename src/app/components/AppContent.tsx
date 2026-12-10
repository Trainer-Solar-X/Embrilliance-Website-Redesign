// src/AppContent.tsx
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Categories } from "./Categories";
import { RecentProjectsAndNews } from "./RecentProjectsAndNews";
import { Footer } from "./Footer";
import { CategoryPage } from "./CategoryPage";
import { ProductPage } from "./ProductPage";
import { CartPage } from "./CartPage";
import { StitchArtistLevel1Page } from "./StitchArtistLevel1Page";
import { StitchArtistLevel2Page } from "./StitchArtistLevel2Page";
import { StitchArtistLevel3Page } from "./StitchArtistLevel3Page";
import { NewsletterPage } from "./NewsletterPage";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigation } from "./AppRouter";
import embrillanceEssentialsLogo from 'figma:asset/e2530e61b0403f0a0957650a58e4e57d6fd9fe60.png';
import embrillanceEnthusiastLogo from 'figma:asset/dd573eb5648743eb97bf092cddaef2310c64d7ee.png';
import stitchArtistLevel1Logo from 'figma:asset/8dfa325adfc512fbf9acd7de9c42423ebeec3977.png';
import stitchArtistLevel2Logo from 'figma:asset/d04c45109caff356996e1e60c1f5807b8f03ff5c.png';
import stitchArtistLevel3Logo from 'figma:asset/f19f2c99ef4a991dc172b7ea93d5302026839be5.png';
import patchArtistLogo from 'figma:asset/5066661b14f4f7942e51d54c8d41e1f6035d5c75.png';
import alphaTricksLogo from 'figma:asset/da45e5dca1c0330bebcefb31596193eb723bfae6.png';
import densityRepairKitLogo from 'figma:asset/72f6dbd45f052bd978cfbaa319250de0dca49486.png';
import thumbnailerLogo from 'figma:asset/3e2bd6441f09c9822f1efef9985a5626943fa2a4.png';
import giftCardsLogo from 'figma:asset/ca53e1eaee06d40eb7785cfbe9ff9aceb2f24d73.png';



function SearchPage() {
  const { searchQuery, navigate } = useNavigation();

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Resultados de búsqueda</h1>
        <p className="text-gray-600 mb-8">
          Mostrando resultados para: <strong>"{searchQuery}"</strong>
        </p>

        <div className="bg-white p-8 rounded-lg text-center">
          <p className="text-gray-600 mb-6">
            No se encontraron productos que coincidan con tu búsqueda.
          </p>
          <button
            onClick={() => navigate("home")}
            style={{ backgroundColor: "var(--brand-orange)" }}
            className="text-white px-6 py-3 rounded-lg hover:opacity-90"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductsPage() {
  const { navigate } = useNavigation();

  const products = [
    { id: "essentials", name: "Essentials", description: "Perfect for beginners getting started with embroidery software.", fullDescription: "Start your embroidery journey with our most user-friendly software. Includes all basic tools for viewing, editing, and organizing your embroidery designs.", price: "$149", features: ["View and organize embroidery files","Basic editing and resizing tools","Print templates and worksheets","File format conversions","Color palette management"], category: "Core Software" },
    { id: "stitchartist-1", name: "StitchArtist Level 1", description: "Perfect for hobby embroiderers who need simple digitizing software.", fullDescription: "Create your own embroidery designs with our beginner-friendly digitizing tools. Level 1 offers essential stitch types and automated shape tools.", price: "$149", features: ["Basic digitizing tools","Automated shape drawing","Simple filled shapes","Applique design creation","Running stitch designs"], category: "StitchArtist" },
    { id: "stitchartist-2", name: "StitchArtist Level 2", description: "Includes all Level 1 tools plus advanced features for production work.", fullDescription: "Take your digitizing to the next level with professional satin stitches, SVG import, and 3D foam capabilities.", price: "$399", features: ["All Level 1 features","Advanced satin stitches","SVG vector art import","3D Foam column underlay","Logo digitizing tools"], category: "StitchArtist" },
    { id: "stitchartist-3", name: "StitchArtist Level 3", description: "Complete professional suite for commercial digitizers.", fullDescription: "The ultimate digitizing experience with advanced tools, font creation, and commercial features for professional embroiderers.", price: "$599", features: ["All Level 1 & 2 features","Font creation and publishing","Advanced lettering tools","Commercial licensing included","Complete vector support"], category: "StitchArtist" },
    { id: "enthusiast", name: "Enthusiast", description: "Advanced features for serious hobbyists and professionals.", fullDescription: "Comprehensive embroidery management with advanced editing capabilities, perfect for enthusiasts who want more control over their designs.", price: "$179", features: ["Advanced design editing","Batch processing tools","Professional lettering","Color management system","Multi-hoop support"], category: "Core Software" },
    { id: "patchartist", name: "PatchArtist", description: "Specialized software for creating patch and applique designs.", fullDescription: "Create stunning patch designs with specialized tools for applique work, perfect for custom patches and decorative applications.", price: "$79", features: ["Patch design tools","Applique automation","Edge stitching options","Multiple fabric layers","Custom patch templates"], category: "Specialty Tools" },
    { id: "density-repair", name: "Density Repair Kit", description: "Fix problematic embroidery files with density issues.", fullDescription: "Rescue designs with density problems using our specialized repair tools. Perfect for fixing downloaded or legacy designs.", price: "$59", features: ["Automatic density repair","Stitch optimization","File recovery tools","Batch repair processing","Quality analysis reports"], category: "Specialty Tools" },
    { id: "alphatricks", name: "AlphaTricks", description: "Advanced text and monogramming tools.", fullDescription: "Create beautiful text designs and monograms with advanced typography tools and professional lettering capabilities.", price: "$99", features: ["Advanced text tools","Monogram creation","Font management","Text effects and styles","Custom baseline creation"], category: "Text & Fonts" },
    { id: "thumbnailer", name: "Thumbnailer", description: "Generate preview images for your embroidery files.", fullDescription: "Automatically create thumbnail images and previews for all your embroidery files, making organization and selection much easier.", price: "$29", features: ["Automatic thumbnail generation","Batch image creation","Multiple preview formats","Color representation","File organization tools"], category: "Utilities" },
    { id: "gift-cards", name: "Gift Cards", description: "Perfect gift for the embroidery enthusiast in your life.", fullDescription: "Give the gift of creativity with Embrilliance gift cards. Available in multiple denominations and never expire.", price: "$25 - $500", features: ["Multiple denominations available","Never expires","Digital delivery","Easy redemption","Perfect for any occasion"], category: "Gift Options" },
    { id: "express-mode", name: "Express Mode (Free)", description: "Try Embrilliance with our free Express Mode.", fullDescription: "Get started with embroidery software at no cost. Express Mode provides basic functionality to help you explore the world of digital embroidery.", price: "Free", features: ["Basic file viewing","Simple editing tools","Limited format support","Perfect for beginners","No purchase required"], category: "Free Version" },
  ];

  const categories = [
    "Core Software",
    "StitchArtist",
    "Specialty Tools",
    "Text & Fonts",
    "Utilities",
    "Gift Options",
    "Free Version",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-16" style={{ background: "linear-gradient(to right, #fff9e6, #f3e8ff)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Embrilliance Software Products</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete embroidery software solutions for every skill level and need. From beginners to
            professionals, we have the perfect tools for your creative journey.
          </p>
        </div>
      </div>

      {/* Products by Category */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {categories.map((category) => {
          const categoryProducts = products.filter((product) => product.category === category);
          if (categoryProducts.length === 0) return null;

          return (
            <div key={category} className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
                {category}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                      
                      {/* Product Logo */}
                      {product.id === "essentials" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={embrillanceEssentialsLogo}
                            alt="Embrilliance Essentials Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "enthusiast" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={embrillanceEnthusiastLogo}
                            alt="Embrilliance Enthusiast Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "stitchartist-1" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={stitchArtistLevel1Logo}
                            alt="Embrilliance StitchArtist Level 1 Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "stitchartist-2" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={stitchArtistLevel2Logo}
                            alt="Embrilliance StitchArtist Level 2 Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "stitchartist-3" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={stitchArtistLevel3Logo}
                            alt="Embrilliance StitchArtist Level 3 Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "patchartist" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={patchArtistLogo}
                            alt="Embrilliance PatchArtist Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "alphatricks" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={alphaTricksLogo}
                            alt="Embrilliance AlphaTricks Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "density-repair" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={densityRepairKitLogo}
                            alt="Embrilliance Density Repair Kit Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "thumbnailer" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={thumbnailerLogo}
                            alt="Embrilliance Thumbnailer Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      {product.id === "gift-cards" && (
                        <div className="mb-4 flex justify-center">
                          <ImageWithFallback
                            src={giftCardsLogo}
                            alt="Embrilliance Gift Cards Logo"
                            className="w-48 h-auto"
                          />
                        </div>
                      )}
                      
                      <p className="text-gray-600 mb-4">{product.description}</p>
                      <div className="text-2xl font-bold mb-4" style={{ color: "var(--brand-purple)" }}>
                        {product.price}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                      <ul className="space-y-1 text-sm text-gray-600">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <span className="mr-2" style={{ color: "var(--brand-orange)" }}>
                              •
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA centered via inline-flex + justify-center */}
                    <button
                      onClick={() => {
                        if (product.id === "stitchartist-1") {
                          navigate("stitchartist-level-1");
                        } else if (product.id === "stitchartist-2") {
                          navigate("stitchartist-level-2");
                        } else if (product.id === "stitchartist-3") {
                          navigate("stitchartist-level-3");
                        }
                      }}
                      className="w-full inline-flex items-center justify-center text-center gap-2 py-3 rounded-lg transition-colors duration-200 text-white hover:opacity-90"
                      style={{
                        // Why: preserve your color rules exactly as before
                        backgroundColor:
                          product.id === "express-mode"
                            ? "var(--brand-orange)"
                            : product.id === "gift-cards"
                            ? "var(--brand-purple)"
                            : product.id === "stitchartist-1"
                            ? "var(--brand-yellow)"
                            : product.id === "stitchartist-2"
                            ? "var(--brand-orange)"
                            : product.id === "stitchartist-3"
                            ? "var(--brand-purple)"
                            : "var(--brand-pink)",
                        color: product.id === "stitchartist-1" ? "#000000" : "#ffffff",
                      }}
                    >
                      {product.id === "express-mode"
                        ? "Download Free"
                        : product.id === "gift-cards"
                        ? "Buy Gift Card"
                        : product.id === "stitchartist-1"
                        ? "Learn More"
                        : product.id === "stitchartist-2"
                        ? "Learn More"
                        : product.id === "stitchartist-3"
                        ? "Learn More"
                        : "Buy Now"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Why Choose Embrilliance */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Embrilliance?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Embrilliance for their embroidery
              software needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl mb-4">✅</div>
              <h3 className="font-semibold mb-2">90-Day Money Back Guarantee</h3>
              <p className="text-gray-600 text-sm">Try our software risk-free with our generous refund policy.</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl mb-4">💻</div>
              <h3 className="font-semibold mb-2">Mac & Windows Included</h3>
              <p className="text-gray-600 text-sm">Get both versions with a single purchase - no extra cost.</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl mb-4">🔓</div>
              <h3 className="font-semibold mb-2">No Dongles Required</h3>
              <p className="text-gray-600 text-sm">Simple software activation without hardware dongles.</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl mb-4">🏢</div>
              <h3 className="font-semibold mb-2">Commercial License Included</h3>
              <p className="text-gray-600 text-sm">Use in your business without additional licensing fees.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Information */}
      <div className="py-16" style={{ background: "linear-gradient(to right, #fef3e6, #f3e8ff)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">World-Class Support Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl mb-4">📚</div>
              <h3 className="font-semibold mb-2">Comprehensive Documentation</h3>
              <p className="text-gray-600">
                Extensive help files and tutorials included with every software purchase.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">🎥</div>
              <h3 className="font-semibold mb-2">Video Tutorials</h3>
              <p className="text-gray-600">Step-by-step video guides available on our YouTube channel.</p>
            </div>
            <div>
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold mb-2">Expert Support</h3>
              <p className="text-gray-600">
                Direct access to our support team via email and live chat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full p-2 border rounded" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea className="w-full p-2 border rounded h-32" placeholder="Tell us more about your question..." />
              </div>
              <button
                style={{ backgroundColor: "var(--brand-purple)" }}
                className="text-white px-6 py-2 rounded hover:opacity-90"
              >
                Send Message
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Support Information</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">📧 Email Support</h3>
                <p className="text-gray-600">support@embrilliance.com</p>
              </div>
              <div>
                <h3 className="font-semibold">💬 Live Chat</h3>
                <p className="text-gray-600">Available Monday-Friday, 9 AM - 5 PM PST</p>
              </div>
              <div>
                <h3 className="font-semibold">📚 Documentation</h3>
                <p className="text-gray-600">Extensive help files and tutorials included with software</p>
              </div>
              <div>
                <h3 className="font-semibold">🎥 Video Tutorials</h3>
                <p className="text-gray-600">Step-by-step guides on our YouTube channel</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountPage() {
  const { navigate } = useNavigation();

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">My Account</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full p-2 border rounded" placeholder="your@email.com" />
              </div>
              <button
                style={{ backgroundColor: "var(--brand-golden)" }}
                className="text-white px-4 py-2 rounded hover:opacity-90"
              >
                Update Information
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 border rounded hover:bg-gray-50">My Downloads</button>
              <button className="w-full text-left p-3 border rounded hover:bg-gray-50">Order History</button>
              <button className="w-full text-left p-3 border rounded hover:bg-gray-50">License Keys</button>
              <button className="w-full text-left p-3 border rounded hover:bg-gray-50">Account Settings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
      case "women":
      case "men":
      case "non-binary":
      case "plus-size":
      case "adaptive":
      case "offers":
        return <CategoryPage category={currentPage} />;
      case "product":
        return <ProductPage />;
      case "cart":
        return <CartPage />;

      case "search":
        return <SearchPage />;
      case "stitchartist-level-1":
        return <StitchArtistLevel1Page />;
      case "stitchartist-level-2":
        return <StitchArtistLevel2Page />;
      case "stitchartist-level-3":
        return <StitchArtistLevel3Page />;
      case "newsletter":
        return <NewsletterPage />;
      default:
        return (
          <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h1 className="text-3xl font-bold mb-4">Page Under Construction</h1>
              <p className="text-gray-600 mb-8">This section will be available soon</p>
              <button
                onClick={() => window.history.back()}
                style={{ backgroundColor: "var(--brand-pink)" }}
                className="text-white px-6 py-3 rounded-lg hover:opacity-90"
              >
                Go Back
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>{renderPage()}</main>
      {currentPage === "home" && <Footer />}
    </div>
  );
}