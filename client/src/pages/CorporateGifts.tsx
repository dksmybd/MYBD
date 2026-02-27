import { Button } from "@/components/ui/button";
import { ArrowRight, PenTool, Coffee, Smartphone, BookOpen, Gift } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SeoHead } from "@/components/SeoHead";

const iconMap: Record<string, any> = { Coffee, PenTool, Smartphone, BookOpen, Gift };

export default function CorporateGifts() {
  const { data: gifts = [] } = useQuery({ queryKey: ["/api/corporate-gifts"], queryFn: () => fetch("/api/corporate-gifts").then(r => r.json()) });

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      <SeoHead page="corporate-gifts" />
      <section className="bg-secondary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary font-semibold text-sm mb-6">
            Meaningful Connections
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-[#1f1e1c]">Corporate Gifting Collection</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Show appreciation and strengthen relationships with our curated selection of premium, brandable merchandise.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {gifts.map((gift: any) => {
              const Icon = iconMap[gift.icon || ""] || Gift;
              return (
                <div key={gift.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
                  {gift.imageUrl ? (
                    <div className="aspect-square sm:aspect-[4/3] overflow-hidden relative">
                      <img src={gift.imageUrl} alt={gift.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-md text-secondary rounded-full flex items-center justify-center shadow-lg">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-secondary/5 flex items-center justify-center">
                      <Icon className="w-16 h-16 text-secondary/30" />
                    </div>
                  )}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold font-poppins mb-3 group-hover:text-secondary transition-colors">{gift.title}</h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">{gift.description}</p>
                    <Link href="/contact">
                      <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full">
                        View Catalog <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#1f1e1c] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-6">Build the perfect welcome kit</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Looking for employee onboarding kits or executive gift boxes? We handle the sourcing, custom branding, and assembly.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-[#1f1e1c] hover:bg-gray-100 rounded-full font-medium h-14 px-8">
              Discuss Custom Kits
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}