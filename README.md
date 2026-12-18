# Interior design studio website

Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS 3, GSAP, Lenis and Framer Motion.

## Before you publish

1. **Studio name:** change `name` at the top of `lib/site.ts`. The logo, monogram, page titles, WhatsApp messages, share image, browser icon and schema all update from it.
2. **Photographs:** every image is an AI-generated concept image, not a photo of a completed project. See [Photos](#photos).
3. **Projects:** the nine entries in `lib/site.ts` describe the placeholders and are tagged "concept" on the site. Replace them with real ones and set `concept: false`.
4. **Process and promises:** read through the services, process and FAQ text in `lib/site.ts` and change anything that doesn't match how the studio works.
5. **Website address:** set `NEXT_PUBLIC_SITE_URL`.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build and type check
npm start        # serve the production build
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import it. No settings need changing.
3. Under **Settings → Environment Variables** add `NEXT_PUBLIC_SITE_URL` with your address, for example `https://www.yourstudio.in` (no slash at the end).
4. Under **Settings → Domains** connect your domain.
5. Redeploy, because the variable is read at build time.
6. Submit `https://www.yourstudio.in/sitemap.xml` in Google Search Console.

Locally, copy `.env.example` to `.env.local`. If the variable is missing, Vercel's own production address is used.

## Apply an update zip

Updates come as a `site-update.zip` file. Save it in your Downloads folder, open a terminal in this project folder and run:

```bash
npm run update
```

The newest `site-update*.zip` in Downloads is applied automatically, and `npm install` runs if needed.

## Edit content

Everything written on the site is in `lib/site.ts`, apart from a few short headings that sit in the page files. In headlines, `*asterisks*` make words italic and `|` adds a line break on wider screens.

| To change | Edit |
| --- | --- |
| Name, phone, areas, menu | top of `lib/site.ts` |
| Home page text | `home` |
| Services, inclusions, FAQs, page titles | `services` |
| Portfolio | `projects` |
| Design process | `processSteps` |
| Studio page | `about` |
| Contact FAQs, property types | `contactFaqs`, `propertyTypes` |
| Colours and type sizes | `tailwind.config.ts` |

## Photos

Save your photograph over the matching file in `/photos`, keeping the file name, then update its `alt` text in `lib/photos.ts`. Cropping, AVIF/WebP, sizes and blur placeholders are automatic. Use JPGs about 2400px on the long edge.

To add a new photo, copy an `import` line and an entry in `lib/photos.ts`, then use its key in `lib/site.ts`.

### Sections that need real photography

| File | Shape | Used in |
| --- | --- | --- |
| `hero.jpg` | Landscape 16:9 | Home hero, Living Room service, Studio page, share image |
| `hero-portrait.jpg` | Portrait 2:3 | Home hero on phones |
| `living-detail.jpg` | Portrait 4:5 | Process 1, Living Room service, Studio page, closing banner |
| `kitchen.jpg`, `kitchen-detail.jpg` | Landscape, portrait | Kitchen service, portfolio, process 5, Studio page |
| `bedroom.jpg`, `bedroom-detail.jpg` | Landscape, portrait | Bedroom service, portfolio, process 6 |
| `tv-wall.jpg`, `shelf-detail.jpg` | Landscape, portrait | TV unit service, portfolio, Rohini section |
| `wardrobe.jpg`, `wardrobe-detail.jpg` | Landscape, portrait | Wardrobe service, portfolio, Studio page |
| `dining.jpg` | Landscape | Complete Home service, portfolio |
| `ceiling.jpg`, `pendant-detail.jpg` | Landscape, portrait | Ceiling service, portfolio |
| `study.jpg` | Landscape | Custom Furniture service, portfolio, process 3 |
| `passage.jpg` | Portrait | Home introduction, process 2, Contact, portfolio |
| `materials.jpg` | Landscape | Home introduction, process 4, Services |

If you have fewer photos, reuse one with a different crop: `<Figure photo="kitchen" position="70% 40%" zoom={1.4} … />`.

### Before and after

The slider is built but hidden. Add a pair to `beforeAfter` in `lib/site.ts` and it appears on the Projects page. Shoot both photos from the same spot.

### Empty categories

A project filter with no photos shows an invitation to ask on WhatsApp, so you can remove a category's projects safely.

## Enquiry form

On submit the form opens WhatsApp with the details filled in. The visitor still has to press send. To keep your own copy as well, create `app/api/enquiry/route.ts` and set `NEXT_PUBLIC_ENQUIRY_ENDPOINT=/api/enquiry`. Details are in `lib/enquiry.ts`.

## Left out on purpose

No street address, email, social links, awards, years, project counts, client names, ratings or testimonials were supplied, so none appear on the site or in the schema. Comments in `lib/site.ts` and `components/layout/Footer.tsx` mark where to add them.

## Structure

```
app/                 pages, sitemap, robots, share image, browser icon
components/layout    header, footer, preloader, contact bar
components/motion    smooth scroll and reveals, page curtain, cursor, magnetic buttons
components/sections  page sections, gallery, lightbox, form
components/ui        buttons, image frame, FAQs
lib/site.ts          business details and content
lib/photos.ts        photo library
```

Motion is added with attributes: `data-split` (line reveal), `data-fade`, `data-wipe` (image reveal) and `data-parallax`. All of it switches off when a visitor prefers reduced motion.

Two choices differ slightly from the brief. Bronze `#A8804F` is too pale for small text on linen under WCAG AA, so small text uses a darker shade, `bronze-deep`. `package.json` also overrides PostCSS to a patched version, because the copy bundled with Next.js 15 has a known security advisory.
