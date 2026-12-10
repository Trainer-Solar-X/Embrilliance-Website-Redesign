import { createContext, useContext, useState, ReactNode } from 'react';

export type Page = 
  | 'home'
  | 'products'
  | 'newsletter'
  | 'contact'
  | 'account'
  | 'women'
  | 'men' 
  | 'non-binary'
  | 'plus-size'
  | 'adaptive'
  | 'offers'
  | 'product'
  | 'cart'
  | 'search'
  | 'about'
  | 'size-guide'
  | 'shipping'
  | 'faq'
  | 'accessibility'
  | 'stitchartist-level-1'
  | 'stitchartist-level-2'
  | 'stitchartist-level-3';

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
  size: string;
  color: string;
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
    const cartItem: CartItem = {
      id: `${product.id}-${product.selectedSize || 'M'}-${product.selectedColor || 'default'}`,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.selectedSize || 'M',
      color: product.selectedColor || 'default',
      quantity: 1
    };

    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === cartItem.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === cartItem.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, cartItem];
    });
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