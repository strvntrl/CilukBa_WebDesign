"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AppShell } from "./AppShell";

/**
 * Shared chrome for create/edit screens: heading, back link, main card and an
 * optional side panel with guidance.
 */
export function EditorShell({
  user,
  backHref,
  backLabel = "Kembali",
  eyebrow,
  title,
  description,
  children,
  aside,
  asideTitle = "Tips",
}) {
  return (
    <AppShell user={user}>
      <div className="container-page pb-16 pt-8 sm:pt-12">
        <Link
          href={backHref}
          className="group inline-flex items-center gap-2 text-[12.5px] font-medium text-white/45 transition-colors hover:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 transition-transform duration-300 group-hover:-translate-x-0.5">
            ←
          </span>
          {backLabel}
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="card p-6 sm:p-8"
          >
            {eyebrow && (
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-300/70">{eyebrow}</div>
            )}
            <h1 className="display-md mt-2 text-white">{title}</h1>
            {description && <p className="lede mt-2 max-w-lg text-[14px]">{description}</p>}
            <div className="mt-7">{children}</div>
          </motion.div>

          {aside && (
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 lg:sticky lg:top-24"
            >
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
                  {asideTitle}
                </div>
                <div className="mt-4 space-y-3.5">{aside}</div>
              </div>
            </motion.aside>
          )}
        </div>
      </div>
    </AppShell>
  );
}

export function Tip({ title, children }) {
  return (
    <div>
      <div className="text-[13px] font-semibold text-white/85">{title}</div>
      <p className="mt-1 text-[12.5px] leading-relaxed text-white/45">{children}</p>
    </div>
  );
}

export function FormActions({ pending, submitLabel = "Simpan", pendingLabel = "Menyimpan…", cancelHref, cancelLabel = "Batal" }) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
      {cancelHref && (
        <Link href={cancelHref} className="btn btn-ghost !py-3">
          {cancelLabel}
        </Link>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary shine !py-3">
        {pending ? (
          <>
            <svg viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            {pendingLabel}
          </>
        ) : (
          submitLabel
        )}
      </button>
    </div>
  );
}
