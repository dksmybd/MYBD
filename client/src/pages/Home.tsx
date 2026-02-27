import { Button } from "@/components/ui/button";
import { ArrowRight, Printer, PenTool, Gift, CheckCircle2, Star, Quote, ShieldCheck, Zap, Target, Users, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useQuery } from "@tanstack/react-query";
import { SeoHead } from "@/components/SeoHead";

const iconMap: Record<string, any> = {
  Printer, PenTool, Gift, ShieldCheck, Zap, Target, Users,
};

function getIcon(name: string | null, className = "w-6 h-6") {
  const Icon = iconMap[name || ""] || Printer;
  return <Icon className={className} />;
}

export default function Home() {
  const { data: servicesData = [] } = useQuery({ queryKey: ["/api/services"], queryFn: () => fetch("/api/services").then(r => r.json()) });
  const { data: testimonialsData = [] } = useQuery({ queryKey: ["/api/testimonials"], queryFn: () => fetch("/api/testimonials").then(r => r.json()) });
  const { data: coreValuesData = [] } = useQuery({ queryKey: ["/api/core-values"], queryFn: () => fetch("/api/core-values").then(r => r.json()) });
  const { data: blogPostsData = [] } = useQuery({ queryKey: ["/api/blog-posts"], queryFn: () => fetch("/api/blog-posts").then(r => r.json()) });
  const { data: pageData = [] } = useQuery({ queryKey: ["/api/page-content/home"], queryFn: () => fetch("/api/page-content/home").then(r => r.json()) });

  const hero = pageData.find((p: any) => p.section === "hero") || {};

  return (
    <div className="font-sans text-foreground">
      <SeoHead page="home" />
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
                {hero.subheading || "Premium Corporate Solutions"}
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold font-poppins text-foreground leading-tight mb-6">
                {hero.heading ? (
                  <span dangerouslySetInnerHTML={{ __html: hero.heading.replace(/expert printing/g, '<span class="text-primary">expert printing</span>').replace(/gifting/g, '<span class="text-secondary">gifting</span>') }} />
                ) : (
                  <>Elevate your brand with <span className="text-primary">expert printing</span> & <span className="text-secondary">gifting</span>.</>
                )}
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {hero.body || "We provide end-to-end solutions for all your corporate needs—from high-quality commercial printing to bespoke graphic design and premium corporate gifts."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={hero.buttonLink || "/products"}>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 rounded-full text-base font-medium shadow-lg shadow-primary/25">
                    {hero.buttonText || "Explore Products"}
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-base font-medium border-gray-300 hover:bg-gray-100">
                    Contact Us <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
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
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-200 h-[500px] flex items-center justify-center">
                {hero.imageUrl ? (
                  <img src={hero.imageUrl} alt="Hero" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <Printer className="w-24 h-24 text-primary/30" />
                  </div>
                )}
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
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      {servicesData.length > 0 && (
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Our Core Services</h2>
              <p className="text-gray-600 text-lg">Comprehensive solutions tailored to represent your business in the best possible light.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {servicesData.map((service: any) => (
                <div key={service.id} className="group rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300">
                  {service.imageUrl && (
                    <div className="h-60 overflow-hidden">
                      <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-8">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                      {getIcon(service.icon)}
                    </div>
                    <h3 className="text-xl font-bold font-poppins mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-3">{service.description}</p>
                    {service.link && (
                      <Link href={service.link}>
                        <span className="inline-flex items-center text-primary font-medium hover:text-primary/80 cursor-pointer">
                          Learn More <ArrowRight className="ml-2 w-4 h-4" />
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Core Values Carousel */}
      {coreValuesData.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Our Core Values</h2>
                <p className="text-gray-600 text-lg">The principles that guide our work and our relationships with clients.</p>
              </div>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="w-full relative">
              <CarouselContent className="-ml-4">
                {coreValuesData.map((value: any) => (
                  <CarouselItem key={value.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="h-full bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 border border-gray-100">
                        {getIcon(value.icon, "w-8 h-8 text-primary")}
                      </div>
                      <h3 className="text-xl font-bold font-poppins mb-3">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
      )}

      {/* Testimonials Carousel */}
      {testimonialsData.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Client Testimonials</h2>
                <p className="text-gray-600 text-lg">Don't just take our word for it. Here's what our partners have to say.</p>
              </div>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="w-full relative">
              <CarouselContent className="-ml-4">
                {testimonialsData.map((testimonial: any) => (
                  <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="h-full bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col relative">
                      <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-200 opacity-50" />
                      <div className="flex text-secondary mb-6">
                        {[...Array(testimonial.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 italic mb-8 flex-1 leading-relaxed text-lg z-10 relative">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-4 mt-auto">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                          {testimonial.name?.charAt(0)}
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
      )}

      {/* Blogs Carousel */}
      {blogPostsData.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Latest Insights</h2>
                <p className="text-gray-600 text-lg">Stay updated with the latest trends in printing and corporate gifting.</p>
              </div>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="w-full relative">
              <CarouselContent className="-ml-4">
                {blogPostsData.map((post: any) => (
                  <CarouselItem key={post.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="h-full bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col">
                      {post.imageUrl && (
                        <div className="aspect-[4/3] overflow-hidden">
                          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                      )}
                      <div className="p-8 flex flex-col flex-1">
                        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                          <span className="bg-primary/10 text-primary font-medium px-3 py-1 rounded-full text-xs">{post.category}</span>
                          {post.publishedAt && (
                            <span className="flex items-center gap-1.5 text-xs">
                              <Calendar className="w-3.5 h-3.5" /> {new Date(post.publishedAt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold font-poppins mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3 text-sm flex-1">{post.excerpt}</p>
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
      )}

      {/* CTA Section */}
      <section className="py-20 bg-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">Ready to bring your vision to life?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Let's discuss your upcoming project. Our team is ready to provide you with a custom quote and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8 rounded-full text-base font-medium shadow-lg shadow-secondary/25">
                Request a Quote
              </Button>
            </Link>
            <Link href="/corporate-gifts">
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-base font-medium border-white/20 text-white hover:bg-white/10">
                Browse Corporate Gifts
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}