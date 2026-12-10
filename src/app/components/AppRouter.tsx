import { createContext, useContext, useState, ReactNode } from 'react';

export type Page = 
  | 'home'
  | 'products'
  | 'newsletter'
  | 'contact'
  | 'account'
  | 'cart'
  | 'search'
  | 'about'
  | 'faq'
  | 'stitchartist-level-1'
  | 'stitchartist-level-2'
  | 'stitchartist-level-3'
  | 'info';

export interface NavigationContextType {
  currentPage: Page;
  navigate: (page: Page, data?: any) => void;
  pageData: any;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartItems: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
}


export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageData, setPageData] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const navigate = (page: Page, data?: any) => {
    setCurrentPage(page);
    setPageData(data);
    window.scrollTo(0, 0);
  };

  const addToCart = (product: any) => {
    // Software is one license per product: adding it again leaves the cart as is.
    const cartItem: CartItem = {
      id: String(product.id),
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    };

    setCartItems(prev =>
      prev.some(item => item.id === cartItem.id) ? prev : [...prev, cartItem]
    );
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };


  const value: NavigationContextType = {
    currentPage,
    navigate,
    pageData,
    searchQuery,
    setSearchQuery,
    cartItems,
    addToCart,
    removeFromCart
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}