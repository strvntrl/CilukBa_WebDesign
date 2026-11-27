"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { signin } from "../../actions/auth";
import { AuthShell } from "@/components/auth/AuthShell";
import { Field, SubmitButton } from "@/components/ui/Field";

export default function SigninForm() {
  const [state, action] = useFormState(signin, undefined);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthShell
      eyebrow="Selamat datang kembali"
      title="Masuk ke CilukBa"
      subtitle="Lanjutkan dari tahun terakhir yang kamu tinggalkan."
      footer={
        <span className="text-white/45">
          Belum punya akun?{" "}
          <Link href="/signup" className="font-semibold text-brand-200 underline-offset-4 hover:text-white hover:underline">
            Buat sekarang — gratis
          </Link>
        </span>
      }
    >
      <form action={action} className="space-y-4">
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
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className="text-[13px] font-medium text-white/72">
              Password
            </label>
            <span className="text-[11.5px] text-white/30">min. 8 karakter</span>
          </div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              aria-invalid={Boolean(state?.errors?.password)}
              className={`field ${state?.errors?.password ? "field-error" : ""}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <AnimatePresence>
            {state?.errors?.password && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="error-text">
                {Array.isArray(state.errors.password) ? state.errors.password[0] : state.errors.password}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {state?.message && (
          <div className="rounded-xl border border-glow-rose/30 bg-glow-rose/10 px-3.5 py-3 text-[13px] text-rose-200">
            {state.message}
          </div>
        )}

        <SubmitButton label="Masuk" pendingLabel="Memeriksa…" />
      </form>
    </AuthShell>
  );
}

function Eye() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
      <path d="M2.5 12C3.7 9 7.1 6 12 6s8.3 3 9.5 6c-1.2 3-4.6 6-9.5 6s-8.3-3-9.5-6Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function EyeOff() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
      <path d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M6.7 6.8C4.6 8.2 3 10.4 2.5 12c1.2 3 4.6 6 9.5 6 1.7 0 3.2-.4 4.5-1.1M17.8 15.6c1.2-1 2-2.2 2.7-3.6-1.2-3-4.6-6-9.5-6-.7 0-1.4.1-2 .2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
