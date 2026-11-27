"use client";

import { useFormState } from "react-dom";
import { useState } from "react";
import { create } from "@/actions/post";
import { EditorShell, Tip, FormActions } from "@/components/layout/EditorShell";
import { UploadField } from "@/components/forms/UploadField";

export default function Page({ params }) {
  const [state, action] = useFormState(create, undefined);
  const [pending, setPending] = useState(false);

  return (
    <EditorShell
      backHref={`/accounts/timeline/${params.year}`}
      backLabel={`Kembali ke tahun ${params.year}`}
      eyebrow={`Momen baru · ${params.year}`}
      title="Tulis satu momen"
      description="Satu foto, satu tanggal, satu cerita. Itu sudah cukup untuk membuat tahun ini terasa hidup."
      aside={
        <>
          <Tip title="Tulis seperti bercerita">
            Bayangkan kamu menjelaskan foto ini ke sahabatmu lima tahun dari sekarang. Detail kecil paling berharga.
          </Tip>
          <Tip title="Tanggal harus sesuai tahun">
            Tanggal momen wajib berada di tahun {params.year} supaya masuk ke bab yang benar.
          </Tip>
          <Tip title="Foto menentukan suasana">
            Foto lanskap dan portrait dua-duanya bisa. Coba pilih yang punya satu titik fokus jelas.
          </Tip>
        </>
      }
    >
      <form action={action} onSubmit={() => setPending(true)} className="space-y-6">
        <input type="hidden" name="year" value={params.year} />

        <UploadField
          name="image"
          label="Foto momen"
          required
          existing={null}
          error={state?.errors?.image}
          aspect="aspect-[16/10]"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="event_date" className="mb-2 block text-[13px] font-medium text-white/72">
              Tanggal momen
            </label>
            <input
              id="event_date"
              name="event_date"
              type="date"
              min={`${params.year}-01-01`}
              max={`${params.year}-12-31`}
              className="field"
              required
            />
            {state?.errors?.event_date && (
              <p className="error-text">
                {Array.isArray(state.errors.event_date) ? state.errors.event_date[0] : state.errors.event_date}
              </p>
            )}
          </div>
          <div>
            <label className="mb-2 block text-[13px] font-medium text-white/72">Tahun</label>
            <div className="field flex items-center justify-between !bg-white/[0.02] text-white/60">
              <span>{params.year}</span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-white/25">terkunci</span>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="description" className="text-[13px] font-medium text-white/72">
              Cerita momen
            </label>
            <span className="text-[11px] text-white/30">1–3 paragraf sudah cukup</span>
          </div>
          <textarea
            id="description"
            name="description"
            rows={6}
            placeholder="Siapa yang ada di sana, apa yang terjadi, dan kenapa kamu ingin mengingatnya…"
            className="field resize-y leading-relaxed"
          />
          {state?.errors?.description && (
            <p className="error-text">
              {Array.isArray(state.errors.description) ? state.errors.description[0] : state.errors.description}
            </p>
          )}
        </div>

        {state?.message && (
          <div className="rounded-xl border border-glow-rose/30 bg-glow-rose/10 px-3.5 py-3 text-[13px] text-rose-200">
            {state.message}
          </div>
        )}

        <FormActions
          pending={pending}
          submitLabel="Simpan momen"
          pendingLabel="Menyimpan…"
          cancelHref={`/accounts/timeline/${params.year}`}
        />
      </form>
    </EditorShell>
  );
}
