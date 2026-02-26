import { Link } from "wouter";
import { ArrowRight, Menu, Star, Search, FileText, Settings, LayoutDashboard, Command, Check, Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed] overflow-hidden font-sans selection:bg-white/20">
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCAwaDQwdjQwSDBWMHptMjAgMjBoMjB2MjBIMjBWMjB6TTAgMjBoMjB2MjBIMFYyMHoiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-30 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/">
              <span className="text-xl font-bold tracking-tight cursor-pointer flex items-center gap-2 text-white">
                <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
                  <div className="w-3 h-3 bg-black rounded-sm transform rotate-45" />
                </div>
                Kite
              </span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#a1a1aa]">
              <a href="#" className="hover:text-white transition-colors">Product</a>
              <a href="#" className="hover:text-white transition-colors">Features</a>
              <a href="#" className="hover:text-white transition-colors">Resources</a>
              <a href="#" className="hover:text-white transition-colors">Pricing</a>
              <a href="#" className="hover:text-white transition-colors">Enterprise</a>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-white transition-colors text-[#a1a1aa]">
              Log In
            </a>
            <Button className="rounded-full bg-white text-black hover:bg-gray-200 h-9 px-4 font-medium transition-colors">
              Get started
            </Button>
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden text-white">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-center justify-center z-10">
        
        {/* Background glow effects */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <a 
              href="#" 
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium"
            >
              <span className="text-[#a1a1aa]">Kite 2.0 is now available!</span>
              <span className="text-white inline-flex items-center">
                Learn more <ArrowRight className="w-3 h-3 ml-1" />
              </span>
            </a>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-tight text-balance leading-[1.1] text-white"
          >
            Create and collaborate on<br/>documentation, <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">faster.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-[#a1a1aa] max-w-2xl mx-auto leading-relaxed"
          >
            Kite brings your team together in one workspace. Write, plan, and get organized—all in one place.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Button size="lg" className="w-full sm:w-auto rounded-full bg-white text-black hover:bg-gray-200 h-12 px-8 text-base font-medium transition-colors">
              Get started for free
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-12 px-8 text-base font-medium bg-[#050505] border-white/20 text-white hover:bg-white/10 transition-colors">
              Book a demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="pt-8 flex flex-col items-center justify-center gap-3"
          >
            <div className="flex -space-x-3">
              {[1,2,3,4,5].map((i) => (
                <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#050505] bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center overflow-hidden z-[${10-i}]`}>
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt={`User ${i}`} className="w-full h-full object-cover opacity-90" />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-sm text-[#a1a1aa] font-medium">Over 1,000,000 teams use Kite</span>
            </div>
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full max-w-6xl mx-auto mt-24 px-6 relative z-20"
        >
          {/* Mockup Container */}
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-2xl overflow-hidden flex flex-col h-[700px] relative ring-1 ring-white/5">
            {/* Top Bar */}
            <div className="h-12 border-b border-white/5 bg-[#0f0f0f] flex items-center px-4 gap-4 shrink-0">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="w-96 h-7 rounded-md bg-white/5 border border-white/5 flex items-center px-3 gap-2 text-[#a1a1aa] text-xs">
                  <Search className="w-3.5 h-3.5" />
                  <span>Search documentation...</span>
                  <div className="ml-auto flex items-center gap-1">
                    <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[10px]">⌘</kbd>
                    <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[10px]">K</kbd>
                  </div>
                </div>
              </div>
            </div>

            {/* App Body */}
            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              <div className="w-64 border-r border-white/5 bg-[#0a0a0a] p-4 flex flex-col gap-6 shrink-0 overflow-y-auto">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#a1a1aa] mb-3 px-2 uppercase tracking-wider">Favorites</div>
                  <div className="flex items-center gap-2 px-2 py-1.5 bg-white/10 text-white rounded-md text-sm cursor-pointer shadow-sm">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span>Writing better docs</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 text-[#a1a1aa] hover:bg-white/5 hover:text-white rounded-md text-sm cursor-pointer transition-colors">
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Q3 Roadmap</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 text-[#a1a1aa] hover:bg-white/5 hover:text-white rounded-md text-sm cursor-pointer transition-colors">
                    <FileText className="w-4 h-4 text-purple-400" />
                    <span>Engineering specs</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#a1a1aa] mb-3 px-2 uppercase tracking-wider">Team Spaces</div>
                  <div className="flex items-center gap-2 px-2 py-1.5 text-[#a1a1aa] hover:bg-white/5 hover:text-white rounded-md text-sm cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded text-[10px] flex items-center justify-center bg-blue-500/20 text-blue-400">E</div>
                    <span>Engineering</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 text-[#a1a1aa] hover:bg-white/5 hover:text-white rounded-md text-sm cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded text-[10px] flex items-center justify-center bg-orange-500/20 text-orange-400">P</div>
                    <span>Product</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 text-[#a1a1aa] hover:bg-white/5 hover:text-white rounded-md text-sm cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded text-[10px] flex items-center justify-center bg-pink-500/20 text-pink-400">D</div>
                    <span>Design</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-[#a1a1aa] hover:bg-white/5 hover:text-white rounded-md text-sm cursor-pointer transition-colors">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </div>
                </div>
              </div>

              {/* Main Editor Content */}
              <div className="flex-1 bg-[#050505] p-10 overflow-y-auto relative">
                <div className="max-w-3xl mx-auto space-y-6 pb-20">
                  <div className="flex items-center gap-2 text-sm text-[#a1a1aa] mb-8">
                    <span className="hover:text-white cursor-pointer transition-colors">Engineering</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="hover:text-white cursor-pointer transition-colors">Guides</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-white">Writing better docs</span>
                  </div>

                  <h1 className="text-4xl font-bold text-white tracking-tight">Writing better documentation</h1>
                  
                  <div className="flex items-center gap-3 pb-6 border-b border-white/10">
                    <img src="https://i.pravatar.cc/100?img=33" className="w-7 h-7 rounded-full border border-white/10" alt="Author" />
                    <span className="text-sm font-medium text-white">Alex Chen</span>
                    <span className="text-sm text-[#a1a1aa]">updated 3 mins ago</span>
                  </div>

                  <div className="space-y-6 pt-4">
                    <p className="text-lg text-[#a1a1aa] leading-relaxed">
                      Good documentation is critical to our engineering culture. It helps us onboard new team members faster and ensures we don't repeat the same mistakes twice. This guide covers our best practices.
                    </p>
                    
                    <h3 className="text-2xl font-semibold text-white mt-10 mb-4 tracking-tight">Core Principles</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-xl bg-white/5 border border-white/5 text-[#d4d4d8] leading-relaxed text-sm hover:bg-white/10 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 bg-green-500/20 p-1 rounded"><Check className="w-4 h-4 text-green-400" /></div>
                          <div>
                            <strong className="text-white block mb-1 text-base">Be concise</strong>
                            Keep your sentences short and to the point. Remove unnecessary adjectives and fluff.
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-5 rounded-xl bg-white/5 border border-white/5 text-[#d4d4d8] leading-relaxed text-sm hover:bg-white/10 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 bg-blue-500/20 p-1 rounded"><Check className="w-4 h-4 text-blue-400" /></div>
                          <div>
                            <strong className="text-white block mb-1 text-base">Use code examples</strong>
                            Always include working examples for APIs or complex functions.
                          </div>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-semibold text-white mt-10 mb-4 tracking-tight">Code Standards</h3>
                    <p className="text-base text-[#a1a1aa] leading-relaxed">
                      When writing code blocks, ensure you're using our standard formatting and imports. Here is an example of setting up a new Kite core server instance:
                    </p>

                    <div className="w-full rounded-xl bg-[#0a0a0a] border border-white/10 mt-6 relative overflow-hidden flex flex-col shadow-xl">
                      <div className="h-10 border-b border-white/10 bg-white/[0.02] flex items-center px-4 justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#a1a1aa]" />
                          <span className="text-[12px] text-[#a1a1aa] font-mono">server.ts</span>
                        </div>
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-white/20" />
                          <div className="w-2 h-2 rounded-full bg-white/20" />
                        </div>
                      </div>
                      <div className="p-6 text-[14px] font-mono text-[#a1a1aa] leading-loose overflow-x-auto">
                        <div className="flex">
                          <div className="text-white/20 select-none pr-4 text-right border-r border-white/10 mr-4 shrink-0 space-y-1">
                            <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
                          </div>
                          <div className="space-y-1">
                            <div><span className="text-purple-400">import</span> {"{ "} <span className="text-blue-400">createServer</span> {" }"} <span className="text-purple-400">from</span> <span className="text-green-400">'@kite/core'</span>;</div>
                            <div><span className="text-purple-400">import</span> {"{ "} <span className="text-blue-400">authMiddleware</span> {" }"} <span className="text-purple-400">from</span> <span className="text-green-400">'@kite/auth'</span>;</div>
                            <div><br/></div>
                            <div><span className="text-purple-400">const</span> server = <span className="text-blue-400">createServer</span>();</div>
                            <div>server.<span className="text-blue-400">use</span>(authMiddleware());</div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
                
                {/* Floating Action Button */}
                <div className="absolute bottom-8 right-8 w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-xl cursor-pointer hover:scale-105 transition-transform">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Mockup shadow/glow beneath */}
          <div className="absolute -inset-10 bg-gradient-to-b from-blue-500/10 to-purple-500/10 blur-3xl opacity-30 -z-10 rounded-[3rem]" />
        </motion.div>
      </main>
      
      {/* Footer minimal */}
      <footer className="border-t border-white/10 bg-[#050505] py-12 mt-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-black rounded-[2px] transform rotate-45" />
            </div>
            Kite
          </div>
          <p className="text-sm text-[#a1a1aa]">© 2024 Kite Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}