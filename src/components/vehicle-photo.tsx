import Image from "next/image";
import { VehicleArt } from "./vehicle-art";
import { photoSrc } from "@/lib/photos";
import type { CategoryId } from "@/lib/data";

/** Listing photo (self-hosted, freely licensed) with the SVG illustration as a fallback. */
export function VehiclePhoto({
  id,
  category,
  color,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  preload = false,
}: {
  id?: string;
  category: CategoryId;
  color: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  const src = id ? photoSrc(id) : null;
  if (!src) return <VehicleArt category={category} color={color} className={className} label={alt} />;
  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
    </div>
  );
}
