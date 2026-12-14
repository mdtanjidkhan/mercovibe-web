/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Star, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

// value: [{ url, publicId }]। প্রথম ছবিটাই Main
export default function ProductImageUploader({ value = [], onChange, error, max = 8 }) {
  const inputRef = useRef(null);
  const latest = useRef(value);
  const [uploading, setUploading] = useState(0);
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    latest.current = value;
  }, [value]);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (files.length === 0) return;

    setLocalError("");
    const room = max - latest.current.length;
    if (files.length > room) {
      setLocalError(`Only ${Math.max(room, 0)} more image(s) allowed. Extra files were skipped.`);
    }

    for (const file of files.slice(0, Math.max(room, 0))) {
      if (!TYPES.includes(file.type)) {
        setLocalError(`${file.name}: please choose a JPG, PNG or WebP image.`);
        continue;
      }
      if (file.size > MAX_BYTES) {
        setLocalError(`${file.name}: image must be 5 MB or smaller.`);
        continue;
      }

      setUploading((n) => n + 1);
      try {
        const body = new FormData();
        body.append("file", file);
        const data = await apiFetch("/uploads/image", {
          method: "POST",
          body,
          query: { purpose: "product" },
        });
        latest.current = [...latest.current, { url: data.url, publicId: data.publicId }];
        onChange(latest.current);
      } catch (err) {
        setLocalError(err.message);
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };

  const remove = (index) => onChange(value.filter((_, i) => i !== index));
  const makeMain = (index) => {
    const next = [...value];
    const [picked] = next.splice(index, 1);
    onChange([picked, ...next]);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {value.map((img, index) => (
          <div key={img.publicId} className="space-y-2">
            <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-surface">
              <img src={img.url} alt={`Product image ${index + 1}`} className="h-full w-full object-cover" />
              {index === 0 && (
                <span className="absolute left-1.5 top-1.5 rounded-full bg-navy px-2 py-0.5 text-xs text-white">
                  Main
                </span>
              )}
            </div>
            <div className="flex gap-1">
              {index > 0 && (
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Make main image"
                  title="Make main image"
                  onClick={() => makeMain(index)}
                >
                  <Star className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="outline"
                size="icon"
                aria-label="Remove image"
                className="text-danger"
                onClick={() => remove(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

        {uploading > 0 && (
          <div className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-line bg-surface">
            <Spinner size="lg" />
          </div>
        )}

        {value.length + uploading < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-line bg-surface text-sm text-ink/60 hover:bg-white"
          >
            <ImagePlus className="h-7 w-7" />
            Add images
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        aria-label="Upload product images"
        onChange={handleFiles}
      />
      <p className="mt-2 text-xs text-ink/60">
        Up to {max} images. JPG, PNG or WebP, 5 MB each. The first image is the Main image.
      </p>
      {(localError || error) && <p className="mt-1 text-sm text-danger">{localError || error}</p>}
    </div>
  );
}