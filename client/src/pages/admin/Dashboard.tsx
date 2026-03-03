import { useEffect, useState } from "react";
import { useLocation, Link, Switch, Route } from "wouter";
import { LayoutDashboard, FileText, Settings, Image as ImageIcon, MessageSquare, LogOut, Package, Users, Star, HelpCircle, Layers, PenTool, Gift, Search, Share2, BarChart3 } from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import AdminCrudPage from "@/pages/admin/CrudPage";
import AdminContactPage from "@/pages/admin/ContactPage";
import AdminSeoPage from "@/pages/admin/SeoPage";
import AdminAnalyticsPage from "@/pages/admin/AnalyticsPage";

function DashboardHome() {
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    Promise.all([
      adminApi.getAll("products").then(d => d.length),
      adminApi.getAll("blog-posts").then(d => d.length),
      adminApi.getAll("testimonials").then(d => d.length),
      adminApi.getAll("corporate-gifts").then(d => d.length),
      adminApi.getAll("gallery").then(d => d.length),
      adminApi.getAll("contact-submissions").then(d => d.length),
      adminApi.getAll("faqs").then(d => d.length),
      adminApi.getAll("core-values").then(d => d.length),
    ]).then(([prods, blogs, testimonials, gifts, gallery, contacts, faqs, values]) => {
      setStats({ prods, blogs, testimonials, gifts, gallery, contacts, faqs, values });
    });
  }, []);

  const cards = [
    { label: "Products", count: stats.prods ?? "—", color: "bg-blue-500" },
    { label: "Blog Posts", count: stats.blogs ?? "—", color: "bg-green-500" },
    { label: "Testimonials", count: stats.testimonials ?? "—", color: "bg-yellow-500" },
    { label: "Corporate Gifts", count: stats.gifts ?? "—", color: "bg-purple-500" },
    { label: "Gallery Images", count: stats.gallery ?? "—", color: "bg-pink-500" },
    { label: "Contact Inquiries", count: stats.contacts ?? "—", color: "bg-red-500" },
    { label: "FAQs", count: stats.faqs ?? "—", color: "bg-teal-500" },
    { label: "Core Values", count: stats.values ?? "—", color: "bg-orange-500" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-poppins">Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-500 font-medium text-sm">{card.label}</h3>
              <div className={`w-3 h-3 rounded-full ${card.color}`} />
            </div>
            <p className="text-4xl font-bold">{card.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) setLocation("/admin/login");
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setLocation("/admin/login");
  };

  const navItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", path: "/admin/dashboard" },
    { icon: <FileText className="w-5 h-5" />, label: "Page Content", path: "/admin/page-content" },
    { icon: <Layers className="w-5 h-5" />, label: "Sliders", path: "/admin/sliders" },
    { icon: <PenTool className="w-5 h-5" />, label: "Services", path: "/admin/services" },
    { icon: <Package className="w-5 h-5" />, label: "Products", path: "/admin/products" },
    { icon: <Gift className="w-5 h-5" />, label: "Corporate Gifts", path: "/admin/corporate-gifts" },
    { icon: <Star className="w-5 h-5" />, label: "Testimonials", path: "/admin/testimonials" },
    { icon: <Users className="w-5 h-5" />, label: "Core Values", path: "/admin/core-values" },
    { icon: <MessageSquare className="w-5 h-5" />, label: "Blog Posts", path: "/admin/blog-posts" },
    { icon: <HelpCircle className="w-5 h-5" />, label: "FAQs", path: "/admin/faqs" },
    { icon: <ImageIcon className="w-5 h-5" />, label: "Gallery", path: "/admin/gallery" },
    { icon: <MessageSquare className="w-5 h-5" />, label: "Contact Inquiries", path: "/admin/contacts" },
    { icon: <Search className="w-5 h-5" />, label: "SEO Settings", path: "/admin/seo" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Google Analytics", path: "/admin/analytics" },
    { icon: <Settings className="w-5 h-5" />, label: "Site Settings", path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1f1e1c] text-gray-300 flex-shrink-0 flex flex-col fixed h-full z-10 overflow-y-auto">
        <div className="h-20 flex items-center px-6 border-b border-white/10 shrink-0">
          <span className="text-xl font-bold font-poppins text-white flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-secondary rounded-[2px] rotate-45 transform" />
            </div>
            MYBD Admin
          </span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-0.5">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <span className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors text-sm ${
                location === item.path
                  ? "bg-primary text-white font-medium" 
                  : "hover:bg-white/10 hover:text-white"
              }`}>
                {item.icon}
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 shrink-0">
          <Link href="/">
            <span className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors text-sm hover:bg-white/10 hover:text-white mb-1">
              <LayoutDashboard className="w-5 h-5" />
              View Website
            </span>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors hover:bg-red-500/20 text-red-400 hover:text-red-300 w-full text-sm"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <h2 className="text-lg font-medium text-gray-800">
            {navItems.find(i => location.startsWith(i.path))?.label || "Dashboard"}
          </h2>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">A</div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-y-auto">
          <Switch>
            <Route path="/admin/dashboard" component={DashboardHome} />
            <Route path="/admin/page-content">
              <AdminCrudPage
                resource="page-content"
                title="Page Content"
                fields={[
                  { key: "page", label: "Page", type: "select", options: ["home","about","products","corporate-gifts","faqs","blog","contact"] },
                  { key: "section", label: "Section Name" },
                  { key: "heading", label: "Heading" },
                  { key: "subheading", label: "Subheading" },
                  { key: "body", label: "Body Text", type: "textarea" },
                  { key: "buttonText", label: "Button Text" },
                  { key: "buttonLink", label: "Button Link" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isVisible", label: "Visible", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/sliders">
              <AdminCrudPage
                resource="sliders"
                title="Sliders / Banners"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "subtitle", label: "Subtitle" },
                  { key: "buttonText", label: "Button Text" },
                  { key: "buttonLink", label: "Button Link" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/services">
              <AdminCrudPage
                resource="services"
                title="Services"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "description", label: "Description", type: "textarea" },
                  { key: "icon", label: "Icon Name (Lucide)" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "link", label: "Link" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/products">
              <AdminCrudPage
                resource="products"
                title="Products"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "description", label: "Description", type: "textarea" },
                  { key: "icon", label: "Icon Name" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "category", label: "Category" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/corporate-gifts">
              <AdminCrudPage
                resource="corporate-gifts"
                title="Corporate Gifts"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "description", label: "Description", type: "textarea" },
                  { key: "icon", label: "Icon Name" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "category", label: "Category" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/testimonials">
              <AdminCrudPage
                resource="testimonials"
                title="Testimonials"
                fields={[
                  { key: "name", label: "Client Name" },
                  { key: "role", label: "Role/Title" },
                  { key: "company", label: "Company" },
                  { key: "content", label: "Testimonial Text", type: "textarea" },
                  { key: "rating", label: "Rating (1-5)", type: "number" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/core-values">
              <AdminCrudPage
                resource="core-values"
                title="Core Values"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "description", label: "Description", type: "textarea" },
                  { key: "icon", label: "Icon Name (Lucide)" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/blog-posts">
              <AdminCrudPage
                resource="blog-posts"
                title="Blog Posts"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "excerpt", label: "Excerpt", type: "textarea" },
                  { key: "content", label: "Full Content", type: "textarea" },
                  { key: "category", label: "Category" },
                  { key: "author", label: "Author" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "isPublished", label: "Published", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/faqs">
              <AdminCrudPage
                resource="faqs"
                title="FAQs"
                fields={[
                  { key: "question", label: "Question" },
                  { key: "answer", label: "Answer", type: "textarea" },
                  { key: "category", label: "Category" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/gallery">
              <AdminCrudPage
                resource="gallery"
                title="Gallery Images"
                fields={[
                  { key: "title", label: "Title" },
                  { key: "imageUrl", label: "Image URL" },
                  { key: "category", label: "Category" },
                  { key: "sortOrder", label: "Sort Order", type: "number" },
                  { key: "isActive", label: "Active", type: "checkbox" },
                ]}
              />
            </Route>
            <Route path="/admin/contacts" component={AdminContactPage} />
            <Route path="/admin/seo" component={AdminSeoPage} />
            <Route path="/admin/analytics" component={AdminAnalyticsPage} />
            <Route path="/admin/settings">
              <AdminCrudPage
                resource="settings"
                title="Site Settings"
                isSettings
                fields={[]}
              />
            </Route>
            <Route component={DashboardHome} />
          </Switch>
        </div>
      </main>
    </div>
  );
}