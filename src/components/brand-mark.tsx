import { brand } from "@/lib/brand";

/** The mark: a wheel that has been checked — the tick leaves the rim like a road. */
export function Mark({ className = "size-8", tile = true }: { className?: string; tile?: boolean }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden>
      {tile && <rect width="512" height="512" fill={brand.colors.tea} />}
      <circle cx="236" cy="282" r="132" fill="none" stroke={tile ? "#f8f5ee" : "currentColor"} strokeWidth="52" />
      {tile && (
        <path d="M150 282 L222 352 L408 128" fill="none" stroke={brand.colors.tea} strokeWidth="104" strokeLinecap="round" strokeLinejoin="round" />
      )}
      <path d="M150 282 L222 352 L408 128" fill="none" stroke={tile ? brand.colors.marigold : "currentColor"} strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <Mark className="size-8 shrink-0" />
      <span lang="en" className={`text-lg leading-none ${dark ? "text-white" : "text-brand-950"}`}>
        <span className="font-semibold">{brand.name}</span>
      </span>
    </span>
  );
}
