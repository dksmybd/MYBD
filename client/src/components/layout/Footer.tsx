import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1f1e1c] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <div className="w-4 h-4 bg-secondary rounded-sm rotate-45 transform" />
              </div>
              <span className="text-2xl font-bold font-poppins text-white">
                MY<span className="text-secondary">BD</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Your premier partner for professional printing, graphic design, and premium corporate gifting solutions. We bring your brand to life.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/"><span className="hover:text-secondary transition-colors cursor-pointer">Home</span></Link></li>
              <li><Link href="/about"><span className="hover:text-secondary transition-colors cursor-pointer">About Us</span></Link></li>
              <li><Link href="/products"><span className="hover:text-secondary transition-colors cursor-pointer">Products</span></Link></li>
              <li><Link href="/corporate-gifts"><span className="hover:text-secondary transition-colors cursor-pointer">Corporate Gifts</span></Link></li>
              <li><Link href="/blog"><span className="hover:text-secondary transition-colors cursor-pointer">Blog</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-secondary transition-colors">Digital Printing</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Offset Printing</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Graphic Design</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Custom Packaging</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Premium Merchandise</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm">Plot 704, 92, Aashirwad Apartments, IP Extension, Delhi - 110 092</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm">+91 8287308878</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm">Info@mybd.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm">www.mybd.in</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} MYBD. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}