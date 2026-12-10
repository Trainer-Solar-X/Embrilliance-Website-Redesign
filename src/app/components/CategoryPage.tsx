import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, ShoppingBag, Star, Filter, Grid, List } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { useState } from "react";

interface CategoryPageProps {
  category: string;
}

export function CategoryPage({ category }: CategoryPageProps) {
  const { navigate, addToCart, addToWishlist, wishlistItems } = useNavigation();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filterSize, setFilterSize] = useState('all');
  const [filterPrice, setFilterPrice] = useState('all');

  const getCategoryInfo = (cat: string) => {
    const categoryMap: Record<string, any> = {
      'women': {
        title: 'Ropa para Mujer',
        description: 'Descubre nuestra colección femenina inclusiva y diversa',
        hero: 'https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      },
      'men': {
        title: 'Ropa para Hombre',
        description: 'Estilo masculino moderno y cómodo para todos los cuerpos',
        hero: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      },
      'non-binary': {
        title: 'Moda Sin Género',
        description: 'Ropa libre de etiquetas de género para todxs',
        hero: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      },
      'plus-size': {
        title: 'Tallas Plus',
        description: 'Moda en tallas XL a 5XL con estilo y comodidad',
        hero: 'https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      },
      'adaptive': {
        title: 'Ropa Adaptable',
        description: 'Diseños accesibles y funcionales para todas las capacidades',
        hero: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      },
      'offers': {
        title: 'Ofertas Especiales',
        description: 'Los mejores descuentos en moda inclusiva',
        hero: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      }
    };
    return categoryMap[cat] || { title: 'Productos', description: 'Explora nuestra colección', hero: '' };
  };

  const categoryInfo = getCategoryInfo(category);

  // Productos de ejemplo con datos más detallados
  const products = [
    {
      id: 1,
      name: "Hoodie Inclusivo Arcoíris",
      price: 45.99,
      originalPrice: 59.99,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.8,
      reviews: 156,
      sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
      colors: ["Negro", "Blanco", "Arcoíris"],
      badge: "Bestseller",
      sustainable: true,
      category: ['women', 'men', 'non-binary']
    },
    {
      id: 2,
      name: "Jeans Adaptables",
      price: 68.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.9,
      reviews: 89,
      sizes: ["28", "30", "32", "34", "36", "38", "40"],
      colors: ["Azul", "Negro", "Gris"],
      badge: "Adaptable",
      sustainable: false,
      category: ['adaptive', 'women', 'men']
    },
    {
      id: 3,
      name: "Vestido Fluido Sin Género",
      price: 52.99,
      originalPrice: 69.99,
      image: "https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.7,
      reviews: 234,
      sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
      colors: ["Rosa", "Azul", "Verde", "Morado"],
      badge: "Nuevo",
      sustainable: true,
      category: ['non-binary', 'women', 'plus-size']
    },
    {
      id: 4,
      name: "Camiseta Básica Plus",
      price: 24.99,
      originalPrice: 29.99,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.6,
      reviews: 445,
      sizes: ["XL", "2XL", "3XL", "4XL", "5XL"],
      colors: ["Blanco", "Negro", "Gris", "Rosa", "Azul"],
      badge: "Plus Size",
      sustainable: true,
      category: ['plus-size', 'women', 'men']
    },
    {
      id: 5,
      name: "Chaqueta Urbana Unisex",
      price: 89.99,
      originalPrice: 119.99,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.5,
      reviews: 78,
      sizes: ["S", "M", "L", "XL", "2XL"],
      colors: ["Negro", "Khaki", "Azul Marino"],
      badge: "Oferta",
      sustainable: false,
      category: ['men', 'women', 'non-binary', 'offers']
    },
    {
      id: 6,
      name: "Falda Inclusiva Midi",
      price: 42.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.8,
      reviews: 92,
      sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
      colors: ["Negro", "Beige", "Vino"],
      badge: "Trending",
      sustainable: true,
      category: ['women', 'non-binary']
    }
  ];

  // Filtrar productos por categoría
  const filteredProducts = products.filter(product => 
    product.category.includes(category) || category === 'offers'
  );

  const handleViewProduct = (product: any) => {
    navigate('product', product);
  };

  const isInWishlist = (productId: number) => {
    return wishlistItems.some(item => item.id === productId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero de categoría */}
      <section className="relative bg-gradient-to-r from-pink-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {categoryInfo.title}
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                {categoryInfo.description}
              </p>
              <div className="flex items-center gap-4">
                <Badge className="bg-pink-100 text-pink-700">
                  {filteredProducts.length} productos
                </Badge>
                <Badge className="bg-green-100 text-green-700">
                  Envío gratis +$50
                </Badge>
              </div>
            </div>
            {categoryInfo.hero && (
              <div className="relative">
                <ImageWithFallback
                  src={categoryInfo.hero}
                  alt={categoryInfo.title}
                  className="w-full h-80 object-cover rounded-xl"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filtros y opciones */}
      <section className="py-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Destacados</SelectItem>
                  <SelectItem value="price-low">Precio: menor a mayor</SelectItem>
                  <SelectItem value="price-high">Precio: mayor a menor</SelectItem>
                  <SelectItem value="rating">Mejor valorados</SelectItem>
                  <SelectItem value="newest">Más nuevos</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterSize} onValueChange={setFilterSize}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Talla" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las tallas</SelectItem>
                  <SelectItem value="xs-s">XS - S</SelectItem>
                  <SelectItem value="m-l">M - L</SelectItem>
                  <SelectItem value="xl-plus">XL+</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterPrice} onValueChange={setFilterPrice}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Precio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los precios</SelectItem>
                  <SelectItem value="0-30">$0 - $30</SelectItem>
                  <SelectItem value="30-60">$30 - $60</SelectItem>
                  <SelectItem value="60+">$60+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de productos */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={() => handleViewProduct(product)}
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge className={
                      product.badge === "Bestseller" ? "bg-yellow-500 text-white" :
                      product.badge === "Nuevo" ? "bg-green-500 text-white" :
                      product.badge === "Plus Size" ? "bg-pink-500 text-white" :
                      product.badge === "Oferta" ? "bg-red-500 text-white" :
                      "bg-blue-500 text-white"
                    }>
                      {product.badge}
                    </Badge>
                    {product.sustainable && (
                      <Badge className="bg-green-600 text-white">
                        🌱 Eco
                      </Badge>
                    )}
                  </div>

                  {/* Botón de favorito */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                    aria-label="Agregar a favoritos"
                    onClick={() => addToWishlist(product)}
                  >
                    <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-pink-500 text-pink-500' : ''}`} />
                  </Button>

                  {/* Overlay con botón de compra */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                      onClick={() => handleViewProduct(product)}
                    >
                      <ShoppingBag className="mr-2 h-4 w-4" />
                      Vista Rápida
                    </Button>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h4 
                    className="font-semibold text-gray-900 mb-2 line-clamp-2 cursor-pointer hover:text-primary"
                    onClick={() => handleViewProduct(product)}
                  >
                    {product.name}
                  </h4>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Precio */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Tallas disponibles */}
                  <div className="mb-3">
                    <p className="text-xs text-gray-600 mb-1">Tallas disponibles:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.slice(0, 4).map((size) => (
                        <Badge key={size} variant="outline" className="text-xs">
                          {size}
                        </Badge>
                      ))}
                      {product.sizes.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{product.sizes.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                    onClick={() => addToCart({...product, selectedSize: 'M', selectedColor: product.colors[0]})}
                  >
                    Agregar al Carrito
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No se encontraron productos
              </h3>
              <p className="text-gray-600 mb-6">
                Intenta ajustar los filtros o buscar otro término
              </p>
              <Button onClick={() => navigate('home')}>
                Volver al inicio
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}