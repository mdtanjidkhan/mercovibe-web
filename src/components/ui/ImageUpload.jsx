/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ImagePlus, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import Button from "./Button";
import Spinner from "./Spinner";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

// purpose: "category" | "brand" | "store"
// value: { url, publicId } অথবা null
export default function ImageUpload({
  label,
  hint = "JPG, PNG or WebP, up to 5 MB.",
  purpose,
  value,
  onChange,
  error,
  previewClassName = "w-40 aspect-video",
}) {
  const inputRef = useRef(null);
  const [localError, setLocalError] = useState("");

  const upload = useMutation({
    mutationFn: (file) => {
      const body = new FormData();
      body.append("file", file);
      return apiFetch("/uploads/image", { method: "POST", body, query: { purpose } });
    },
    onSuccess: (data) => onChange({ url: data.url, publicId: data.publicId }),
    onError: (err) => setLocalError(err.message),
  });

  // এই যাচাই শুধু দ্রুত বার্তার জন্য। আসল যাচাই Backend এ হয়।
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setLocalError("");
    if (!TYPES.includes(file.type)) {
      setLocalError("Please choose a JPG, PNG or WebP image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setLocalError("Image must be 5 MB or smaller.");
      return;
    }
    upload.mutate(file);
  };

  return (
    <div>
      {label && <p className="mb-1.5 text-sm font-medium text-ink">{label}</p>}
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-line bg-surface",
            previewClassName
          )}
        >
          {upload.isPending ? (
            <Spinner size="lg" />
          ) : value?.url ? (
            <img
              src={value.url}
              alt={label ? `${label} preview` : "Uploaded image"}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus className="h-8 w-8 text-ink/40" />
          )}
        </div>

        <div className="space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            aria-label={label || "Upload image"}
            onChange={handleFile}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              loading={upload.isPending}
              onClick={() => inputRef.current?.click()}
            >
              {value?.url ? "Replace" : "Upload"}
            </Button>
            {value?.url && !upload.isPending && (
              <Button
                variant="ghost"
                size="sm"
                className="text-danger hover:bg-danger/10"
                onClick={() => onChange(null)}
              >
                <Trash2 className="h-4 w-4" /> Remove
              </Button>
            )}
          </div>
          <p className="text-xs text-ink/60">{hint}</p>
        </div>
      </div>
      {(localError || error) && <p className="mt-1 text-sm text-danger">{localError || error}</p>}
    </div>
  );
}