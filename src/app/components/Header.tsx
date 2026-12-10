import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { useNavigation, Page } from "./AppRouter";
import embrillanceLogo from 'figma:asset/d8d12914eccc13c23e7be5f8fc807486efda55bc.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { navigate, cartItems, searchQuery, setSearchQuery } = useNavigation();

  const navItems = [
    { name: "Home", page: "home" as Page },
    { name: "Products", page: "products" as Page },
    { name: "Newsletter", page: "newsletter" as Page },
    { name: "Contact Us", page: "contact" as Page },
    { name: "Account", page: "account" as Page }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('search');
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="sm"
              className="md:hidden mr-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Open navigation menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <button 
              onClick={() => navigate('home')}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <div className="h-10 w-auto max-w-[160px] sm:h-12 sm:max-w-[200px] md:max-w-[280px] lg:max-w-[320px]">
                <ImageWithFallback
                  src={embrillanceLogo}
                  alt="Embrilliance - Embroidery For the Rest Of Us"
                  className="h-full w-full object-contain object-left"
                />
              </div>
            </button>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-6" role="navigation">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.page)}
                className="text-gray-700 hover:text-primary transition-colors duration-200 px-3 py-2 rounded-md hover:bg-accent"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Action icons */}
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              aria-label="Search products"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              aria-label="My account"
              onClick={() => navigate('account')}
            >
              <User className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative" 
              aria-label="Shopping cart"
              onClick={() => navigate('cart')}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItems.length > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs" style={{backgroundColor: 'var(--brand-orange)', color: 'white'}}>
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Search bar */}
        {isSearchOpen && (
          <div className="border-t border-gray-200 py-4">
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, categories..." 
                className="flex-1"
                autoFocus
              />
              <Button type="submit" style={{backgroundColor: 'var(--brand-orange)'}} className="hover:opacity-90">
                Search
              </Button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-2" role="navigation">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.page);
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-700 hover:text-primary hover:bg-accent px-3 py-2 rounded-md transition-colors duration-200 text-left"
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}