import { Button } from "@/components/ui/button";
import { ArrowRight, Printer, PenTool, Gift, CheckCircle2, Star, Quote, ShieldCheck, Zap, Target, Users, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";
import printingImg from "@/assets/images/printing.png";
import designingImg from "@/assets/images/designing.png";
import giftsImg from "@/assets/images/corporate-gifts.png";
import blogHeroImg from "@/assets/images/blog-hero.png";
import blogGiftsImg from "@/assets/images/blog-gifts.png";
import { Link } from "wouter";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Marketing Director",
    company: "TechFlow Solutions",
    content: "MYBD transformed our corporate gifting strategy. The quality of the merchandise and the custom packaging exceeded our expectations. Highly recommended!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder & CEO",
    company: "Innovate Inc",
    content: "The printing quality for our large format banners was spectacular. They delivered exactly on time for our big industry tradeshow. Fantastic partner to work with.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Event Coordinator",
    company: "Summit Events",
    content: "I've worked with many print shops, but MYBD's attention to detail and customer service sets them apart. They are my go-to for all our event materials.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Operations Manager",
    company: "Global Logistics",
    content: "Fast, reliable, and exceptional quality. The bespoke graphic design work they did for our rebranding was fresh and exactly what we were looking for.",
    rating: 5,
  }
];

const coreValues = [
  {
    title: "Uncompromising Quality",
    description: "We utilize state-of-the-art technology and premium materials to ensure every project meets our rigorous standards.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />
  },
  {
    title: "Speed & Efficiency",
    description: "We understand business moves fast. Our optimized workflows allow us to meet tight deadlines without sacrificing quality.",
    icon: <Zap className="w-8 h-8 text-secondary" />
  },
  {
    title: "Precision",
    description: "From color matching to die-cutting, we obsess over the details so your brand is represented exactly as intended.",
    icon: <Target className="w-8 h-8 text-primary" />
  },
  {
    title: "Client Partnership",
    description: "We view our clients as long-term partners, providing dedicated support and expert advice at every step.",
    icon: <Users className="w-8 h-8 text-secondary" />
  }
];

const recentBlogs = [
  {
    title: "The Impact of Print Marketing in a Digital World",
    excerpt: "Why tangible marketing materials still hold massive value for your brand identity and how to leverage them effectively.",
    category: "Printing",
    date: "Oct 24, 2024",
    image: blogHeroImg,
    author: "Sarah Jenkins"
  },
  {
    title: "Choosing the Right Paper Stock for Business Cards",
    excerpt: "A comprehensive guide to understanding paper weights, finishes, and textures to make the best first impression.",
    category: "Design",
    date: "Oct 18, 2024",
    image: printingImg,
    author: "Mike Torres"
  },
  {
    title: "Top 5 Corporate Gifting Trends for the Holidays",
    excerpt: "Discover what companies are gifting this year to stand out, show appreciation, and boost employee morale.",
    category: "Gifting",
    date: "Oct 12, 2024",
    image: blogGiftsImg,
    author: "Emily Chen"
  },
  {
    title: "How to Design for Large Format Prints",
    excerpt: "Tips and tricks for ensuring your banners and trade show displays look crisp and professional from a distance.",
    category: "Design",
    date: "Oct 05, 2024",
    image: designingImg,
    author: "Alex Wong"
  }
];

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

      {/* Core Values Carousel */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Our Core Values</h2>
              <p className="text-gray-600 text-lg">The principles that guide our work and our relationships with clients.</p>
            </div>
          </div>
          
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative"
          >
            <CarouselContent className="-ml-4">
              {coreValues.map((value, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 border border-gray-100">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold font-poppins mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute -top-16 right-16 flex gap-2">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-10 w-10 border-gray-200 hover:bg-primary hover:text-white" />
              <CarouselNext className="relative inset-0 translate-y-0 h-10 w-10 border-gray-200 hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Client Testimonials</h2>
              <p className="text-gray-600 text-lg">Don't just take our word for it. Here's what our partners have to say.</p>
            </div>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col relative">
                    <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-200 opacity-50" />
                    <div className="flex text-secondary mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic mb-8 flex-1 leading-relaxed text-lg z-10 relative">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold font-poppins text-[#1f1e1c]">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">{testimonial.role}, {testimonial.company}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute -top-16 right-16 flex gap-2">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-10 w-10 border-gray-200 hover:bg-primary hover:text-white" />
              <CarouselNext className="relative inset-0 translate-y-0 h-10 w-10 border-gray-200 hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Blogs Carousel */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Latest Insights</h2>
              <p className="text-gray-600 text-lg">Stay updated with the latest trends in printing and corporate gifting.</p>
            </div>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative"
          >
            <CarouselContent className="-ml-4">
              {recentBlogs.map((post, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                        <span className="bg-primary/10 text-primary font-medium px-3 py-1 rounded-full text-xs">{post.category}</span>
                        <span className="flex items-center gap-1.5 text-xs"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                      </div>
                      <h3 className="text-xl font-bold font-poppins mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3 text-sm flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                          <User className="w-4 h-4" /> {post.author}
                        </div>
                        <span className="inline-flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform cursor-pointer">
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute -top-16 right-16 flex gap-2">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-10 w-10 border-gray-200 hover:bg-primary hover:text-white" />
              <CarouselNext className="relative inset-0 translate-y-0 h-10 w-10 border-gray-200 hover:bg-primary hover:text-white" />
            </div>
          </Carousel>

          <div className="mt-12 flex justify-center">
            <Link href="/blog">
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-12 font-medium shadow-sm">
                View All Articles <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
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