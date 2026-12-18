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
import office from "@/photos/office.jpg";
import pendantDetail from "@/photos/pendant-detail.jpg";
import shelfDetail from "@/photos/shelf-detail.jpg";
import study from "@/photos/study.jpg";
import tvWall from "@/photos/tv-wall.jpg";
import wardrobe from "@/photos/wardrobe.jpg";
import wardrobeDetail from "@/photos/wardrobe-detail.jpg";

/**
 * PHOTO LIBRARY
 * -------------
 * Every picture on the site comes from here. They are currently AI-generated
 * concept images, not photographs of completed projects.
 *
 * To use a real photograph: save it over the matching file in /photos (same file
 * name), then update its `alt` text below. To add a new one, copy an import line
 * and an entry. Size, blur placeholder, AVIF and WebP are handled automatically.
 */
export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  hero: { src: hero, alt: "Sunlit living room with a curved cream bouclé sofa, oak-panelled walls, a round travertine coffee table and a paper lantern pendant" },
  heroPortrait: { src: heroPortrait, alt: "Cream bouclé sofa and round travertine coffee table beneath a paper lantern pendant, against oak wall panels" },
  livingDetail: { src: livingDetail, alt: "Dark ceramic vase with olive branches on a round travertine table, beside a cream bouclé sofa" },
  kitchen: { src: kitchen, alt: "Modular kitchen with oak cabinets, white marble splashback, lit open shelves and a fluted oak island with three stools" },
  kitchenDetail: { src: kitchenDetail, alt: "Marble kitchen counter with a brass tap, wooden chopping boards and a lit oak shelf of ceramics" },
  bedroom: { src: bedroom, alt: "Bedroom with a channel-tufted cream headboard, walnut wall panels, a warm cove light and two bedside pendants" },
  bedroomDetail: { src: bedroomDetail, alt: "Floating walnut bedside table with a ceramic vase under a small cream pendant, beside a tufted headboard" },
  tvWall: { src: tvWall, alt: "Living room TV wall in white marble with fluted walnut, a floating console and lit walnut display shelves" },
  shelfDetail: { src: shelfDetail, alt: "Walnut shelves with concealed lighting, books, ceramic vases and brass accents" },
  wardrobe: { src: wardrobe, alt: "Walk-in dressing room with full-height oak shutters, brass handles, a lit open wardrobe and an upholstered bench" },
  wardrobeDetail: { src: wardrobeDetail, alt: "Lit oak wardrobe shelves with folded knitwear in olive and cream beside hanging linen shirts" },
  dining: { src: dining, alt: "Dining room with an oval stone table, walnut chairs, walnut wall panels and a brass globe chandelier" },
  ceiling: { src: ceiling, alt: "False ceiling with a recessed walnut slat panel, warm cove lighting and a linear brass chandelier over a dining table" },
  pendantDetail: { src: pendantDetail, alt: "Brass chandelier with opal glass globes beneath a walnut slat ceiling with a warm cove light" },
  office: { src: office, alt: "Bright study with a travertine desk, bouclé chairs and lit oak shelving beside a tall window" },
  study: { src: study, alt: "Home office with a walnut desk, brass lamp and a full wall of lit oak shelving" },
  arch: { src: arch, alt: "Sunlit plaster archway leading to a passage with a dark vase of olive branches on a stone ledge" },
  materials: { src: materials, alt: "Material samples laid out together: travertine, white marble, walnut, oak, brass rods, bouclé, olive linen and an olive sprig" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
