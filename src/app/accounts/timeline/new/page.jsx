"use client";

import { useFormState } from "react-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { create } from "@/actions/timeline";
import { EditorShell, Tip, FormActions } from "@/components/layout/EditorShell";
import { UploadField } from "@/components/forms/UploadField";

const CURRENT_YEAR = new Date().getFullYear();

export default function Page() {
  const [state, action] = useFormState(create, undefined);
  const [year, setYear] = useState(CURRENT_YEAR);
  const [pending, setPending] = useState(false);

  function nudge(delta) {
    setYear((y) => Math.min(CURRENT_YEAR + 1, Math.max(1950, y + delta)));
  }

  return (
    <EditorShell
      backHref="/accounts"
      backLabel="Kembali ke dashboard"
      eyebrow="Tahun baru"
      title="Tambah satu bab"
      description="Pilih tahun, lalu pilih tiga foto yang paling mewakili tahun itu. Bisa diganti kapan saja."
      aside={
        <>
          <Tip title="Tiga foto, satu suasana">
            Foto pertama tampil paling besar di kartu. Pilih yang paling “ngena” di hati.
          </Tip>
          <Tip title="Jangan takut salah tahun">
            Tahun bisa diubah nanti lewat halaman kelola tahun, tanpa kehilangan cerita.
          </Tip>
          <Tip title="Satu tahun bisa banyak momen">
            Setelah tahun dibuat, kamu bisa menambahkan momen (foto + cerita) sebanyak yang kamu mau.
          </Tip>
        </>
      }
    >
      <form
        action={action}
        onSubmit={() => setPending(true)}
        className="space-y-7"
      >
        {/* year stepper */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-white/72">Tahun</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Tahun sebelumnya"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/5 text-lg text-white/70 transition-all hover:border-white/30 hover:text-white active:scale-95"
            >
              −
            </button>
            <div className="relative flex-1">
              <input
                type="number"
                name="year"
                id="year"
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value, 10) || CURRENT_YEAR)}
                min={1950}
                max={CURRENT_YEAR + 1}
                className="field !py-2 text-center font-display !text-2xl !font-semibold tracking-tight"
              />
              <span className="pointer-events-none absolute inset-y-0 right-4 hidden items-center text-[11px] uppercase tracking-[0.2em] text-white/25 sm:flex">
                tahun
              </span>
            </div>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Tahun berikutnya"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/5 text-lg text-white/70 transition-all hover:border-white/30 hover:text-white active:scale-95"
            >
              +
            </button>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            {[CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2, CURRENT_YEAR - 3].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                className={`rounded-full px-2.5 py-1 text-[11.5px] transition-colors ${
                  year === y ? "bg-brand-500/25 text-brand-100" : "text-white/35 hover:text-white/60"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
          {state?.errors?.year && (
            <p className="error-text">{Array.isArray(state.errors.year) ? state.errors.year[0] : state.errors.year}</p>
          )}
        </div>

        <div className="h-px w-full bg-white/[0.08]" />

        <div className="grid gap-4 sm:grid-cols-3">
          <UploadField name="image_1" label="Foto utama" required error={state?.errors?.image_1} hint="Paling besar" />
          <UploadField name="image_2" label="Foto kedua" required error={state?.errors?.image_2} />
          <UploadField name="image_3" label="Foto ketiga" required error={state?.errors?.image_3} />
        </div>

        {state?.message && (
          <div className="rounded-xl border border-glow-rose/30 bg-glow-rose/10 px-3.5 py-3 text-[13px] text-rose-200">
            {state.message}
          </div>
        )}

        <motion.div layout>
          <FormActions pending={pending} submitLabel="Simpan tahun" pendingLabel="Mengunggah…" cancelHref="/accounts" />
        </motion.div>
      </form>
    </EditorShell>
  );
}
