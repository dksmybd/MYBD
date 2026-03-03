import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";
import { Button } from "@/components/ui/button";
import { Save, BarChart3, Code, CheckCircle2 } from "lucide-react";

export default function AdminAnalyticsPage() {
  const [gaId, setGaId] = useState("");
  const [gtmId, setGtmId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const settings = await adminApi.getAll("settings");
        if (Array.isArray(settings)) {
          const ga = settings.find((s: any) => s.key === "google_analytics_id");
          const gtm = settings.find((s: any) => s.key === "google_tag_manager_id");
          if (ga) setGaId(ga.value);
          if (gtm) setGtmId(gtm.value);
        }
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSuccessMsg("");
    const token = localStorage.getItem("admin_token") || "";
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

    await fetch("/api/admin/settings", {
      method: "PUT",
      headers,
      body: JSON.stringify({ key: "google_analytics_id", value: gaId, label: "Google Analytics Measurement ID (e.g. G-XXXXXXXXXX)", group: "analytics" }),
    });
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers,
      body: JSON.stringify({ key: "google_tag_manager_id", value: gtmId, label: "Google Tag Manager ID (e.g. GTM-XXXXXXX)", group: "analytics" }),
    });

    setSaving(false);
    setSuccessMsg("Analytics settings saved successfully!");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold font-poppins flex items-center gap-3">
          <BarChart3 className="w-7 h-7 text-primary" />
          Google Analytics
        </h1>
        <p className="text-gray-500 text-sm mt-1">Connect your Google Analytics and Tag Manager to track website visitors and conversions.</p>
      </div>

      {successMsg && (
        <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm border border-green-100 font-medium flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {successMsg}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Code className="w-4 h-4 text-primary" />
            <label className="text-sm font-semibold text-gray-700">Google Analytics Measurement ID</label>
          </div>
          <input
            type="text"
            value={gaId}
            onChange={(e) => setGaId(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-mono"
            placeholder="G-XXXXXXXXXX"
          />
          <p className="text-xs text-gray-400 mt-1">
            Find this in your Google Analytics account under Admin &rarr; Data Streams &rarr; Measurement ID. It starts with "G-".
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Code className="w-4 h-4 text-primary" />
            <label className="text-sm font-semibold text-gray-700">Google Tag Manager ID</label>
          </div>
          <input
            type="text"
            value={gtmId}
            onChange={(e) => setGtmId(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-mono"
            placeholder="GTM-XXXXXXX"
          />
          <p className="text-xs text-gray-400 mt-1">
            Optional. Find this in your Google Tag Manager account. It starts with "GTM-".
          </p>
        </div>

        <div className="pt-2">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-xl font-medium"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? "Saving..." : "Save Analytics Settings"}
          </Button>
        </div>
      </div>

      <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6">
        <h3 className="font-semibold text-blue-800 mb-2">How it works</h3>
        <ul className="text-sm text-blue-700 space-y-1.5">
          <li>1. Enter your Google Analytics Measurement ID above and click Save.</li>
          <li>2. The tracking code is automatically injected into every page of your website.</li>
          <li>3. Visitor data will start appearing in your Google Analytics dashboard within 24-48 hours.</li>
          <li>4. To stop tracking, simply clear the ID field and save.</li>
        </ul>
      </div>
    </div>
  );
}