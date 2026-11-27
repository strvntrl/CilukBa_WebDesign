import Link from "next/link";

export function LogoMark({ size = 36, className = "", glow = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden
      style={glow ? { filter: "drop-shadow(0 6px 18px rgba(139,92,246,0.55))" } : undefined}
    >
      <defs>
        <linearGradient id="cb-g1" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D3BCFF" />
          <stop offset="0.45" stopColor="#9C6BFF" />
          <stop offset="1" stopColor="#5A22BE" />
        </linearGradient>
        <linearGradient id="cb-g2" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="cb-g3" cx="0.35" cy="0.3" r="0.8">
          <stop stopColor="#FB7185" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#F5B36B" stopOpacity="0.35" />
          <stop offset="1" stopColor="#F5B36B" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* aperture ring */}
      <rect x="2.5" y="2.5" width="43" height="43" rx="14" fill="url(#cb-g1)" />
      <rect x="2.5" y="2.5" width="43" height="43" rx="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
      {/* blades */}
      <g stroke="url(#cb-g2)" strokeWidth="2.6" strokeLinecap="round" opacity="0.92">
        <path d="M24 13.5 L31.5 20.5" />
        <path d="M34.5 24 L27.5 31.5" />
        <path d="M13.5 24 L20.5 16.5" />
        <path d="M24 34.5 L16.5 27.5" />
      </g>
      <circle cx="24" cy="24" r="6.6" fill="url(#cb-g3)" />
      <circle cx="24" cy="24" r="3" fill="#fff" fillOpacity="0.9" />
    </svg>
  );
}

export function Logo({ href = "/", compact = false, label = "CilukBa" }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5" aria-label={`${label} — kembali ke beranda`}>
      <span className="transition-transform duration-500 ease-smooth group-hover:rotate-[-8deg] group-hover:scale-105">
        <LogoMark size={compact ? 30 : 36} />
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight text-white sm:text-lg">
        Ciluk<span className="text-brand-300">Ba</span>
      </span>
    </Link>
  );
}
