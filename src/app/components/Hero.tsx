import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight, Sparkles, Heart, Scissors, Zap } from "lucide-react";
import { useNavigation } from "./AppRouter";
import brianBailieImage from 'figma:asset/5a1d402c08e51a1fcbe05335222011754a2b91b9.png';

export function Hero() {
  const { navigate } = useNavigation();
  return (
    <section className="relative py-16 md:py-24" style={{background: 'linear-gradient(to right, #fff9e6, #fef3e6)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Contenido textual */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2" style={{color: 'var(--brand-orange)'}}>
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium">Professional Embroidery Software</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Hello, I'm 
              <span style={{color: 'var(--brand-purple)'}}> Brian Bailie</span>
              <span style={{color: 'var(--brand-golden)'}}> Welcome to Embrilliance!</span>
            </h2>
            
            <p className="text-lg text-gray-600 max-w-md">
              Embrilliance™ makes embroidery software Fun, Easy and Affordable for all levels of hobbyists and professionals. 
              These titles have versions for Windows and MacOS. That's why we say it's "Embroidery for the Rest of Us!"
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                style={{backgroundColor: 'var(--brand-purple)'}}
                className="text-white hover:opacity-90"
                onClick={() => navigate('products')}
              >
                Shop Software
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                style={{borderColor: 'var(--brand-golden)', color: 'var(--brand-golden)'}}
                className="hover:bg-accent"
                onClick={() => navigate('contact')}
              >
                <Heart className="mr-2 h-5 w-5" />
                90 Day Guarantee
              </Button>
            </div>

            {/* Software features */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200 max-w-md">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">Mac+PC</div>
                <div className="text-sm text-gray-600">Both Versions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">No</div>
                <div className="text-sm text-gray-600">Dongles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">90 Day</div>
                <div className="text-sm text-gray-600">Guarantee</div>
              </div>
            </div>
          </div>

          {/* Imagen principal */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden p-8" style={{background: 'linear-gradient(to bottom right, #fef3e6, #f3e8ff)'}}>
              <ImageWithFallback
                src={brianBailieImage}
                alt="Brian Bailie presenting Embrilliance embroidery software"
                className="w-full h-96 object-cover rounded-xl"
              />
              
              {/* Overlay con mensaje de embroidery */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm font-medium text-gray-900">
                  "You are smart and creative. YOU CAN DO THIS!"
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Embroidery for the Rest of Us - Happy Stitching!
                </p>
              </div>
            </div>

            {/* Elementos decorativos */}
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full flex items-center justify-center shadow-lg" style={{backgroundColor: 'var(--brand-yellow)'}}>
              <Scissors className="h-8 w-8 text-black" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg" style={{backgroundColor: 'var(--brand-pink)'}}>
              <Zap className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}