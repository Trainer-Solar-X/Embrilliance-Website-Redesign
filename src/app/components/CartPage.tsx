import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck, Tag } from "lucide-react";
import { useNavigation } from "./AppRouter";
import { useState } from "react";

export function CartPage() {
  const { cartItems, removeFromCart, navigate } = useNavigation();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const discount = appliedPromo === 'YOUTH10' ? subtotal * 0.1 : 0;
  const total = subtotal + shipping - discount;

  const applyPromoCode = () => {
    if (promoCode === 'YOUTH10') {
      setAppliedPromo(promoCode);
      setPromoCode('');
    } else {
      alert('Código promocional inválido');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Tu carrito está vacío
            </h2>
            <p className="text-gray-600 mb-8">
              ¡Descubre nuestra increíble colección inclusiva y encuentra tu próxima prenda favorita!
            </p>
            <Button 
              onClick={() => navigate('home')}
              className="bg-pink-500 hover:bg-pink-600 text-white"
            >
              Continuar Comprando
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continuar Comprando
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Tu Carrito
            </h1>
            <p className="text-gray-600">
              {cartItems.length} {cartItems.length === 1 ? 'producto' : 'productos'} en tu carrito
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Productos en el carrito */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg cursor-pointer"
                        onClick={() => navigate('product', item)}
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 
                        className="font-semibold text-gray-900 mb-1 cursor-pointer hover:text-pink-500"
                        onClick={() => navigate('product', item)}
                      >
                        {item.name}
                      </h3>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <span>Talla: {item.size}</span>
                        <span>Color: {item.color}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              // Aquí implementarías la lógica para reducir cantidad
                              console.log('Reducir cantidad');
                            }}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="font-medium min-w-[30px] text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              // Aquí implementarías la lógica para aumentar cantidad
                              console.log('Aumentar cantidad');
                            }}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-semibold text-lg">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Código promocional */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Tag className="h-5 w-5 text-gray-400" />
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      placeholder="Código promocional"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                    <Button 
                      variant="outline"
                      onClick={applyPromoCode}
                      disabled={!promoCode.trim()}
                    >
                      Aplicar
                    </Button>
                  </div>
                </div>
                {appliedPromo && (
                  <div className="mt-3 flex items-center gap-2 text-green-600">
                    <Badge className="bg-green-100 text-green-700">
                      Código {appliedPromo} aplicado - 10% de descuento
                    </Badge>
                  </div>
                )}
                <div className="mt-3 text-sm text-gray-600">
                  <p>💡 Códigos disponibles: <code className="bg-gray-100 px-1 rounded">YOUTH10</code> para 10% de descuento</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-6">Resumen del Pedido</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} productos)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1">
                      Envío
                      {shipping === 0 && (
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          ¡Gratis!
                        </Badge>
                      )}
                    </span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Descuento ({appliedPromo})</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <Separator />
                  
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {shipping > 0 && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-700">
                      <Truck className="h-4 w-4" />
                      <span className="text-sm">
                        ¡Agrega ${(50 - subtotal).toFixed(2)} más para envío gratis!
                      </span>
                    </div>
                  </div>
                )}

                <Button 
                  size="lg" 
                  className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white"
                >
                  Proceder al Checkout
                </Button>

                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    <span>Envío gratis en compras +$50</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    <span>Devoluciones gratis por 30 días</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-3">¿Necesitas ayuda?</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Chat con Soporte
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Productos recomendados */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8">También te puede interesar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 20,
                name: "Suéter Cómodo",
                price: 54.99,
                image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              },
              {
                id: 21,
                name: "Pantalón Versátil",
                price: 67.99,
                image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              },
              {
                id: 22,
                name: "Camisa Inclusiva",
                price: 43.99,
                image: "https://images.unsplash.com/photo-1583846112630-691b8ef90f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              },
              {
                id: 23,
                name: "Vestido Fluido",
                price: 59.99,
                image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              }
            ].map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onClick={() => navigate('product', product)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">{product.name}</h4>
                  <div className="text-lg font-bold">${product.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}