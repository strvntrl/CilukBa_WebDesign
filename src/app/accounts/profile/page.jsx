"use client";

import { useFormState } from "react-dom";
import { useEffect, useState } from "react";
import { update, getUser } from "@/actions/profile";
import { AppShell } from "@/components/layout/AppShell";
import { FormActions } from "@/components/layout/EditorShell";
import { Field } from "@/components/ui/Field";
import { mediaUrl } from "@/lib/images";
import { initialsOf } from "@/lib/format";
import { motion } from "framer-motion";
import { DEMO_MODE, demoUser } from "@/lib/demo";

export default function Page() {
  const [state, action] = useFormState(update, undefined);
  const [profile, setProfile] = useState(DEMO_MODE ? demoUser : {});
  const [selectedImage, setSelectedImage] = useState(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (DEMO_MODE) return;
    getUser()
      .then((user) => setProfile(user ?? {}))
      .catch(() => setProfile({}));
  }, []);

  const avatar = selectedImage ?? mediaUrl(profile?.picture) ?? "/image/profile-picture.png";

  return (
    <AppShell user={profile}>
      <div className="container-page pb-16 pt-8 sm:pt-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* form card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="card overflow-hidden"
          >
            <div className="relative h-24 overflow-hidden border-b border-white/[0.07] bg-[linear-gradient(120deg,rgba(139,92,246,0.45),rgba(251,113,133,0.25),rgba(94,234,212,0.2))]">
              <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:18px_18px]" />
            </div>

            <div className="px-6 pb-8 sm:px-8">
              <div className="-mt-12 flex items-end gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-400/70 to-glow-rose/50 blur" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatar}
                    alt=""
                    className="relative h-24 w-24 rounded-full border-4 border-[#0d0919] object-cover"
                  />
                  <label
                    htmlFor="picture"
                    className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-brand-600 text-white shadow-lg transition-transform hover:scale-110"
                    aria-label="Ganti foto profil"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <path d="M4 20h4l10-10-4-4L4 16v4Z" strokeLinejoin="round" />
                    </svg>
                  </label>
                </div>
                <div className="pb-2">
                  <div className="font-display text-lg font-semibold leading-tight text-white">{profile?.name ?? "Nama kamu"}</div>
                  <div className="text-[12.5px] text-brand-200/70">@{profile?.username ?? "username"}</div>
                </div>
              </div>

              <form action={action} onSubmit={() => setPending(true)} className="mt-8">
                <input
                  type="file"
                  id="picture"
                  name="picture"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setSelectedImage(URL.createObjectURL(file));
                  }}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="name"
                    name="name"
                    label="Nama tampilan"
                    placeholder={profile?.name ?? "Rinjani Ayu"}
                    error={state?.errors?.name}
                  />
                  <Field
                    id="username"
                    name="username"
                    label="Username"
                    placeholder={profile?.username ?? "rinjani"}
                    error={state?.errors?.username}
                  />
                  <Field
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder={profile?.email ?? "nama@email.com"}
                    error={state?.errors?.email}
                  />
                  <Field
                    id="password"
                    name="password"
                    type="password"
                    label="Password baru"
                    placeholder="Biarkan kosong"
                    autoComplete="new-password"
                    error={state?.errors?.password}
                  />
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="bio" className="text-[13px] font-medium text-white/72">
                      Bio
                    </label>
                    <span className="text-[11px] text-white/30">maks 160 karakter</span>
                  </div>
                  <textarea
                    id="bio"
                    name="bio"
                    rows={3}
                    maxLength={160}
                    defaultValue={profile?.bio ?? ""}
                    placeholder="Satu kalimat tentang hal-hal yang kamu simpan."
                    className="field resize-none leading-relaxed"
                  />
                  {state?.errors?.bio && <p className="error-text">{state.errors.bio}</p>}
                </div>

                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-[12px] leading-relaxed text-white/40">
                  Perubahan pada foto dan bio langsung terlihat di halaman publik kamu. Email dan password hanya dipakai
                  untuk masuk.
                </div>

                <FormActions pending={pending} submitLabel="Simpan profil" pendingLabel="Menyimpan…" />
              </form>
            </div>
          </motion.div>

          {/* side preview */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">Pratinjau publik</div>
              <div className="mt-4 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatar} alt="" className="h-12 w-12 rounded-full border border-white/15 object-cover" />
                <div className="min-w-0">
                  <div className="truncate font-display text-[15px] font-semibold text-white">
                    {profile?.name || initialsOf(profile?.username ?? "Kamu")}
                  </div>
                  <div className="truncate text-[12px] text-brand-200/70">@{profile?.username || "username"}</div>
                </div>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-white/45">
                {profile?.bio || "Bio kamu akan muncul di sini."}
              </p>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 text-[12.5px] leading-relaxed text-white/45">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">Catatan</div>
              Username dipakai di tautan halamanmu: <span className="text-brand-200">/timelines/{profile?.username || "username"}</span>.
              Pilih yang mudah diingat.
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
