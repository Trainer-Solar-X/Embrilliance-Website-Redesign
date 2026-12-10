import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, ShoppingBag, Star, Truck, RefreshCw, Shield, ArrowLeft, Share2, Minus, Plus } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { useState } from "react";

export function ProductPage() {
  const { pageData: product, navigate, addToCart, addToWishlist, wishlistItems } = useNavigation();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Producto no encontrado</h2>
          <Button onClick={() => navigate('home')}>Volver al inicio</Button>
        </div>
      </div>
    );
  }

  const productImages = [
    product.image,
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1582552938357-32b906df40cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  ];

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Por favor selecciona talla y color');
      return;
    }
    
    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity
    });
  };

  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  const relatedProducts = [
    {
      id: 10,
      name: "Producto Similar 1",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      rating: 4.5
    },
    {
      id: 11,
      name: "Producto Similar 2",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      rating: 4.7
    },
    {
      id: 12,
      name: "Producto Similar 3",
      price: 54.99,
      image: "https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      rating: 4.6
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <button onClick={() => navigate('home')} className="hover:text-primary">
              Inicio
            </button>
            <span>/</span>
            <button onClick={() => navigate('women')} className="hover:text-primary">
              Categoría
            </button>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Botón volver */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Galería de imágenes */}
          <div className="space-y-4">
            <div className="relative">
              <ImageWithFallback
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover rounded-lg"
              />
              {product.badge && (
                <Badge className="absolute top-4 left-4 bg-pink-500 text-white">
                  {product.badge}
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 bg-white/80 hover:bg-white"
                onClick={() => addToWishlist(product)}
              >
                <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-pink-500 text-pink-500' : ''}`} />
              </Button>
            </div>
            
            {/* Miniaturas */}
            <div className="flex gap-2 overflow-x-auto">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 ${
                    selectedImage === index ? 'border-pink-500' : 'border-gray-200'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} vista ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Información del producto */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              
              {/* Rating y reseñas */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviews} reseñas)
                </span>
              </div>

              {/* Precio */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <Badge className="bg-red-100 text-red-700">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </Badge>
                )}
              </div>
            </div>

            {/* Descripción corta */}
            <div>
              <p className="text-gray-600">
                Una prenda diseñada pensando en la comodidad, estilo e inclusión. 
                Fabricada con materiales de alta calidad y un diseño versátil que 
                se adapta a diferentes estilos y ocasiones.
              </p>
            </div>

            {/* Selección de color */}
            <div>
              <h3 className="font-semibold mb-3">Color: {selectedColor}</h3>
              <div className="flex gap-2">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 ${
                      selectedColor === color ? 'border-pink-500' : 'border-gray-300'
                    }`}
                    style={{
                      backgroundColor: 
                        color === "Negro" ? "#000" :
                        color === "Blanco" ? "#fff" :
                        color === "Azul" ? "#3b82f6" :
                        color === "Rosa" ? "#ec4899" :
                        color === "Verde" ? "#10b981" :
                        color === "Morado" ? "#8b5cf6" :
                        color === "Gris" ? "#6b7280" :
                        color === "Arcoíris" ? "linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)" :
                        "#f59e0b"
                    }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Selección de talla */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Talla: {selectedSize}</h3>
                <Button variant="link" className="text-sm text-pink-500 p-0">
                  Guía de tallas
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md ${
                      selectedSize === size 
                        ? 'border-pink-500 bg-pink-50 text-pink-700' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Cantidad */}
            <div>
              <h3 className="font-semibold mb-3">Cantidad</h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 border rounded-md min-w-[60px] text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Agregar al Carrito - ${(product.price * quantity).toFixed(2)}
              </Button>
              
              <div className="flex gap-2">
                <Button variant="outline" size="lg" className="flex-1">
                  Comprar Ahora
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Beneficios */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center">
                  <Truck className="h-6 w-6 text-green-500 mb-2" />
                  <span className="text-sm text-gray-600">Envío gratis +$50</span>
                </div>
                <div className="flex flex-col items-center">
                  <RefreshCw className="h-6 w-6 text-blue-500 mb-2" />
                  <span className="text-sm text-gray-600">Devolución 30 días</span>
                </div>
                <div className="flex flex-col items-center">
                  <Shield className="h-6 w-6 text-purple-500 mb-2" />
                  <span className="text-sm text-gray-600">Compra segura</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs con información adicional */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Descripción</TabsTrigger>
              <TabsTrigger value="sizing">Tallas y Ajuste</TabsTrigger>
              <TabsTrigger value="reviews">Reseñas ({product.reviews})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Sobre este producto</h3>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Este producto ha sido diseñado con un enfoque inclusivo, pensando en 
                      la diversidad de cuerpos, estilos y necesidades de nuestra comunidad.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Materiales de alta calidad y sostenibles</li>
                      <li>Diseño versátil que se adapta a diferentes estilos</li>
                      <li>Corte inclusivo disponible en múltiples tallas</li>
                      <li>Fácil cuidado y mantenimiento</li>
                      <li>Fabricado con prácticas éticas y responsables</li>
                    </ul>
                    {product.sustainable && (
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2">🌱 Compromiso Sostenible</h4>
                        <p className="text-green-700 text-sm">
                          Este producto está fabricado con materiales reciclados y procesos 
                          eco-amigables, reduciendo su impacto ambiental.
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="sizing" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Guía de Tallas Inclusiva</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-200">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="border border-gray-200 p-3 text-left">Talla</th>
                          <th className="border border-gray-200 p-3 text-left">Pecho/Busto</th>
                          <th className="border border-gray-200 p-3 text-left">Cintura</th>
                          <th className="border border-gray-200 p-3 text-left">Cadera</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-200 p-3">XS</td>
                          <td className="border border-gray-200 p-3">81-86 cm</td>
                          <td className="border border-gray-200 p-3">61-66 cm</td>
                          <td className="border border-gray-200 p-3">86-91 cm</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-gray-200 p-3">S</td>
                          <td className="border border-gray-200 p-3">86-91 cm</td>
                          <td className="border border-gray-200 p-3">66-71 cm</td>
                          <td className="border border-gray-200 p-3">91-96 cm</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-200 p-3">M</td>
                          <td className="border border-gray-200 p-3">91-96 cm</td>
                          <td className="border border-gray-200 p-3">71-76 cm</td>
                          <td className="border border-gray-200 p-3">96-101 cm</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-gray-200 p-3">L</td>
                          <td className="border border-gray-200 p-3">96-101 cm</td>
                          <td className="border border-gray-200 p-3">76-81 cm</td>
                          <td className="border border-gray-200 p-3">101-106 cm</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-200 p-3">XL+</td>
                          <td className="border border-gray-200 p-3">101+ cm</td>
                          <td className="border border-gray-200 p-3">81+ cm</td>
                          <td className="border border-gray-200 p-3">106+ cm</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">💡 Consejos de Ajuste</h4>
                    <ul className="text-blue-700 text-sm space-y-1">
                      <li>• Nuestras tallas están diseñadas para ser inclusivas y cómodas</li>
                      <li>• Si estás entre dos tallas, te recomendamos la talla mayor</li>
                      <li>• Contáctanos si necesitas ayuda personalizada con las tallas</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold">Reseñas de Clientes</h3>
                    <Button variant="outline" size="sm">
                      Escribir reseña
                    </Button>
                  </div>
                  
                  <div className="space-y-6">
                    {/* Resumen de ratings */}
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <div className="text-3xl font-bold">{product.rating}</div>
                        <div className="flex justify-center mb-1">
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
                        <div className="text-sm text-gray-600">{product.reviews} reseñas</div>
                      </div>
                      <div className="flex-1">
                        {[5,4,3,2,1].map(stars => (
                          <div key={stars} className="flex items-center gap-2 mb-1">
                            <span className="text-sm w-2">{stars}</span>
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-yellow-400 h-2 rounded-full" 
                                style={{width: `${stars === 5 ? 70 : stars === 4 ? 20 : 5}%`}}
                              />
                            </div>
                            <span className="text-sm text-gray-600 w-8">
                              {stars === 5 ? '70%' : stars === 4 ? '20%' : '5%'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Reseñas individuales */}
                    <div className="space-y-4">
                      {[
                        {
                          name: "Alex M.",
                          rating: 5,
                          date: "15 ene 2025",
                          review: "¡Increíble! La calidad es excelente y el ajuste perfecto. Me encanta que sea una marca realmente inclusiva.",
                          verified: true
                        },
                        {
                          name: "Jordan L.",
                          rating: 4,
                          date: "12 ene 2025", 
                          review: "Muy cómodo y versátil. La tela es de buena calidad aunque el color se ve un poco diferente a las fotos.",
                          verified: true
                        },
                        {
                          name: "Sam R.",
                          rating: 5,
                          date: "10 ene 2025",
                          review: "Por fin una marca que entiende la diversidad. Excelente producto y servicio al cliente.",
                          verified: false
                        }
                      ].map((review, index) => (
                        <div key={index} className="border-b border-gray-200 pb-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{review.name}</span>
                              {review.verified && (
                                <Badge variant="outline" className="text-xs">
                                  Compra verificada
                                </Badge>
                              )}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <div className="flex mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-gray-600">{review.review}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Productos relacionados */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8">También te puede gustar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onClick={() => navigate('product', relatedProduct)}
                  />
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">{relatedProduct.name}</h4>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(relatedProduct.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({relatedProduct.rating})</span>
                  </div>
                  <div className="text-lg font-bold">${relatedProduct.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}