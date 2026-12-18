import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/photos";

type Props = {
  photo: PhotoKey;
  sizes: string;
  /** Tailwind sizing for the frame, e.g. "aspect-[4/5]" */
  className?: string;
  caption?: string;
  /** Intentional crop: object-position plus zoom, so one photo can serve as several details. */
  position?: string;
  zoom?: number;
  reveal?: boolean;
  parallax?: boolean;
  /** Decorative duplicates should pass alt="" */
  alt?: string;
};

export function Figure({ photo, sizes, className = "aspect-[4/5]", caption, position = "50% 50%", zoom = 1, reveal = true, parallax = true, alt }: Props) {
  const p = photos[photo];
  return (
    <figure>
      <div data-wipe={reveal ? "" : undefined} className={`relative overflow-hidden bg-hairline ${className}`}>
        <div data-parallax={parallax ? "" : undefined} className={parallax ? "absolute inset-x-0 -inset-y-[7%]" : "absolute inset-0"}>
          <div className="absolute inset-0" style={zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: position } : undefined}>
            <Image src={p.src} alt={alt ?? p.alt} fill sizes={sizes} quality={68} placeholder="blur" className="object-cover" style={{ objectPosition: position }} />
          </div>
        </div>
      </div>
      {caption && <figcaption className="mt-4 text-[0.8125rem] text-ink/70">{caption}</figcaption>}
    </figure>
  );
}
