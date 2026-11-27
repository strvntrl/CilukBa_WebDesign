"use client";

import { motion } from "framer-motion";
import { useFormStatus } from "react-dom";

export function Field({ id, label, error, icon, hint, className = "", ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-white/72">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35">{icon}</span>}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          className={`field ${icon ? "!pl-11" : ""} ${error ? "field-error" : ""}`}
          {...props}
        />
      </div>
      {hint && !error && <p className="mt-1.5 text-[11.5px] text-white/30">{hint}</p>}
      {error && <p className="error-text">{Array.isArray(error) ? error[0] : error}</p>}
    </div>
  );
}

export function SubmitButton({ label, pendingLabel, className = "" }) {
  const { pending } = useFormStatus();
  return (
    <motion.button
      type="submit"
      disabled={pending}
      whileTap={{ scale: 0.985 }}
      className={`btn btn-primary shine w-full !py-3.5 ${className}`}
    >
      {pending ? (
        <>
          <Spinner />
          {pendingLabel ?? "Memproses…"}
        </>
      ) : (
        <>
          {label}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      )}
    </motion.button>
  );
}

export function Spinner() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
