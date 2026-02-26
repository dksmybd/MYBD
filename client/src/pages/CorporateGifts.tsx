import { Button } from "@/components/ui/button";
import { ArrowRight, PenTool, Coffee, Smartphone, BookOpen } from "lucide-react";
import pensImg from "@/assets/images/pens.png";
import mugsImg from "@/assets/images/mugs.png";
import techImg from "@/assets/images/tech-gadgets.png";
import notebooksImg from "@/assets/images/notebooks.png";

const gifts = [
  {
    title: "Premium Drinkware",
    description: "Ceramic mugs, insulated tumblers, and elegant water bottles with precise logo engraving or printing. Perfect for daily brand exposure.",
    icon: <Coffee className="w-6 h-6" />,
    image: mugsImg,
  },
  {
    title: "Luxury Executive Pens",
    description: "High-end rollerball, fountain, and ballpoint pens. Presented in custom gift boxes, these make excellent executive and milestone gifts.",
    icon: <PenTool className="w-6 h-6" />,
    image: pensImg,
  },
  {
    title: "Tech & Accessories",
    description: "Modern, useful gadgets including wireless chargers, bluetooth speakers, and premium power banks—all customized with your branding.",
    icon: <Smartphone className="w-6 h-6" />,
    image: techImg,
  },
  {
    title: "Leather Bound Notebooks",
    description: "Elegant embossed or foil-stamped notebooks and journals. The perfect companion for meetings, onboarding kits, and executive retreats.",
    icon: <BookOpen className="w-6 h-6" />,
    image: notebooksImg,
  }
];

export default function CorporateGifts() {
  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      {/* Page Header */}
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

      {/* Gifts Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {gifts.map((gift, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
                <div className="aspect-square sm:aspect-[4/3] overflow-hidden relative">
                  <img src={gift.image} alt={gift.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-md text-secondary rounded-full flex items-center justify-center shadow-lg">
                    {gift.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold font-poppins mb-3 group-hover:text-secondary transition-colors">{gift.title}</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {gift.description}
                  </p>
                  <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full">
                    View Catalog <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Kits Banner */}
      <section className="py-24 bg-[#1f1e1c] relative overflow-hidden">
        {/* Accent decorations */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-6">Build the perfect welcome kit</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Looking for employee onboarding kits or executive gift boxes? We handle the sourcing, custom branding, and assembly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#1f1e1c] hover:bg-gray-100 rounded-full font-medium h-14 px-8">
              Discuss Custom Kits
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}