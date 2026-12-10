import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useNavigation } from "./AppRouter";
import embrillanceEssentials from 'figma:asset/e2530e61b0403f0a0957650a58e4e57d6fd9fe60.png';
import embrillanceAlphaTricks from 'figma:asset/da45e5dca1c0330bebcefb31596193eb723bfae6.png';
import embrillancePatchArtist from 'figma:asset/5066661b14f4f7942e51d54c8d41e1f6035d5c75.png';

export function FeaturedProducts() {
  const { navigate, addToCart, addToWishlist, wishlistItems } = useNavigation();
  const products = [
    {
      id: 1,
      name: "Embrilliance Essentials",
      price: 149.00,
      originalPrice: 199.00,
      image: embrillanceEssentials,
      rating: 4.8,
      reviews: 156,
      sizes: ["Windows", "Mac"],
      colors: ["Merge", "Size", "Colorize", "Monogram", "Letter"],
      badge: "Bestseller",
      sustainable: false,
      description: "Merge-Size-Colorize-Monogram-Letter tools for Mac and Windows"
    },
    {
      id: 2,
      name: "Embrilliance AlphaTricks",
      price: 199.00,
      originalPrice: null,
      image: embrillanceAlphaTricks,
      rating: 4.9,
      reviews: 89,
      sizes: ["Windows", "Mac"],
      colors: ["Advanced", "Lettering", "Management"],
      badge: "Popular",
      sustainable: false,
      description: "Advanced Lettering Management made Easy for Mac and Windows"
    },
    {
      id: 3,
      name: "Embrilliance PatchArtist",
      price: 299.00,
      originalPrice: 349.00,
      image: embrillancePatchArtist,
      rating: 4.7,
      reviews: 234,
      sizes: ["Windows", "Mac"],
      colors: ["Patch-Making", "Tools", "Designs", "Fonts"],
      badge: "New",
      sustainable: false,
      description: "Patch-Making Tools, Designs & Fonts for Fun and Profit"
    },
    {
      id: 4,
      name: "StitchArtist Level 1",
      price: 199.00,
      originalPrice: 249.00,
      image: "https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.6,
      reviews: 445,
      sizes: ["Windows", "Mac"],
      colors: ["Basic", "Digitizing", "Level1"],
      badge: "Beginner",
      sustainable: false,
      description: "Perfect starting point for embroidery digitizing"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Products
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular embroidery software, chosen for their quality, 
            ease of use, and ability to adapt to different skill levels and projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <Badge style={{
                    backgroundColor: 
                      product.badge === "Bestseller" ? "var(--brand-yellow)" :
                      product.badge === "New" ? "var(--brand-orange)" :
                      product.badge === "Beginner" ? "var(--brand-pink)" :
                      "var(--brand-purple)",
                    color: product.badge === "Bestseller" ? "#000" : "white"
                  }}>
                    {product.badge}
                  </Badge>
                  {product.badge === "Bestseller" && (
                    <Badge className="bg-green-600 text-white">
                      🏆 Top Rated
                    </Badge>
                  )}
                </div>

                {/* Wishlist button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                  aria-label="Add to wishlist"
                  onClick={() => addToWishlist(product)}
                >
                  <Heart className={`h-4 w-4 ${wishlistItems.some(item => item.id === product.id) ? 'fill-pink-500 text-pink-500' : ''}`} />
                </Button>

                {/* Overlay with purchase button */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button 
                    className="bg-white text-black hover:bg-gray-100"
                    onClick={() => navigate('product', product)}
                  >
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Quick View
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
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

                {/* Price */}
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

                {/* Available platforms */}
                <div className="mb-3">
                  <p className="text-xs text-gray-600 mb-1">Available for:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.map((platform) => (
                      <Badge key={platform} variant="outline" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Key features */}
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-1">Key Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.colors.slice(0, 3).map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs bg-purple-50 text-purple-700">
                        {feature}
                      </Badge>
                    ))}
                    {product.colors.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{product.colors.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => addToCart({...product, selectedSize: product.sizes[0], selectedColor: product.colors[0]})}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-gray-300"
            onClick={() => navigate('products')}
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}