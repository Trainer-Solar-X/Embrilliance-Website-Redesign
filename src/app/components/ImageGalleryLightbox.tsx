import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
}

interface ImageGalleryLightboxProps {
  images: GalleryImage[];
  isOpen: boolean;
  currentImageIndex: number;
  onClose: () => void;
  onImageChange: (index: number) => void;
}

export function ImageGalleryLightbox({ 
  images, 
  isOpen, 
  currentImageIndex, 
  onClose, 
  onImageChange 
}: ImageGalleryLightboxProps) {
  
  const currentImage = images[currentImageIndex];

  const goToPrevious = () => {
    const newIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
    onImageChange(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
    onImageChange(newIndex);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (event.key) {
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case 'Escape':
          onClose();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentImageIndex]);

  if (!currentImage) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-full h-[90vh] p-0 bg-black/95 border-none">
        {/* Accessibility title and description - hidden from view */}
        <DialogTitle className="sr-only">
          {currentImage.title}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Image gallery lightbox showing {currentImage.alt}. Image {currentImageIndex + 1} of {images.length}. Use arrow keys to navigate or press Escape to close.
        </DialogDescription>
        
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-50 text-white hover:bg-white/20 rounded-full w-10 h-10"
          onClick={onClose}
        >
          <X className="w-6 h-6" />
        </Button>

        {/* Navigation buttons */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20 rounded-full w-12 h-12"
          onClick={goToPrevious}
        >
          <ChevronLeft className="w-8 h-8" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20 rounded-full w-12 h-12"
          onClick={goToNext}
        >
          <ChevronRight className="w-8 h-8" />
        </Button>

        {/* Main image container */}
        <div className="flex items-center justify-center h-full p-8">
          <div className="relative max-w-full max-h-full">
            <ImageWithFallback
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            
            {/* Image info overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <h3 className="text-white text-xl font-semibold mb-2">
                {currentImage.title}
              </h3>
              <p className="text-white/80 text-sm">
                Image {currentImageIndex + 1} of {images.length}
              </p>
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
          <div className="flex justify-center space-x-2 overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => onImageChange(index)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  index === currentImageIndex
                    ? 'border-white scale-110'
                    : 'border-white/30 hover:border-white/60'
                }`}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}