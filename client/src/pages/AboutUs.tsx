import { Target, Users, ShieldCheck, Zap } from "lucide-react";
import aboutHeroImg from "@/assets/images/about-hero.png";
import teamImg from "@/assets/images/team-collaboration.png";

export default function AboutUs() {
  return (
    <div className="font-sans text-foreground">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary font-medium text-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-secondary"></span>
                Our Story
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-poppins leading-tight mb-6">
                More than just a printing company.
              </h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Print & Gift Co. was founded with a simple mission: to help businesses communicate their brand identity flawlessly through exceptional physical materials.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Over the years, we've evolved from a local print shop into a comprehensive corporate solutions provider, offering premium printing, bespoke graphic design, and high-end corporate gifting.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src={aboutHeroImg} alt="Modern Print Shop" className="w-full h-[400px] object-cover" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg">The principles that guide our work and our relationships with clients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-poppins mb-3">Uncompromising Quality</h3>
              <p className="text-gray-600 leading-relaxed">We utilize state-of-the-art technology and premium materials to ensure every project meets our rigorous standards.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-poppins mb-3">Speed & Efficiency</h3>
              <p className="text-gray-600 leading-relaxed">We understand business moves fast. Our optimized workflows allow us to meet tight deadlines without sacrificing quality.</p>
            </div>

            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-poppins mb-3">Precision</h3>
              <p className="text-gray-600 leading-relaxed">From color matching to die-cutting, we obsess over the details so your brand is represented exactly as intended.</p>
            </div>

            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-poppins mb-3">Client Partnership</h3>
              <p className="text-gray-600 leading-relaxed">We view our clients as long-term partners, providing dedicated support and expert advice at every step.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-[#1f1e1c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative rounded-3xl overflow-hidden shadow-2xl">
              <img src={teamImg} alt="Team Collaboration" className="w-full h-[500px] object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-6">Meet the Experts</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Behind every great print job and corporate gift box is a team of dedicated professionals. Our designers, print specialists, and account managers work in tandem to ensure your success.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-primary font-bold shrink-0">
                    10+
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-poppins mb-1">Years of Experience</h4>
                    <p className="text-gray-400">Industry veterans leading our production floor.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-secondary font-bold shrink-0">
                    24/7
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-poppins mb-1">Dedicated Support</h4>
                    <p className="text-gray-400">Account managers ready to assist with your campaigns.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}