import { useEffect } from "react";
import { useLocation, Link, Switch, Route } from "wouter";
import { LayoutDashboard, FileText, Settings, Image as ImageIcon, MessageSquare, Menu, LogOut, Package, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mockup Admin Pages
const DashboardHome = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold font-poppins">Dashboard Overview</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-gray-500 font-medium mb-2">Total Products</h3>
        <p className="text-4xl font-bold">24</p>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-gray-500 font-medium mb-2">Gallery Images</h3>
        <p className="text-4xl font-bold">156</p>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-gray-500 font-medium mb-2">Blog Posts</h3>
        <p className="text-4xl font-bold">12</p>
      </div>
    </div>
  </div>
);

const ContentEditor = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold font-poppins">Page Content</h1>
      <Button className="bg-primary hover:bg-primary/90 text-white">Save Changes</Button>
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Select Page to Edit</label>
        <select className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
          <option>Home Page</option>
          <option>About Us</option>
          <option>Products</option>
          <option>Corporate Gifts</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Hero Heading</label>
        <input type="text" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" defaultValue="Elevate your brand with expert printing & gifting." />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Hero Description</label>
        <textarea rows={4} className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" defaultValue="We provide end-to-end solutions for all your corporate needs—from high-quality commercial printing to bespoke graphic design and premium corporate gifts." />
      </div>
    </div>
  </div>
);

const GalleryManager = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold font-poppins">Gallery Management</h1>
      <Button className="bg-primary hover:bg-primary/90 text-white">Upload Image (Max 2MB)</Button>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[1,2,3,4,5,6,7,8].map((i) => (
        <div key={i} className="relative aspect-square rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden group cursor-pointer">
          <ImageIcon className="w-8 h-8 text-gray-400" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button size="sm" variant="destructive">Delete</Button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function AdminDashboard() {
  const [location, setLocation] = useLocation();

  useEffect(() => {
    // Simple mockup auth check
    const token = localStorage.getItem("admin_token");
    if (!token) {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setLocation("/admin/login");
  };

  const navItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", path: "/admin/dashboard" },
    { icon: <FileText className="w-5 h-5" />, label: "Page Content", path: "/admin/content" },
    { icon: <Package className="w-5 h-5" />, label: "Products/Services", path: "/admin/products" },
    { icon: <ImageIcon className="w-5 h-5" />, label: "Gallery", path: "/admin/gallery" },
    { icon: <MessageSquare className="w-5 h-5" />, label: "Blog Posts", path: "/admin/blog" },
    { icon: <Users className="w-5 h-5" />, label: "Testimonials", path: "/admin/testimonials" },
    { icon: <Settings className="w-5 h-5" />, label: "Settings & SEO", path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1f1e1c] text-gray-300 flex-shrink-0 flex flex-col fixed h-full z-10">
        <div className="h-20 flex items-center px-6 border-b border-white/10">
          <span className="text-xl font-bold font-poppins text-white flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-secondary rounded-[2px] rotate-45 transform" />
            </div>
            Admin Panel
          </span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <span className={`flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-colors ${
                location === item.path || (item.path === '/admin/dashboard' && location === '/admin')
                  ? "bg-primary text-white font-medium" 
                  : "hover:bg-white/10 hover:text-white"
              }`}>
                {item.icon}
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-colors hover:bg-red-500/20 text-red-400 hover:text-red-300 w-full"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-medium text-gray-800">
              {navItems.find(i => i.path === location)?.label || "Dashboard"}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                A
              </div>
              <span className="text-sm font-medium text-gray-700">Admin User</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8 overflow-y-auto max-w-6xl w-full mx-auto">
          <Switch>
            <Route path="/admin/content" component={ContentEditor} />
            <Route path="/admin/gallery" component={GalleryManager} />
            {/* Fallback to dashboard home for unmapped mockup routes */}
            <Route component={DashboardHome} />
          </Switch>
        </div>
      </main>
    </div>
  );
}