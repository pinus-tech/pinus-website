"use client";

import React, { useState } from "react";
import { Upload, X } from "lucide-react";
import { prepareFormFileForUpload } from "@/lib/forms/form-file-prepare";
import { uploadContentImage } from "@/lib/media/upload-client";

export default function MediaUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setError("");
    setUploading(true);
    try {
      const prepared = await prepareFormFileForUpload(file, {
        acceptedTypes: ["jpeg", "png", "gif", "webp"],
      });
      const url = await uploadContentImage(
        prepared.blob,
        prepared.filename,
        prepared.contentType
      );
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Upload an image, use /events/..., or paste an HTTPS URL"
          className="flex-1 min-w-[200px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-main focus:outline-none"
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            className="sr-only"
            disabled={uploading}
            onChange={(e) => void handleFile(e)}
          />
        </label>
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-600 hover:bg-slate-100"
            title="Clear image"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
      {value ? (
        <img
          src={value}
          alt="Preview"
          className="h-28 w-auto rounded-lg border border-slate-200 object-cover"
        />
      ) : null}
    </div>
  );
}
