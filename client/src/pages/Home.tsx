import { Link } from "wouter";
import { ArrowRight, ChevronRight, Menu, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/">
              <span className="text-xl font-bold tracking-tight cursor-pointer">
                Kite
              </span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Enterprise</a>
              <a href="#" className="hover:text-foreground transition-colors">Product</a>
              <a href="#" className="hover:text-foreground transition-colors">Features</a>
              <a href="#" className="hover:text-foreground transition-colors">Resources</a>
              <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="text-sm font-medium hover:text-foreground transition-colors text-muted-foreground">
              Log In
            </a>
            <Button className="rounded-full bg-white text-black hover:bg-gray-200">
              Get started
            </Button>
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex flex-col items-center justify-center min-h-[90vh]">
        <div className="hero-glow" />
        <div className="hero-gradient absolute inset-0 pointer-events-none" />
        
        {/* Floating Background UI Elements */}
        <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none">
          {/* Left Floating Card - File Tree */}
          <motion.div 
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute left-4 top-1/4 hidden lg:block w-64 bg-card/40 backdrop-blur-xl border border-border/50 rounded-xl p-4 shadow-2xl"
          >
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border/50">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ChevronRight className="w-4 h-4" />
                <span>Frontend</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground ml-2">
                <ChevronRight className="w-4 h-4" />
                <span>Components</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground ml-6 bg-white/5 py-1 px-2 rounded-md">
                <span className="text-blue-400">#</span>
                <span>Hero.tsx</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground ml-6 py-1 px-2">
                <span className="text-blue-400">#</span>
                <span>Button.tsx</span>
              </div>
            </div>
          </motion.div>

          {/* Right Floating Card - Editor/Checklist */}
          <motion.div 
            initial={{ opacity: 0, y: 30, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute right-4 top-1/3 hidden lg:block w-72 bg-card/40 backdrop-blur-xl border border-border/50 rounded-xl p-5 shadow-2xl"
          >
            <div className="text-sm font-medium mb-4 text-foreground/80">Launch Checklist</div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-medium line-through text-muted-foreground">Finalize copy</div>
                  <div className="text-xs text-muted-foreground/70">Completed by Sarah</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-foreground">Review responsive design</div>
                  <div className="text-xs text-muted-foreground/70">Assigned to Mike</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-foreground">Update OG images</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <a 
              href="#" 
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium"
            >
              <span className="text-muted-foreground">Kite is now available on mobile!</span>
              <span className="text-foreground inline-flex items-center">
                Learn more <ArrowRight className="w-3 h-3 ml-1" />
              </span>
            </a>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight"
          >
            Create and collaborate on documentation, <span className="text-muted-foreground">faster.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Kite brings your team together in one workspace. Write, plan, and get organized—all in one place.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button size="lg" className="w-full sm:w-auto rounded-full bg-white text-black hover:bg-gray-200 h-12 px-8 text-base">
              Get started for free
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-12 px-8 text-base bg-transparent border-border/50 hover:bg-white/5">
              Book a demo
            </Button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}