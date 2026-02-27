import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";
import { Button } from "@/components/ui/button";
import { Save, Search } from "lucide-react";

const PAGE_OPTIONS = [
  { value: "home", label: "Home" },
  { value: "about", label: "About Us" },
  { value: "products", label: "Products" },
  { value: "corporate-gifts", label: "Corporate Gifts" },
  { value: "faqs", label: "FAQs" },
  { value: "blog", label: "Blog" },
  { value: "contact", label: "Contact Us" },
];

export default function AdminSeoPage() {
  const [seoData, setSeoData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAll("page-seo");
      setSeoData(Array.isArray(data) ? data : []);
    } catch { setSeoData([]); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const getPageSeo = (page: string) => {
    return seoData.find(s => s.page === page) || {
      page,
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
      canonicalUrl: "",
    };
  };

  const handleChange = (page: string, field: string, value: string) => {
    setSeoData(prev => {
      const existing = prev.find(s => s.page === page);
      if (existing) {
        return prev.map(s => s.page === page ? { ...s, [field]: value } : s);
      }
      return [...prev, { page, [field]: value }];
    });
  };

  const handleSave = async (page: string) => {
    setSaving(page);
    setSuccessMsg("");
    try {
      const data = getPageSeo(page);
      const token = localStorage.getItem("admin_token") || "";
      await fetch("/api/admin/page-seo", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      setSuccessMsg(`SEO for "${PAGE_OPTIONS.find(p => p.value === page)?.label}" saved successfully!`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
    }
    setSaving(null);
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-poppins">SEO Settings</h1>
          <p className="text-gray-500 text-sm mt-1">Manage meta tags, Open Graph data, and keywords for each page</p>
        </div>
        <div className="flex items-center gap-2 text-primary">
          <Search className="w-5 h-5" />
          <span className="text-sm font-medium">Per-page SEO</span>
        </div>
      </div>

      {successMsg && (
        <div className="bg-green-50 text-green-700 p-3 rounded-xl text-sm border border-green-100 font-medium">
          {successMsg}
        </div>
      )}

      {PAGE_OPTIONS.map(({ value: page, label }) => {
        const seo = getPageSeo(page);
        return (
          <div key={page} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold font-poppins">{label}</h3>
              <Button
                size="sm"
                onClick={() => handleSave(page)}
                disabled={saving === page}
                className="bg-primary hover:bg-primary/90 text-white"
              >
                <Save className="w-4 h-4 mr-1" />
                {saving === page ? "Saving..." : "Save"}
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Meta Title</label>
                <input
                  type="text"
                  value={seo.metaTitle || ""}
                  onChange={(e) => handleChange(page, "metaTitle", e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="Page title for search engines"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Meta Keywords</label>
                <input
                  type="text"
                  value={seo.metaKeywords || ""}
                  onChange={(e) => handleChange(page, "metaKeywords", e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="keyword1, keyword2, keyword3"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1">Meta Description</label>
                <textarea
                  rows={2}
                  value={seo.metaDescription || ""}
                  onChange={(e) => handleChange(page, "metaDescription", e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="Brief description for search engine results (150-160 chars)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">OG Title</label>
                <input
                  type="text"
                  value={seo.ogTitle || ""}
                  onChange={(e) => handleChange(page, "ogTitle", e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="Title shown when shared on social media"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">OG Image URL</label>
                <input
                  type="text"
                  value={seo.ogImage || ""}
                  onChange={(e) => handleChange(page, "ogImage", e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1">OG Description</label>
                <textarea
                  rows={2}
                  value={seo.ogDescription || ""}
                  onChange={(e) => handleChange(page, "ogDescription", e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="Description shown when shared on social media"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Canonical URL</label>
                <input
                  type="text"
                  value={seo.canonicalUrl || ""}
                  onChange={(e) => handleChange(page, "canonicalUrl", e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                  placeholder="https://www.mybd.in/page"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}