import type { StaticImageData } from "next/image";
import arch from "@/photos/passage.jpg";
import bedroom from "@/photos/bedroom.jpg";
import bedroomDetail from "@/photos/bedroom-detail.jpg";
import ceiling from "@/photos/ceiling.jpg";
import dining from "@/photos/dining.jpg";
import hero from "@/photos/hero.jpg";
import heroPortrait from "@/photos/hero-portrait.jpg";
import kitchen from "@/photos/kitchen.jpg";
import kitchenDetail from "@/photos/kitchen-detail.jpg";
import livingDetail from "@/photos/living-detail.jpg";
import materials from "@/photos/materials.jpg";
import pendantDetail from "@/photos/pendant-detail.jpg";
import shelfDetail from "@/photos/shelf-detail.jpg";
import study from "@/photos/study.jpg";
import tvWall from "@/photos/tv-wall.jpg";
import wardrobe from "@/photos/wardrobe.jpg";
import wardrobeDetail from "@/photos/wardrobe-detail.jpg";

/**
 * PHOTO LIBRARY
 * -------------
 * Every picture on the site comes from here. All of them are currently original
 * computer-generated PLACEHOLDERS, not real projects.
 *
 * To use a real photograph: save it over the matching file in /photos (same file
 * name), then update its `alt` text below. To add a new one, copy an import line
 * and an entry. Size, blur placeholder, AVIF and WebP are handled automatically.
 */
export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  hero: { src: hero, alt: "Living room with a cream bouclé sofa, oak-panelled wall and late-afternoon light through sheer curtains" },
  heroPortrait: { src: heroPortrait, alt: "Living room with a cream sofa, round stone table and a large paper pendant light" },
  livingDetail: { src: livingDetail, alt: "Dark ceramic vase with olive branches on a round travertine coffee table" },
  kitchen: { src: kitchen, alt: "Modular kitchen with oak cabinets, veined stone splashback and a fluted island with three stools" },
  kitchenDetail: { src: kitchenDetail, alt: "Kitchen counter with veined stone, a brass tap and a lit oak shelf of ceramics" },
  bedroom: { src: bedroom, alt: "Bedroom with a channelled fabric headboard, walnut panelling and a line of warm light above it" },
  bedroomDetail: { src: bedroomDetail, alt: "Floating walnut bedside table under a small ceramic pendant light" },
  tvWall: { src: tvWall, alt: "TV wall in veined stone with a floating walnut console, fluted panel and lit display shelves" },
  shelfDetail: { src: shelfDetail, alt: "Walnut shelves with concealed lighting, books and ceramic vessels" },
  wardrobe: { src: wardrobe, alt: "Walk-in wardrobe with full-height oak shutters, lit open shelves and an upholstered bench" },
  wardrobeDetail: { src: wardrobeDetail, alt: "Lit oak wardrobe shelves with folded linen beside hanging clothes" },
  dining: { src: dining, alt: "Dining room with an oval stone table, walnut chairs and a globe chandelier" },
  ceiling: { src: ceiling, alt: "False ceiling with a walnut slat panel and concealed cove lighting above a dining table" },
  pendantDetail: { src: pendantDetail, alt: "Brass chandelier with opal glass globes below a slatted walnut ceiling" },
  study: { src: study, alt: "Study with a custom walnut desk in front of a full wall of lit oak shelving" },
  arch: { src: arch, alt: "View through a plaster archway to a stone ledge with a dark vase in soft daylight" },
  materials: { src: materials, alt: "Material samples laid out together: travertine, veined marble, walnut, oak, brass, bouclé and linen" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
