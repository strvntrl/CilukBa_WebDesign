"use client";

import { useFormState } from "react-dom";
import { useEffect, useState } from "react";
import { update } from "@/actions/timeline";
import { fetchTimeline } from "@/lib/data/timelines";
import { mediaUrl } from "@/lib/images";
import { EditorShell, Tip, FormActions } from "@/components/layout/EditorShell";
import { UploadField } from "@/components/forms/UploadField";

export default function Page({ params }) {
  const [state, action] = useFormState(update, undefined);
  const [timeline, setTimeline] = useState(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchTimeline(undefined, params.year).then((data) => {
      if (alive) setTimeline(data);
    });
    return () => {
      alive = false;
    };
  }, [params.year]);

  return (
    <EditorShell
      backHref="/accounts"
      backLabel="Kembali ke dashboard"
      eyebrow={`Tahun ${params.year}`}
      title="Edit tahun ini"
      description="Ganti tahun atau perbarui fotonya. Biarkan kosong kalau tidak ingin mengubah foto."
      aside={
        <>
          <Tip title="Foto lama tetap aman">
            Foto hanya diganti kalau kamu memilih file baru.
          </Tip>
          <Tip title="Mengubah tahun">
            Kalau tahun diubah, semua momen di dalamnya ikut pindah ke tahun baru.
          </Tip>
        </>
      }
    >
      <form action={action} onSubmit={() => setPending(true)} className="space-y-7">
        <div>
          <label htmlFor="year" className="mb-2 block text-[13px] font-medium text-white/72">
            Tahun
          </label>
          <input
            id="year"
            name="year"
            type="number"
            defaultValue={params.year}
            className="field text-center font-display !text-2xl !font-semibold tracking-tight"
          />
          {state?.errors?.year && (
            <p className="error-text">{Array.isArray(state.errors.year) ? state.errors.year[0] : state.errors.year}</p>
          )}
        </div>

        <div className="h-px w-full bg-white/[0.08]" />

        <div className="grid gap-4 sm:grid-cols-3">
          <UploadField
            name="image_1"
            label="Foto utama"
            existing={mediaUrl(timeline?.image_1)}
            error={state?.errors?.image_1}
          />
          <UploadField
            name="image_2"
            label="Foto kedua"
            existing={mediaUrl(timeline?.image_2)}
            error={state?.errors?.image_2}
          />
          <UploadField
            name="image_3"
            label="Foto ketiga"
            existing={mediaUrl(timeline?.image_3)}
            error={state?.errors?.image_3}
          />
        </div>

        <FormActions pending={pending} submitLabel="Simpan perubahan" pendingLabel="Mengunggah…" cancelHref="/accounts" />
      </form>
    </EditorShell>
  );
}
