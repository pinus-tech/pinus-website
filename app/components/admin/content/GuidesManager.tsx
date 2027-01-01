"use client";

import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ExternalLink, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import MarkdownArticle from "@/app/components/ui/MarkdownArticle";
import { GUIDE_CHAPTERS, type GuideChapter } from "@/lib/content/constants";
import { guideHref } from "@/lib/public-site/resources";
import { slugify } from "@/lib/utils/slugify";

interface GuideSection {
  label: string;
  anchorId: string;
}

interface GuideItem {
  id: string;
  slug: string;
  title: string;
  chapter: GuideChapter;
  order: number;
  sections: GuideSection[];
  content: string;
  published: boolean;
}

const emptyForm = {
  title: "",
  slug: "",
  chapter: "Before Acceptance" as GuideChapter,
  order: 0,
  sections: [] as GuideSection[],
  content: "",
  published: true,
};

export default function GuidesManager() {
  const [items, setItems] = useState<GuideItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/content/guides", { cache: "no-store" });
      const data = (await res.json()) as { items?: GuideItem[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to load guides");
      setItems(data.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load guides");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setSlugTouched(false);
    setPreview(false);
    setForm({ ...emptyForm, sections: [] });
    setShowForm(true);
  };

  const openEdit = (item: GuideItem) => {
    setEditingId(item.id);
    setSlugTouched(true);
    setPreview(false);
    setForm({
      title: item.title,
      slug: item.slug,
      chapter: item.chapter,
      order: item.order ?? 0,
      sections: item.sections.map((s) => ({ ...s })),
      content: item.content,
      published: item.published,
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || slugify(form.title),
        chapter: form.chapter,
        order: Number(form.order) || 0,
        sections: form.sections
          .map((s) => ({
            label: s.label.trim(),
            anchorId: slugify(s.anchorId || s.label),
          }))
          .filter((s) => s.label && s.anchorId),
        content: form.content,
        published: form.published,
      };
      const url = editingId
        ? `/api/admin/content/guides/${editingId}`
        : "/api/admin/content/guides";
      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to save guide");
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete guide "${title}"?`)) return;
    setError("");
    try {
      const res = await fetch(`/api/admin/content/guides/${id}`, {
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
          <h2 className="text-xl font-bold text-slate-900">Guides</h2>
          <p className="text-sm text-slate-600">
            Published guides appear at <code>/resources</code>. Heading anchor
            IDs are auto-generated from Markdown headings.
          </p>
        </div>
        <Button
          variant="blue"
          size="sm"
          className="inline-flex items-center gap-1.5"
          onClick={openCreate}
        >
          <Plus className="h-4 w-4" />
          New Guide
        </Button>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {showForm ? (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">
              {editingId ? "Edit Guide" : "Create Guide"}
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
                onChange={(e) => {
                  const title = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    title,
                    ...(slugTouched ? {} : { slug: slugify(title) }),
                  }));
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Slug *
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setForm((prev) => ({ ...prev, slug: e.target.value }));
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Chapter
              </label>
              <select
                value={form.chapter}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    chapter: e.target.value as GuideChapter,
                  }))
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                {GUIDE_CHAPTERS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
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
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">
                Section Jump Links (shown on /resources card)
              </label>
              <button
                type="button"
                className="text-xs font-semibold text-blue-main hover:underline"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    sections: [...prev.sections, { label: "", anchorId: "" }],
                  }))
                }
              >
                + Add section link
              </button>
            </div>
            {form.sections.map((section, idx) => (
              <div key={idx} className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  placeholder="Section label (matches heading)"
                  value={section.label}
                  onChange={(e) => {
                    const label = e.target.value;
                    setForm((prev) => {
                      const next = [...prev.sections];
                      next[idx] = { label, anchorId: slugify(label) };
                      return { ...prev, sections: next };
                    });
                  }}
                  className="flex-1 min-w-[180px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="anchor-id"
                  value={section.anchorId}
                  onChange={(e) => {
                    const anchorId = e.target.value;
                    setForm((prev) => {
                      const next = [...prev.sections];
                      next[idx] = { ...next[idx]!, anchorId };
                      return { ...prev, sections: next };
                    });
                  }}
                  className="w-44 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      sections: prev.sections.filter((_, i) => i !== idx),
                    }))
                  }
                  className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">
                Content (Markdown)
              </label>
              <button
                type="button"
                className="text-xs font-semibold text-blue-main hover:underline"
                onClick={() => setPreview((p) => !p)}
              >
                {preview ? "Edit Markdown" : "Live Preview"}
              </button>
            </div>
            {preview ? (
              <div className="min-h-[200px] rounded-lg border border-slate-200 bg-slate-50 p-4">
                <MarkdownArticle content={form.content} />
              </div>
            ) : (
              <textarea
                rows={10}
                value={form.content}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, content: e.target.value }))
                }
                placeholder="## Student Pass&#10;&#10;Write guide instructions in Markdown..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm"
              />
            )}
          </div>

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

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" variant="blue" size="sm" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Save Changes" : "Create Guide"}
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
        <p className="text-sm text-slate-500">Loading guides...</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No guides in MongoDB yet. Click <strong>New Guide</strong> to create one.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Chapter</th>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => {
                  const type =
                    item.chapter === "After Acceptance" ? "after" : "before";
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          /{item.slug} · {item.sections.length} section link(s)
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            item.chapter === "Before Acceptance"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {item.chapter}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{item.order}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            item.published
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {item.published ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          {item.published ? (
                            <Link
                              href={guideHref(item.slug, item.title, type)}
                              target="_blank"
                              className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-blue-main"
                              title="View live"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                          ) : null}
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
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
