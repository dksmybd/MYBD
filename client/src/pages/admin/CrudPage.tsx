import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { adminApi } from "@/lib/adminApi";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";

interface FieldConfig {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "select";
  options?: string[];
}

interface CrudPageProps {
  resource: string;
  title: string;
  fields: FieldConfig[];
  isSettings?: boolean;
}

export default function AdminCrudPage({ resource, title, fields, isSettings }: CrudPageProps) {
  const [items, setItems] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAll(resource);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => { loadItems(); }, [resource]);

  // Settings page
  if (isSettings) {
    return <SettingsPage items={items} loading={loading} reload={loadItems} />;
  }

  const handleSave = async (formData: any) => {
    if (editing?.id) {
      await adminApi.update(resource, editing.id, formData);
    } else {
      await adminApi.create(resource, formData);
    }
    setShowForm(false);
    setEditing(null);
    loadItems();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    await adminApi.delete(resource, id);
    loadItems();
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setShowForm(true);
  };

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins">{title}</h1>
        <Button onClick={openCreate} className="bg-primary hover:bg-primary/90 text-white">
          <Plus className="w-4 h-4 mr-2" /> Add New
        </Button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <ItemForm
          fields={fields}
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {/* Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-gray-500 bg-white rounded-2xl border border-gray-100">
          No items found. Click "Add New" to create one.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-600">ID</th>
                  {fields.slice(0, 4).map((f) => (
                    <th key={f.key} className="px-6 py-4 font-semibold text-gray-600">{f.label}</th>
                  ))}
                  <th className="px-6 py-4 font-semibold text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-500">{item.id}</td>
                    {fields.slice(0, 4).map((f) => (
                      <td key={f.key} className="px-6 py-4 max-w-[200px] truncate">
                        {f.type === "checkbox" ? (
                          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${item[f.key] ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                            {item[f.key] ? "Yes" : "No"}
                          </span>
                        ) : (
                          String(item[f.key] ?? "—")
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" variant="outline" onClick={() => openEdit(item)} className="h-8">
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)} className="h-8">
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function ItemForm({ fields, initial, onSave, onCancel }: {
  fields: FieldConfig[];
  initial: any | null;
  onSave: (data: any) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<any>(() => {
    if (initial) return { ...initial };
    const defaults: any = {};
    fields.forEach((f) => {
      if (f.type === "checkbox") defaults[f.key] = true;
      else if (f.type === "number") defaults[f.key] = 0;
      else defaults[f.key] = "";
    });
    return defaults;
  });

  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold">{initial ? "Edit Item" : "Create New Item"}</h3>
        <Button variant="ghost" size="icon" onClick={onCancel}><X className="w-5 h-5" /></Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.key} className={field.type === "textarea" ? "md:col-span-2" : ""}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                rows={4}
                value={formData[field.key] ?? ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
              />
            ) : field.type === "checkbox" ? (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!formData[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-600">{formData[field.key] ? "Yes" : "No"}</span>
              </label>
            ) : field.type === "select" ? (
              <select
                value={formData[field.key] ?? ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
              >
                <option value="">Select...</option>
                {field.options?.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            ) : (
              <input
                type={field.type === "number" ? "number" : "text"}
                value={formData[field.key] ?? ""}
                onChange={(e) => handleChange(field.key, field.type === "number" ? parseInt(e.target.value) || 0 : e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-3 pt-2">
        <Button onClick={() => onSave(formData)} className="bg-primary hover:bg-primary/90 text-white">
          <Save className="w-4 h-4 mr-2" /> Save
        </Button>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </div>
  );
}

function SettingsPage({ items, loading, reload }: { items: any[]; loading: boolean; reload: () => void }) {
  const [settings, setSettings] = useState<any[]>([]);

  useEffect(() => { setSettings(items); }, [items]);

  const handleSave = async (setting: any) => {
    await adminApi.update("settings", 0, setting);
    reload();
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  const groups = [...new Set(settings.map(s => s.group || "general"))];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-poppins">Site Settings</h1>
      {groups.map((group) => (
        <div key={group} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
          <h3 className="text-lg font-bold capitalize mb-4">{group}</h3>
          {settings.filter(s => (s.group || "general") === group).map((setting) => (
            <div key={setting.key} className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
              <label className="text-sm font-medium text-gray-700 w-48 shrink-0">{setting.label || setting.key}</label>
              <input
                type="text"
                value={setting.value}
                onChange={(e) => {
                  setSettings(prev => prev.map(s => s.key === setting.key ? { ...s, value: e.target.value } : s));
                }}
                onBlur={() => {
                  const s = settings.find(s => s.key === setting.key);
                  if (s) handleSave(s);
                }}
                className="flex-1 h-10 px-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm w-full"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}