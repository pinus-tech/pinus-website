"use client";

import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Download } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import {
  EVENT_CATEGORIES,
  EVENT_SUBCOMS,
  type EventCategoryKey,
} from "@/lib/content/constants";
import MediaUploadField from "./MediaUploadField";

interface EventItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  subcom: string;
  category: EventCategoryKey;
  when: string;
  date: string;
  thumbnailUrl: string;
  imageAlt: string;
  imageCredit: string;
  href: string;
  signupUrl: string;
  signupCloses: string;
  featured: boolean;
  order: number;
  published: boolean;
}

const CATEGORY_LABELS: Record<EventCategoryKey, string> = {
  welfare: "Welfare",
  career: "Career",
  "open-day": "Open day",
  culture: "Culture",
};

const emptyForm = {
  title: "",
  description: "",
  subcom: "Core Exco",
  category: "welfare" as EventCategoryKey,
  when: "",
  date: "",
  thumbnailUrl: "",
  imageAlt: "",
  imageCredit: "",
  href: "",
  signupUrl: "",
  signupCloses: "",
  featured: false,
  order: 0,
  published: true,
};

export default function EventsManager() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/content/events", { cache: "no-store" });
      const data = (await res.json()) as { items?: EventItem[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to load events");
      setItems(data.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setNotice("");
    setShowForm(true);
  };

  const openEdit = (item: EventItem) => {
    setEditingId(item.id);
    setNotice("");
    setForm({
      title: item.title,
      description: item.description,
      subcom: item.subcom,
      category: item.category || "welfare",
      when: item.when,
      date: item.date,
      thumbnailUrl: item.thumbnailUrl,
      imageAlt: item.imageAlt,
      imageCredit: item.imageCredit,
      href: item.href,
      signupUrl: item.signupUrl,
      signupCloses: item.signupCloses,
      featured: item.featured,
      order: item.order ?? 0,
      published: item.published,
    });
    setShowForm(true);
  };

  const handleImportStarter = async () => {
    setImporting(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/admin/content/events/seed", {
        method: "POST",
      });
      const data = (await res.json().catch(() => ({}))) as {
        importedCount?: number;
        total?: number;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Failed to import starter events");
      }
      setNotice(
        data.importedCount
          ? `Imported ${data.importedCount} starter event(s) into MongoDB.`
          : "All starter events are already in MongoDB."
      );
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to import events");
    } finally {
      setImporting(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        subcom: form.subcom,
        category: form.category,
        when: form.when.trim(),
        date: form.date.trim(),
        thumbnailUrl: form.thumbnailUrl.trim(),
        imageAlt: form.imageAlt.trim(),
        imageCredit: form.imageCredit.trim(),
        href: form.href.trim(),
        signupUrl: form.signupUrl.trim(),
        signupCloses: form.signupCloses.trim(),
        featured: form.featured,
        order: Number(form.order) || 0,
        published: form.published,
      };
      const url = editingId
        ? `/api/admin/content/events/${editingId}`
        : "/api/admin/content/events";
      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to save event");
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete event "${title}"?`)) return;
    setError("");
    setNotice("");
    try {
      const res = await fetch(`/api/admin/content/events/${id}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to delete");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Events</h2>
          <p className="text-sm text-slate-600">
            Published events appear on <code>/events</code>. Toggle{" "}
            <strong>Show on Homepage</strong> to feature up to 6 on <code>/</code>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="black"
            outline
            size="sm"
            disabled={importing}
            className="inline-flex items-center gap-1.5"
            onClick={() => void handleImportStarter()}
          >
            <Download className="h-4 w-4" />
            {importing ? "Importing..." : "Import starter events"}
          </Button>
          <Button
            variant="blue"
            size="sm"
            className="inline-flex items-center gap-1.5"
            onClick={openCreate}
          >
            <Plus className="h-4 w-4" />
            New Event
          </Button>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {notice ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">
          {notice}
        </div>
      ) : null}

      {showForm ? (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">
              {editingId ? "Edit Event" : "Create Event"}
            </h3>
            <button
              type="button"
              className="text-sm text-slate-500 hover:text-slate-900"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Subcommittee (for /events filter)
              </label>
              <select
                value={form.subcom}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subcom: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                {EVENT_SUBCOMS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Homepage Badge Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value as EventCategoryKey,
                  }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                {EVENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Display Order
              </label>
              <input
                type="number"
                value={form.order}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    order: Number(e.target.value) || 0,
                  }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Date Label (shown on card)
              </label>
              <input
                type="text"
                placeholder="e.g. Every August or 22 August 2027"
                value={form.when}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, when: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Exact Date (for upcoming sorting)
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, date: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>

          <MediaUploadField
            label="Thumbnail Image"
            value={form.thumbnailUrl}
            onChange={(thumbnailUrl) =>
              setForm((prev) => ({ ...prev, thumbnailUrl }))
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Image Alt Text
              </label>
              <input
                type="text"
                placeholder="Brief description of what is in the photo"
                value={form.imageAlt}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, imageAlt: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Photo Credit
              </label>
              <input
                type="text"
                placeholder="Photographer name (optional)"
                value={form.imageCredit}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, imageCredit: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Sign-up URL (optional)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={form.signupUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, signupUrl: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Sign-up Closes (optional)
              </label>
              <input
                type="date"
                value={form.signupCloses}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, signupCloses: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Detail / Album Link (optional)
            </label>
            <input
              type="text"
              placeholder="https://... or /..."
              value={form.href}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, href: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, featured: e.target.checked }))
                }
                className="h-4 w-4 rounded"
              />
              Show on Homepage (featured)
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, published: e.target.checked }))
                }
                className="h-4 w-4 rounded"
              />
              Published
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" variant="blue" size="sm" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Save Changes" : "Create Event"}
            </Button>
            <Button
              type="button"
              variant="black"
              outline
              size="sm"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : null}

      {loading ? (
        <p className="text-sm text-slate-500">Loading events...</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No events in MongoDB yet. Click <strong>Import starter events</strong>{" "}
          to copy the current hardcoded homepage events, or{" "}
          <strong>New Event</strong> to create one.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Subcom</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">When</th>
                  <th className="px-4 py-3">Flags</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {item.title}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{item.subcom}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {CATEGORY_LABELS[item.category] ?? item.category}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.when || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.featured ? (
                          <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                            Homepage
                          </span>
                        ) : null}
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            item.published
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {item.published ? "Published" : "Draft"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(item.id, item.title)}
                          className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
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
