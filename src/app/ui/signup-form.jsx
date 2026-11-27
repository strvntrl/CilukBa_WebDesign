"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { signup } from "../../actions/auth";
import { AuthShell } from "@/components/auth/AuthShell";
import { Field, SubmitButton } from "@/components/ui/Field";

function strengthOf(password = "") {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  return score;
}

const strengthLabels = ["Terlalu pendek", "Lemah", "Cukup", "Kuat", "Sangat kuat"];
const strengthColors = ["bg-white/15", "bg-glow-rose", "bg-glow-amber", "bg-brand-400", "bg-glow-mint"];

export default function SignupForm() {
  const [state, action] = useFormState(signup, undefined);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const score = strengthOf(password);

  return (
    <AuthShell
      eyebrow="Mulai hari ini"
      title="Buat akun CilukBa"
      subtitle="Dua menit, dan halaman kenangan pertamamu siap diisi."
      footer={
        <span className="text-white/45">
          Sudah punya akun?{" "}
          <Link href="/signin" className="font-semibold text-brand-200 underline-offset-4 hover:text-white hover:underline">
            Masuk di sini
          </Link>
        </span>
      }
    >
      <form action={action} className="space-y-4">
        <Field id="name" name="name" type="text" label="Nama tampilan" placeholder="Rinjani Ayu" autoComplete="name" error={state?.errors?.name} />
        <Field
          id="username"
          name="username"
          type="text"
          label="Username"
          placeholder="rinjani"
          autoComplete="username"
          error={state?.errors?.username}
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
              <circle cx="12" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M5 19.5c1.2-3 3.8-4.5 7-4.5s5.8 1.5 7 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          }
        />
        <Field
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="nama@email.com"
          autoComplete="email"
          error={state?.errors?.email}
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
              <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
              <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          }
        />

        <div>
          <label htmlFor="password" className="mb-2 block text-[13px] font-medium text-white/72">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimal 8 karakter"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(state?.errors?.password)}
              className={`field ${state?.errors?.password ? "field-error" : ""}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
                <path d="M2.5 12C3.7 9 7.1 6 12 6s8.3 3 9.5 6c-1.2 3-4.6 6-9.5 6s-8.3-3-9.5-6Z" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <div className="flex flex-1 gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={false}
                    animate={{ width: score > i ? "100%" : "0%" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full ${strengthColors[Math.min(score, 4)]}`}
                  />
                </div>
              ))}
            </div>
            <span className="w-[86px] text-right text-[11px] text-white/40">{strengthLabels[score]}</span>
          </div>

          {state?.errors?.password && (
            <ul className="error-text mt-2 space-y-1">
              {state.errors.password.map((e) => (
                <li key={e} className="flex items-start gap-1.5">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-current" />
                  {e}
                </li>
              ))}
            </ul>
          )}
        </div>

        {state?.message && (
          <div className="rounded-xl border border-glow-rose/30 bg-glow-rose/10 px-3.5 py-3 text-[13px] text-rose-200">
            {state.message}
          </div>
        )}

        <SubmitButton label="Buat akun" pendingLabel="Membuat akun…" />

        <p className="pt-1 text-center text-[11.5px] leading-relaxed text-white/30">
          Dengan membuat akun, kamu setuju halaman kenanganmu boleh dibagikan lewat tautan.
        </p>
      </form>
    </AuthShell>
  );
}
