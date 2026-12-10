import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { 
  Camera,
  Music2,
  ThumbsUp,
  Play,
  Mail, 
  Phone, 
  MapPin,
  Heart,
  Shield,
  Truck,
  RefreshCw
} from "lucide-react";

export function Footer() {
  const footerLinks = {
    shop: [
      { name: "StitchArtist Level 1", href: "#" },
      { name: "StitchArtist Level 2", href: "#" },
      { name: "StitchArtist Level 3", href: "#" },
      { name: "Essentials", href: "#" },
      { name: "AlphaTricks", href: "#" },
      { name: "Special Offers", href: "#" }
    ],
    help: [
      { name: "System Requirements", href: "#" },
      { name: "Downloads", href: "#" },
      { name: "Tutorials", href: "#" },
      { name: "Support", href: "#" },
      { name: "FAQ", href: "#" },
      { name: "Contact", href: "#" }
    ],
    company: [
      { name: "About Brian Bailie", href: "#" },
      { name: "Our Mission", href: "#" },
      { name: "Community", href: "#" },
      { name: "Testimonials", href: "#" },
      { name: "Press", href: "#" },
      { name: "Partners", href: "#" }
    ]
  };

  const socialLinks = [
    { name: "Instagram", icon: Camera, href: "#", color: "hover:text-pink-500" },
    { name: "TikTok", icon: Music2, href: "#", color: "hover:text-blue-500" },
    { name: "Facebook", icon: ThumbsUp, href: "#", color: "hover:text-blue-600" },
    { name: "YouTube", icon: Play, href: "#", color: "hover:text-red-500" }
  ];

  const features = [
    {
      icon: Truck,
      title: "Instant Download",
      description: "Get started today"
    },
    {
      icon: RefreshCw,
      title: "90-Day Guarantee",
      description: "Money back promise"
    },
    {
      icon: Shield,
      title: "Secure Purchase",
      description: "Safe & protected"
    },
    {
      icon: Heart,
      title: "Community Support",
      description: "Join thousands of users"
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Features section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <feature.icon className="h-6 w-6 text-pink-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{feature.title}</h4>
                  <p className="text-xs text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company information */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">
              EMBRILLIANCE<span className="text-pink-500">™</span>
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Professional embroidery software that's Fun, Easy and Affordable. 
              We make embroidery digitizing accessible to everyone - from hobbyists 
              to professionals. That's why we say "Embroidery for the Rest of Us!"
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Subscribe to our newsletter</h4>
              <div className="flex gap-2">
                <Input 
                  placeholder="Your email" 
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                />
                <Button className="bg-pink-500 hover:bg-pink-600">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Get exclusive designs, tutorials, and product updates
              </p>
            </div>

            {/* Social media */}
            <div>
              <h4 className="font-semibold mb-3">Follow us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`text-gray-400 ${social.color} transition-colors duration-200`}
                    aria-label={`Follow on ${social.name}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 mb-6">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact information */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail className="h-4 w-4" />
                <span>support@embrilliance.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Embroidery Software HQ, USA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Footer bottom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="md:flex md:items-center md:justify-between">
          <div className="text-sm text-gray-400">
            <p>© 2025 Embrilliance™. All rights reserved.</p>
            <p className="mt-1">
              Making embroidery accessible to everyone. 
              <span className="text-pink-500"> Embroidery for the Rest of Us! ✨</span>
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                License Agreement
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
