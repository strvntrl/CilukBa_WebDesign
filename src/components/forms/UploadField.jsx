"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MAX_MB = 5;

/**
 * Drag-and-drop image field with instant preview, size validation and a
 * completely native form payload (a real <input type="file">).
 */
export function UploadField({
  name,
  label = "Foto",
  hint = "JPG, PNG, atau HEIC · maks 5MB",
  error,
  existing,
  aspect = "aspect-[4/3]",
  required = false,
}) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function accept(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setLocalError("Hanya file gambar yang diperbolehkan.");
      return;
    }
    if (file.size > MAX_MB * 1000 * 1000) {
      setLocalError(`Ukuran maksimal ${MAX_MB}MB.`);
      return;
    }
    setLocalError("");
    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file || !inputRef.current) return;
    const dt = new DataTransfer();
    dt.items.add(file);
    inputRef.current.files = dt.files;
    accept(file);
  }

  const shown = preview ?? existing ?? null;
  const showError = localError || error;

  return (
    <div>
      {label && (
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor={name} className="text-[13px] font-medium text-white/72">
            {label}
            {required && <span className="ml-1 text-glow-rose">*</span>}
          </label>
          {hint && <span className="text-[11px] text-white/30">{hint}</span>}
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-dashed transition-all duration-300 ${
          dragging
            ? "border-brand-300 bg-brand-500/15"
            : showError
            ? "border-glow-rose/60 bg-glow-rose/[0.06]"
            : "border-white/15 bg-white/[0.03] hover:border-brand-300/50 hover:bg-white/[0.06]"
        }`}
      >
        <div className={`${aspect} w-full`}>
          <AnimatePresence mode="wait">
            {shown ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shown} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-80" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <span className="max-w-[70%] truncate rounded-full bg-ink-950/70 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur">
                    {fileName || "Foto tersimpan"}
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink-900">
                    Ganti
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/50 transition-all duration-300 group-hover:scale-110 group-hover:border-brand-300/50 group-hover:text-brand-200">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 16V4m0 0 4 4m-4-4-4 4" />
                    <path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
                  </svg>
                </span>
                <span className="text-[12.5px] font-medium text-white/65">Tarik foto ke sini atau klik</span>
                <span className="text-[11px] text-white/30">{hint}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/heic"
          className="sr-only"
          onChange={(e) => accept(e.target.files?.[0])}
        />
      </div>

      {showError && (
        <p className="error-text">
          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-current" />
          {Array.isArray(showError) ? showError[0] : showError}
        </p>
      )}
    </div>
  );
}
