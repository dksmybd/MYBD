import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Package, Layout, Frame } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SeoHead } from "@/components/SeoHead";

const iconMap: Record<string, any> = { Layout, FileText, Package, Frame };

export default function Products() {
  const { data: products = [] } = useQuery({ queryKey: ["/api/products"], queryFn: () => fetch("/api/products").then(r => r.json()) });

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      <SeoHead page="products" />
      <section className="bg-[#1f1e1c] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6">Our Printing Products</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From essential business stationary to large-scale promotional displays, we offer a comprehensive range of premium print solutions.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {products.map((product: any) => {
              const Icon = iconMap[product.icon || ""] || Package;
              return (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                  {product.imageUrl && (
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                  )}
                  <div className="p-8">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold font-poppins mb-3">{product.title}</h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>
                    <Link href="/contact">
                      <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full">
                        Request Quote <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-poppins mb-4">Need something custom?</h2>
          <p className="text-gray-600 mb-8">
            Don't see what you're looking for? We handle completely bespoke printing projects of all sizes. Let us know your requirements.
          </p>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-primary/5">
              Contact Sales Team
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}