import { Button } from "@/components/ui/button";
import { ArrowRight, Printer, PenTool, Gift, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import printingImg from "@/assets/images/printing.png";
import designingImg from "@/assets/images/designing.png";
import giftsImg from "@/assets/images/corporate-gifts.png";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="font-sans text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-50 pt-16 md:pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                Premium Corporate Solutions
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold font-poppins text-foreground leading-tight mb-6">
                Elevate your brand with <span className="text-primary">expert printing</span> & <span className="text-secondary">gifting</span>.
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We provide end-to-end solutions for all your corporate needs—from high-quality commercial printing to bespoke graphic design and premium corporate gifts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 rounded-full text-base font-medium shadow-lg shadow-primary/25">
                  Explore Products
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-base font-medium border-gray-300 hover:bg-gray-100">
                  Contact Us <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              
              <div className="mt-10 flex items-center gap-6 text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" /> Premium Quality
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" /> Fast Delivery
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src={printingImg} alt="Modern printing press" className="w-full h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white shrink-0">
                        <Printer className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground font-poppins">Commercial Printing</h4>
                        <p className="text-sm text-gray-600">High-volume, flawless precision.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Our Core Services</h2>
            <p className="text-gray-600 text-lg">Comprehensive solutions tailored to represent your business in the best possible light.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="h-60 overflow-hidden">
                <img src={printingImg} alt="Printing" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                  <Printer className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-poppins mb-3">Premium Printing</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">From business cards and brochures to large format banners and packaging, we deliver vibrant, high-resolution prints that demand attention.</p>
                <Link href="/products">
                  <span className="inline-flex items-center text-primary font-medium hover:text-primary/80 cursor-pointer">
                    View Products <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="h-60 overflow-hidden">
                <img src={designingImg} alt="Designing" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center mb-6">
                  <PenTool className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-poppins mb-3">Graphic Design</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">Our creative team transforms your ideas into visually stunning assets. We handle brand identity, layout design, and bespoke illustrations.</p>
                <Link href="/about">
                  <span className="inline-flex items-center text-secondary font-medium hover:text-secondary/80 cursor-pointer">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="h-60 overflow-hidden">
                <img src={giftsImg} alt="Corporate Gifting" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                  <Gift className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-poppins mb-3">Corporate Gifting</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">Build lasting relationships with curated, branded merchandise. Mugs, premium pens, tech gadgets, and luxurious custom gift boxes.</p>
                <Link href="/corporate-gifts">
                  <span className="inline-flex items-center text-primary font-medium hover:text-primary/80 cursor-pointer">
                    View Catalog <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px]"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">Ready to bring your vision to life?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Let's discuss your upcoming project. Our team is ready to provide you with a custom quote and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8 rounded-full text-base font-medium shadow-lg shadow-secondary/25">
              Request a Quote
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-base font-medium border-white/20 text-white hover:bg-white/10">
              Browse Corporate Gifts
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}