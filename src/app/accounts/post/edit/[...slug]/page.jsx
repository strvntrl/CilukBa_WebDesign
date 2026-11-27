"use client";

import { useFormState } from "react-dom";
import { useEffect, useState } from "react";
import { update, getPost } from "@/actions/post";
import { mediaUrl } from "@/lib/images";
import { EditorShell, Tip, FormActions } from "@/components/layout/EditorShell";
import { UploadField } from "@/components/forms/UploadField";
import { DEMO_MODE } from "@/lib/demo";

export default function Page({ params }) {
  const [year, url] = params.slug ?? [];
  const [state, action] = useFormState(update, undefined);
  const [post, setPost] = useState(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let alive = true;
    if (DEMO_MODE) {
      import("@/lib/demo").then(({ demoPosts }) => {
        if (alive) setPost(demoPosts.find((p) => p.url === url) ?? demoPosts[0]);
      });
      return () => {
        alive = false;
      };
    }
    getPost(url)
      .then((data) => alive && setPost(data))
      .catch(() => alive && setPost(null));
    return () => {
      alive = false;
    };
  }, [url]);

  return (
    <EditorShell
      backHref={`/accounts/timeline/${year}`}
      backLabel={`Kembali ke tahun ${year}`}
      eyebrow={`Edit momen · ${year}`}
      title="Perbarui momen"
      description="Ubah cerita, tanggal, atau ganti fotonya. Perubahan langsung terlihat di halaman publik."
      aside={
        <>
          <Tip title="Biarkan foto lama">
            Tidak memilih file baru berarti foto lama tetap dipakai.
          </Tip>
          <Tip title="Periksa tanggal">
            Tanggal harus tetap berada di tahun {year} agar momen tidak berpindah bab.
          </Tip>
        </>
      }
    >
      <form action={action} onSubmit={() => setPending(true)} className="space-y-6">
        <input type="hidden" name="url" value={url} />
        <input type="hidden" name="year" value={year} />

        <UploadField
          name="image"
          label="Foto momen"
          existing={mediaUrl(post?.image)}
          aspect="aspect-[16/10]"
          error={state?.errors?.image}
          hint="Kosongkan untuk mempertahankan foto"
        />

        <div>
          <label htmlFor="event_date" className="mb-2 block text-[13px] font-medium text-white/72">
            Tanggal momen
          </label>
          <input
            id="event_date"
            name="event_date"
            type="date"
            min={`${year}-01-01`}
            max={`${year}-12-31`}
            defaultValue={post?.event_date ? String(post.event_date).slice(0, 10) : ""}
            className="field"
          />
          {state?.errors?.event_date && (
            <p className="error-text">
              {Array.isArray(state.errors.event_date) ? state.errors.event_date[0] : state.errors.event_date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="mb-2 block text-[13px] font-medium text-white/72">
            Cerita momen
          </label>
          <textarea
            id="description"
            name="description"
            rows={7}
            defaultValue={post?.description ?? ""}
            className="field resize-y leading-relaxed"
          />
          {state?.errors?.description && (
            <p className="error-text">
              {Array.isArray(state.errors.description) ? state.errors.description[0] : state.errors.description}
            </p>
          )}
        </div>

        <FormActions pending={pending} submitLabel="Simpan perubahan" pendingLabel="Menyimpan…" cancelHref={`/accounts/timeline/${year}`} />
      </form>
    </EditorShell>
  );
}
