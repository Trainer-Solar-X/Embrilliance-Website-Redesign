import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ImageGalleryLightbox } from "./ImageGalleryLightbox";
import { Mail, User, Calendar, Heart } from "lucide-react";
import christmasGnomeEmbroidery from "figma:asset/48cabbdfd25a99a0873de58ef89e1712211de95d.png";
import embroideredEarrings from "figma:asset/b25636e7950aeed5569143e9d22290447aefec33.png";
import floralEmbroidery from "figma:asset/1ad360503f06c93dc5467745f4c85965d9b94292.png";
import booPatch from "figma:asset/d248086349dc9a142b722250ac69eae5fd7df210.png";
import mandalaCoasters from "figma:asset/26e5c9304730de0ca3565056f24113ffaf5bfb5c.png";
import catPatch from "figma:asset/7f77b3162115f5b0f6d753eef22a6d40cc60662d.png";

export function NewsletterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    interests: [] as string[]
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    {
      id: 1,
      src: christmasGnomeEmbroidery,
      alt: "Christmas gnome embroidery design with 'Gnome for the Holidays' text",
      title: "Holiday Embroidery"
    },
    {
      id: 2,
      src: embroideredEarrings,
      alt: "Handmade embroidered earrings with green and red tassels",
      title: "Embroidered Accessories"
    },
    {
      id: 3,
      src: floralEmbroidery,
      alt: "Beautiful floral embroidery on white fabric with decorative text",
      title: "Floral Designs"
    },
    {
      id: 4,
      src: booPatch,
      alt: "Purple 'Boo!' embroidered patch with ghost design",
      title: "Halloween Patches"
    },
    {
      id: 5,
      src: mandalaCoasters,
      alt: "Pink and teal mandala design embroidered coasters",
      title: "Decorative Coasters"
    },
    {
      id: 6,
      src: catPatch,
      alt: "Black cat embroidered patch with 'COLTON' text and green eyes",
      title: "Custom Patches"
    }
  ];

  const interests = [
    "Free Designs",
    "Tutorials & Tips", 
    "Product Updates",
    "Community Projects",
    "Special Offers",
    "New Releases"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleInterestChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const openLightbox = (imageIndex: number) => {
    setCurrentImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const handleImageChange = (newIndex: number) => {
    setCurrentImageIndex(newIndex);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-lg">
            <div 
              className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
              style={{ backgroundColor: 'var(--brand-purple)' }}
            >
              <Heart className="w-10 h-10 text-white fill-current" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to the Family!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for joining our embroidery community! You'll receive your first newsletter with free designs and tutorials soon.
            </p>
            <Button
              size="lg"
              className="text-white"
              style={{ backgroundColor: 'var(--brand-orange)' }}
              onClick={() => setIsSubmitted(false)}
            >
              Back to Newsletter
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="py-16" style={{ background: "linear-gradient(to right, #fff9e6, #f3e8ff)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Join the Embrilliance Community
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get free embroidery designs, exclusive tutorials, early access to new products, 
            and inspiration from fellow creators delivered straight to your inbox.
          </p>
        </div>
      </div>

      {/* Newsletter Signup Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white shadow-xl">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Benefits */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">What You'll Get:</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center mt-1"
                        style={{ backgroundColor: 'var(--brand-yellow)' }}
                      >
                        <span className="text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Free Embroidery Designs</h3>
                        <p className="text-gray-600">Monthly exclusive designs you won't find anywhere else</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center mt-1"
                        style={{ backgroundColor: 'var(--brand-orange)' }}
                      >
                        <span className="text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Expert Tutorials</h3>
                        <p className="text-gray-600">Step-by-step guides from embroidery professionals</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center mt-1"
                        style={{ backgroundColor: 'var(--brand-pink)' }}
                      >
                        <span className="text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Early Access</h3>
                        <p className="text-gray-600">Be the first to try new software features and products</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center mt-1"
                        style={{ backgroundColor: 'var(--brand-purple)' }}
                      >
                        <span className="text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Community Spotlights</h3>
                        <p className="text-gray-600">Featured projects from the Embrilliance community</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Signup Form */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Sign Up Today</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="firstName"
                            type="text"
                            placeholder="First name"
                            className="pl-10"
                            value={formData.firstName}
                            onChange={(e) => setFormData(prev => ({...prev, firstName: e.target.value}))}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="lastName"
                            type="text"
                            placeholder="Last name"
                            className="pl-10"
                            value={formData.lastName}
                            onChange={(e) => setFormData(prev => ({...prev, lastName: e.target.value}))}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          className="pl-10"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label>I'm interested in: (select all that apply)</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {interests.map((interest) => (
                          <label key={interest} className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.interests.includes(interest)}
                              onChange={() => handleInterestChange(interest)}
                              className="rounded border-gray-300"
                              style={{ accentColor: 'var(--brand-purple)' }}
                            />
                            <span className="text-sm text-gray-700">{interest}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full text-white"
                      style={{ backgroundColor: 'var(--brand-purple)' }}
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Join Our Newsletter
                    </Button>

                    <p className="text-xs text-gray-500 text-center">
                      By subscribing, you agree to receive emails from Embrilliance. You can unsubscribe at any time.
                    </p>
                  </form>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Photo Gallery Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Community Gallery
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get inspired by beautiful embroidery work from our community of creators. 
              These could be your projects featured in our next newsletter!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div 
                key={image.id} 
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-square">
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-semibold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.title}
                  </h3>
                </div>
                {/* Click indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Share your own embroidery creations and get featured in our newsletter and gallery!
            </p>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 hover:text-white transition-colors"
              style={{
                borderColor: 'var(--brand-pink)',
                color: 'var(--brand-pink)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--brand-pink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Submit Your Project
            </Button>
          </div>
        </div>
      </div>

      {/* Image Gallery Lightbox */}
      <ImageGalleryLightbox
        images={galleryImages}
        isOpen={lightboxOpen}
        currentImageIndex={currentImageIndex}
        onClose={closeLightbox}
        onImageChange={handleImageChange}
      />
    </div>
  );
}