import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";
import { Button } from "@/components/ui/button";
import { Trash2, Eye, Mail, Clock } from "lucide-react";

export default function AdminContactPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAll("contact-submissions");
      setSubmissions(data);
    } catch { setSubmissions([]); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleMarkRead = async (id: number) => {
    await adminApi.markRead(id);
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this inquiry?")) return;
    await adminApi.delete("contact-submissions", id);
    setSelected(null);
    load();
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-poppins">Contact Inquiries</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-1 space-y-2 max-h-[600px] overflow-y-auto">
          {submissions.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-white rounded-2xl border border-gray-100">No inquiries yet.</div>
          ) : submissions.map((s) => (
            <div
              key={s.id}
              onClick={() => { setSelected(s); if (!s.isRead) handleMarkRead(s.id); }}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${
                selected?.id === s.id ? "border-primary bg-primary/5" : s.isRead ? "border-gray-100 bg-white" : "border-blue-200 bg-blue-50"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className={`font-medium ${!s.isRead ? "font-bold" : ""}`}>
                    {s.firstName} {s.lastName}
                  </h4>
                  <p className="text-sm text-gray-500">{s.email}</p>
                </div>
                {!s.isRead && <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0 mt-1" />}
              </div>
              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {new Date(s.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold">{selected.firstName} {selected.lastName}</h2>
                  <p className="text-gray-500 flex items-center gap-2 mt-1">
                    <Mail className="w-4 h-4" /> {selected.email}
                  </p>
                </div>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(selected.id)}>
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
              </div>
              {selected.service && (
                <div>
                  <label className="text-sm text-gray-500 font-medium">Service Interested In</label>
                  <p className="mt-1 font-medium">{selected.service}</p>
                </div>
              )}
              <div>
                <label className="text-sm text-gray-500 font-medium">Message</label>
                <p className="mt-1 whitespace-pre-wrap bg-gray-50 p-4 rounded-xl border border-gray-100">{selected.message}</p>
              </div>
              <p className="text-xs text-gray-400">Submitted: {new Date(selected.createdAt).toLocaleString()}</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400 shadow-sm">
              Select an inquiry to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}