import type { PhotoKey } from "./photos";

/**
 * ALL BUSINESS DATA AND CONTENT LIVES IN THIS FILE.
 * Change the studio name once, here, and it updates everywhere: logo, monogram,
 * page titles, WhatsApp messages, share image, browser icon and schema.
 */
export const site = {
  name: "Delhi interior Designer", // TODO: replace with the registered studio name
  industry: "Interior Design & Home Interiors",
  locality: "Rohini",
  region: "Delhi",
  country: "IN",
  base: "Based in Rohini, Delhi",
  serving: "Serving Delhi & NCR",
  phone: { display: "+91 95201 09202", tel: "+919520109202", wa: "919520109202" },
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),

  // Not supplied yet. Add real values and wire them into components/layout/Footer.tsx
  // and lib/schema.ts ("sameAs", "email"). Please do not add invented ones.
  // email: "",
  // social: { instagram: "", houzz: "" },
} as const;

/** One or two initials, derived from the name. */
export const monogram = site.name
  .replace(/[^\p{L}\p{N} ]/gu, "")
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((w) => w[0]!.toUpperCase())
  .join("");

export const wa = (message: string) => `https://wa.me/${site.phone.wa}?text=${encodeURIComponent(message)}`;
export const messages = {
  general: "Hello, I'd like to book a free design consultation for my home.",
  service: (name: string) => `Hello, I'd like a free consultation about ${name}.`,
  project: (title: string) => `Hello, I saw "${title}" on your website and I'd like something similar for my home.`,
};

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
] as const;

export const cta = { primary: "Book a Free Design Consultation", secondary: "View Our Work" } as const;

export const areas = [
  "Rohini", "Pitampura", "Shalimar Bagh", "Prashant Vihar", "Paschim Vihar", "Model Town",
  "Delhi", "Noida", "Greater Noida", "Ghaziabad", "Gurugram", "Faridabad",
] as const;

/* ------------------------------------------------------------------ home */

// In headlines, *asterisks* mark italic words and | marks a line break on wider screens.
export const home = {
  hero: {
    title: "Interiors Designed|*Around the Way*|You Live.",
    sub: "A Rohini-based interior design studio creating warm, timeless homes across Delhi & NCR.",
    label: "Rohini, Delhi — Serving Delhi NCR",
  },
  intro: {
    statement: "We design homes that feel *quietly extraordinary*: calm in the morning, generous in the evening, and easy to live in on every day between.",
    body: [
      "A good interior starts long before colours and cushions. It starts with where the light falls at four o'clock, how many people cook at once, and where the school bags land.",
      "We listen for those details first. Then we draw a home around them, in honest materials that look better with use.",
    ],
  },
  philosophy: [
    { word: "Light.", line: "We plan daylight first, then layer lamps, coves and shelf lighting so each room has an evening as well as a morning." },
    { word: "Proportion.", line: "A sofa ten centimetres too deep can spoil a room. We draw everything to scale before anything is built." },
    { word: "Material.", line: "Wood, stone, linen, brass. A few good materials, repeated with care, hold a home together." },
  ],
  why: [
    { title: "Personalised Design", text: "Your routines, your family and your taste set the brief. Nothing is lifted from a catalogue." },
    { title: "Premium Materials", text: "We help you spend where your hand and eye land every day, and save where they don't." },
    { title: "Functional Modern Design", text: "Drawers that open fully, switches where you reach for them, surfaces that wipe clean." },
    { title: "Attention to Detail", text: "Shadow gaps, grain direction, the line where two materials meet. Small things, decided early." },
    { title: "Thoughtful Space Planning", text: "We settle movement, storage and seating on paper, so a compact home can feel unhurried." },
    { title: "Dedicated Support", text: "You have someone to call from the first conversation through to handover." },
  ],
  local: {
    title: "Your Interior Designer *in Rohini*",
    body: "Homes here come in a few familiar shapes, and each asks for something different. Being based in Rohini means we can visit easily, measure properly and design for the home you actually have.",
    homes: [
      { type: "Builder floors", text: "Often long and narrow, with light at the front and back. We keep the middle open and use pale finishes, mirrors and layered lighting to carry brightness through." },
      { type: "DDA flats", text: "Sensible layouts with little built-in storage. Full-height wardrobes, lofts and beds with drawers win back space without crowding the room." },
      { type: "Independent houses", text: "More rooms, more generations, more stairs. We set one palette for the whole house, then give each floor its own character." },
      { type: "Compact kitchens", text: "Tall units, corner pull-outs and a clear run between hob, sink and fridge make a small kitchen work like a larger one." },
    ],
  },
  finalCta: { title: "Let's Design *Your Home.*", text: "Tell us about your space. The first design consultation is free." },
} as const;

export const processSteps: { title: string; text: string; photo: PhotoKey }[] = [
  { title: "Consultation", text: "We talk about how you live, what isn't working and what you'd like to spend. It's free, and there is no obligation.", photo: "livingDetail" },
  { title: "Space Planning", text: "We measure the home and draw the layout to scale: furniture, storage, doors, sockets and the paths between them.", photo: "arch" },
  { title: "Design & 3D Visualisation", text: "You see your rooms in 3D, in their real proportions, and change your mind while changes are still easy.", photo: "study" },
  { title: "Material Selection", text: "Laminates, veneers, stone, fabric and hardware, compared side by side in your hand and in your light.", photo: "materials" },
  { title: "Execution", text: "Carpentry, electrical, ceiling and finishing work, coordinated in the right order and checked against the drawings.", photo: "kitchenDetail" },
  { title: "Handover", text: "We walk through each room together, note anything that needs attention, and hand over a home that's ready to live in.", photo: "bedroomDetail" },
];

/* -------------------------------------------------------------- services */

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  title: string; // headline on the service page, *italic* allowed
  short: string;
  description: string[];
  included: string[];
  suitable: { home: string; note: string }[];
  faqs: Faq[];
  photo: PhotoKey;
  detail: PhotoKey;
  seo: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "modular-kitchen-design",
    name: "Modular Kitchen Design",
    title: "Kitchens that keep up *with the cooking*",
    short: "Planned around how you cook, with storage that reaches every corner.",
    description: [
      "An Indian kitchen works hard. It has to handle tempering and steam, steel dabbas and a mixer that comes out twice a day. We plan the layout first, then the finishes.",
      "Every drawer has a purpose before it has a colour. The result is a kitchen that looks calm because everything in it has a place.",
    ],
    included: ["Layout planning: L, U, parallel, straight or island", "Tall units, corner pull-outs and drawer organisers", "Countertop and splashback selection", "Chimney, hob, sink and appliance positions", "Task lighting under shelves and wall units", "Shutter finishes: laminate, acrylic, veneer or PU"],
    suitable: [
      { home: "Apartment", note: "Compact L or parallel layouts that use the full wall height." },
      { home: "Builder floor", note: "Kitchens that open to the dining area, with a service balcony for wet work." },
      { home: "Villa", note: "An island for gathering, with a separate utility or second kitchen." },
    ],
    faqs: [
      { q: "Which layout is best for a small kitchen?", a: "A parallel or L-shaped layout usually works best, because the hob, sink and fridge stay within a few steps of each other. We measure your space before recommending one." },
      { q: "Which finish is easiest to maintain?", a: "Matte and textured laminates are forgiving with fingerprints and daily wiping. Acrylic and PU give a smoother look and need slightly gentler cleaning. We'll show you samples of each." },
      { q: "Can you redesign my kitchen without moving the plumbing?", a: "Often, yes. If the sink and drain points are in sensible positions, we can plan new cabinets, counters and lighting around them." },
    ],
    photo: "kitchen", detail: "kitchenDetail",
    seo: { title: "Modular Kitchen Designer in Rohini, Delhi", description: "Modular kitchen design in Rohini and across Delhi NCR, planned around how you cook. Smart storage and durable finishes. Book a free design consultation." },
  },
  {
    slug: "living-room-interiors",
    name: "Living Room Interiors",
    title: "A room for guests *and for Tuesdays*",
    short: "Seating, light and proportion for a room that's used every day.",
    description: [
      "The living room is where a home introduces itself. It's also where someone naps on a Sunday, so it has to be good at both.",
      "We begin with seating and sightlines, then bring in texture, lighting and a few well-chosen pieces. Nothing is there only to fill a corner.",
    ],
    included: ["Furniture layout and seating plan", "Wall panelling, texture and paint palette", "Curtains, rugs and upholstery selection", "Ambient, accent and reading light", "Display shelving and concealed storage", "Art placement and finishing details"],
    suitable: [
      { home: "Apartment", note: "Living and dining in one space, zoned with rugs and light." },
      { home: "Builder floor", note: "Long rooms broken into comfortable, usable areas." },
      { home: "Villa", note: "Formal and family lounges that clearly belong together." },
    ],
    faqs: [
      { q: "How can a small living room look bigger?", a: "Keep furniture low and slightly off the wall, use one continuous floor finish, hang curtains close to the ceiling and light the corners. Fewer, larger pieces usually look better than many small ones." },
      { q: "Can I keep some of my existing furniture?", a: "Yes. We're happy to design around pieces you love, and re-upholstering is often a good way to bring an older sofa into a new room." },
      { q: "Do you help choose curtains and rugs?", a: "Yes. Soft furnishings are part of the design, because they change how a room sounds and feels as much as how it looks." },
    ],
    photo: "hero", detail: "livingDetail",
    seo: { title: "Living Room Interior Designer in Rohini & Delhi", description: "Warm, well-proportioned living room interiors in Rohini, North Delhi and NCR. Layout, lighting, panelling and furnishings. Book a free consultation." },
  },
  {
    slug: "bedroom-interior-design",
    name: "Bedroom Interior Design",
    title: "The quietest room *in the house*",
    short: "Soft light, calm walls and enough storage to keep surfaces clear.",
    description: [
      "A bedroom should ask nothing of you. We keep the palette close, the lighting low and the clutter behind doors.",
      "The details do the work: a switch you can reach from the pillow, a headboard that's good to lean on, and curtains that really do keep the morning out.",
    ],
    included: ["Bed wall, headboard and panelling design", "Wardrobe planning within the room", "Bedside, cove and reading lights on separate switches", "Blackout and sheer curtain layers", "Dressing or study corner", "Children's and parents' room planning"],
    suitable: [
      { home: "Apartment", note: "Beds with storage and wardrobes that reach the ceiling." },
      { home: "Builder floor", note: "Main bedrooms with a small dressing area before the bathroom." },
      { home: "Villa", note: "Suites with a lounge chair, walk-in wardrobe and terrace light." },
    ],
    faqs: [
      { q: "What colours work best in a bedroom?", a: "Muted, warm tones such as linen, clay, soft olive and natural wood tend to feel restful in both daylight and lamplight. We test colours on your own wall before deciding." },
      { q: "Can you fit a wardrobe and a study table in one bedroom?", a: "Usually. We often build the desk into the wardrobe run, so the two read as one piece of furniture." },
      { q: "Do you design children's rooms?", a: "Yes. We plan them to change over time, with furniture that still makes sense a few years later." },
    ],
    photo: "bedroom", detail: "bedroomDetail",
    seo: { title: "Bedroom Interior Design in Rohini & North Delhi", description: "Calm, storage-smart bedroom interior design for flats, builder floors and villas in Rohini, North Delhi and NCR. Book a free design consultation." },
  },
  {
    slug: "complete-home-interiors",
    name: "Complete Home Interiors",
    title: "One home, *one conversation*",
    short: "Every room designed together, from bare walls to handover.",
    description: [
      "When rooms are designed one at a time, a home can end up feeling like several. We plan the whole house as a single idea, then give each room its own mood within it.",
      "One set of drawings and one palette guide the work from the entrance to the last bedroom.",
    ],
    included: ["Whole-home layout and furniture plan", "Shared palette of wood, stone, fabric and metal", "3D visualisation of key rooms", "Kitchen, wardrobes and built-in furniture", "Ceiling, lighting and electrical layout", "Coordination of work through to handover"],
    suitable: [
      { home: "Apartment", note: "New possession flats that need everything, in the right order." },
      { home: "Builder floor", note: "Full floors planned so light travels from front to back." },
      { home: "Villa", note: "Several floors and generations, tied together by one palette." },
    ],
    faqs: [
      { q: "How long does a complete home take?", a: "It depends on the size of the home, how much civil work is involved and the materials you choose. We give you a stage-by-stage schedule once the design is agreed." },
      { q: "Can we live at home during the work?", a: "For a single room, often yes. For a complete home it's usually more comfortable, and quicker, to stay elsewhere during carpentry and painting." },
      { q: "When should I bring in a designer?", a: "As early as you can, ideally before electrical and plumbing points are fixed. It costs far less to move a socket on a drawing than on a finished wall." },
    ],
    photo: "dining", detail: "arch",
    seo: { title: "Complete Home Interior Designer in Delhi NCR", description: "Complete home interiors in Delhi NCR from a Rohini-based studio: planning, 3D visualisation, materials and execution. Book a free design consultation." },
  },
  {
    slug: "tv-unit-wall-design",
    name: "TV Unit & Wall Design",
    title: "A wall worth looking at, *screen on or off*",
    short: "Stone, fluted wood and hidden wiring, balanced around the screen.",
    description: [
      "The TV wall is usually the largest surface in the room, so we treat it as architecture. The screen becomes one element in a composition.",
      "Wiring, set-top boxes and speakers are planned in from the start, which is why you don't see them at the end.",
    ],
    included: ["Wall composition in stone, veneer, fluted or painted panels", "Floating or floor-standing console", "Concealed wiring and device storage", "Screen height and viewing distance", "Backlighting and shelf lighting", "Display niches and pooja or bar integration"],
    suitable: [
      { home: "Apartment", note: "Slim consoles that keep the floor clear and the room wide." },
      { home: "Builder floor", note: "A full-length wall that links living and dining." },
      { home: "Villa", note: "Double-height or media-room walls at full scale." },
    ],
    faqs: [
      { q: "How high should the TV be mounted?", a: "The centre of the screen should sit close to eye level when you're seated. We set the exact height from your sofa and viewing distance." },
      { q: "Can wires be hidden on an existing wall?", a: "Yes. A shallow panel over the wall gives enough depth to conceal cables, usually without chasing into the masonry." },
      { q: "Is real stone necessary?", a: "No. Large-format porcelain, stone veneer and good laminates can achieve a similar look with less weight. We'll show you the difference side by side." },
    ],
    photo: "tvWall", detail: "shelfDetail",
    seo: { title: "TV Unit & Feature Wall Design in Rohini, Delhi", description: "Custom TV unit and wall design in stone, fluted wood and veneer, with concealed wiring. For homes in Rohini, Delhi and NCR. Free design consultation." },
  },
  {
    slug: "false-ceiling-lighting",
    name: "False Ceiling & Lighting",
    title: "Light you feel *before you see it*",
    short: "Coves, slats and layered light that change a room after sunset.",
    description: [
      "A good ceiling is mostly about light. We use it to hide what should be hidden and to wash the walls in a warm, even glow.",
      "Where height is limited, we hold back. A slim perimeter cove can do more for a room than a heavy drop across the whole ceiling.",
    ],
    included: ["Ceiling design in gypsum, POP or wood slats", "Cove, spot, pendant and profile lighting", "Colour temperature and dimming plan", "Coordination with AC, fans and curtain pelmets", "Switch and circuit layout", "Decorative fixture selection"],
    suitable: [
      { home: "Apartment", note: "Slim perimeter coves that protect ceiling height." },
      { home: "Builder floor", note: "Layered lighting for rooms with less daylight." },
      { home: "Villa", note: "Statement ceilings for dining rooms and double-height lounges." },
    ],
    faqs: [
      { q: "Will a false ceiling make my room feel low?", a: "Not if it's planned well. We often keep the centre at full height and drop only the edges, which can make a ceiling feel taller." },
      { q: "Warm or cool light for a home?", a: "Warm white suits living rooms and bedrooms. Kitchens, study desks and dressing mirrors benefit from something a little more neutral." },
      { q: "Can I still have a ceiling fan?", a: "Yes. We plan fan points, lights and AC together, so they line up and don't cast moving shadows." },
    ],
    photo: "ceiling", detail: "pendantDetail",
    seo: { title: "False Ceiling & Lighting Design in Rohini, Delhi", description: "False ceiling and lighting design for homes in Rohini, Delhi and NCR: cove lighting, wood slats, pendants and dimming. Book a free design consultation." },
  },
  {
    slug: "wardrobe-storage-solutions",
    name: "Wardrobe & Storage Solutions",
    title: "Room for everything, *on show or not*",
    short: "Wardrobes measured to your clothes, from saris to suitcases.",
    description: [
      "Before we draw a wardrobe, we ask what goes in it. Saris need different shelves from suits, and winter quilts need somewhere to spend the summer.",
      "Full-height shutters keep the room calm. Inside, everything is measured to what you own.",
    ],
    included: ["Sliding, hinged and walk-in wardrobes", "Internal layout for hanging, folding and accessories", "Lofts for luggage and seasonal storage", "Integrated sensor lighting", "Dressing mirror and vanity", "Shoe, utility and under-bed storage"],
    suitable: [
      { home: "Apartment", note: "Sliding shutters where there's no space to swing a door." },
      { home: "Builder floor", note: "Wall-to-wall units that square off uneven corners." },
      { home: "Villa", note: "Walk-in wardrobes with an island or bench." },
    ],
    faqs: [
      { q: "Sliding or hinged wardrobe doors?", a: "Sliding doors save floor space in tight rooms. Hinged doors let you see the whole wardrobe at once and allow storage on the inside of the door. We choose according to the clearance around your bed." },
      { q: "How deep should a wardrobe be?", a: "About 24 inches is standard for hanging clothes on a side-facing rail. Sliding wardrobes need a little more to make room for the tracks." },
      { q: "Can you work around a beam or column?", a: "Yes. Beams and columns are common in Delhi homes, and we usually build them into the unit so the front stays flush." },
    ],
    photo: "wardrobe", detail: "wardrobeDetail",
    seo: { title: "Wardrobe & Storage Design in Rohini, North Delhi", description: "Custom wardrobes, walk-ins and storage design for homes in Rohini, North Delhi and NCR, measured to what you own. Book a free design consultation." },
  },
  {
    slug: "space-planning-custom-furniture",
    name: "Space Planning & Custom Furniture",
    title: "Made to measure, *made to stay*",
    short: "Layouts that breathe, and furniture drawn for one particular room.",
    description: [
      "Ready-made furniture is sized for an average room. Very few rooms are average, so we draw pieces for yours.",
      "It begins with a scaled plan: how you move, where you pause, what you need within reach. The furniture follows from that.",
    ],
    included: ["Measured drawings and furniture layouts", "Custom sofas, beds, desks and dining tables", "Study and work-from-home corners", "Built-in seating with storage", "Pooja units, consoles and bar cabinets", "Fabric, veneer and hardware selection"],
    suitable: [
      { home: "Apartment", note: "Pieces that do two jobs without looking like it." },
      { home: "Builder floor", note: "Furniture scaled to narrow rooms and staircases." },
      { home: "Villa", note: "Large pieces made for rooms that swallow standard sizes." },
    ],
    faqs: [
      { q: "Is custom furniture worth it for a small flat?", a: "Often more so than in a large one. A desk or bench made to the centimetre can free up space that a standard piece would waste." },
      { q: "Can I get only a layout plan?", a: "Tell us what you need when we speak. Some homes only need the planning sorted out, and we'll say so if that's the case." },
      { q: "Can you match furniture I already own?", a: "Yes. We can match wood tone, proportion and detailing so new pieces sit comfortably beside old ones." },
    ],
    photo: "study", detail: "materials",
    seo: { title: "Space Planning & Custom Furniture in Delhi NCR", description: "Space planning and made-to-measure furniture for homes in Rohini, Delhi and NCR: desks, beds, seating and storage. Book a free design consultation." },
  },
];

/* -------------------------------------------------------------- projects */

export const categories = ["Kitchen", "Living Room", "Bedroom", "Complete Home", "Wardrobe", "Ceiling & Lighting"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  summary: string; // about two lines
  details: string;
  materials: string[];
  photos: PhotoKey[]; // first one is the cover
  /** true = shows a small "Concept" tag. Set to false once the photos are of a real, completed home. */
  concept: boolean;
  featured?: boolean;
};

/**
 * PLACEHOLDER PORTFOLIO. No client projects were supplied, so these entries describe
 * the placeholder images only and are tagged "Concept" on the site. Replace them with
 * real projects. An empty category shows an invitation instead of an empty grid.
 */
export const projects: Project[] = [
  { slug: "oak-stone-kitchen", title: "Oak & Stone Kitchen", category: "Kitchen", featured: true, concept: true,
    summary: "Vertical-grain oak, a veined stone splashback and an island made for standing around. Storage runs to the ceiling, out of sight.",
    details: "A straight run of cabinets keeps cooking on one wall, while the fluted island gives the family somewhere to gather without getting in the way.",
    materials: ["Oak veneer", "Veined stone", "Brushed brass", "Plaster hood"], photos: ["kitchen", "kitchenDetail"] },
  { slug: "afternoon-living-room", title: "The Afternoon Room", category: "Living Room", featured: true, concept: true,
    summary: "A living room planned around west light. Sheer curtains soften it, and the oak wall holds on to the warmth after sunset.",
    details: "Low seating keeps the sightlines open. Round tables ease movement through the room, and a single paper pendant marks the centre.",
    materials: ["Bouclé", "Travertine", "Oak panelling", "Linen sheers"], photos: ["hero", "livingDetail"] },
  { slug: "walnut-bedroom", title: "Walnut Bedroom", category: "Bedroom", featured: true, concept: true,
    summary: "A channelled headboard against half-height walnut, with one line of light above. The rest of the room stays quiet.",
    details: "Bedside pendants free up the tables and sit on their own switches. The panelling stops at shoulder height, so the plaster above keeps the room light.",
    materials: ["Walnut veneer", "Textured linen", "Ceramic pendants", "Wool rug"], photos: ["bedroom", "bedroomDetail"] },
  { slug: "slatted-ceiling", title: "Slatted Ceiling, Soft Cove", category: "Ceiling & Lighting", featured: true, concept: true,
    summary: "A walnut raft floats inside a warm cove, drawing the eye to the table below. The edges drop; the centre keeps its height.",
    details: "Three layers of light on separate circuits: a concealed cove for evenings, spots for the wall and a globe chandelier for dinner.",
    materials: ["Walnut slats", "Gypsum cove", "Opal glass", "Brass"], photos: ["ceiling", "pendantDetail"] },
  { slug: "oak-walk-in", title: "Oak Walk-in Wardrobe", category: "Wardrobe", featured: true, concept: true,
    summary: "Full-height shutters on either side and one open wall at the end, lit like a small gallery for the things worn most often.",
    details: "Daily clothes hang at eye level. Seasonal storage sits above, and drawers below take everything that folds.",
    materials: ["Oak veneer", "Brass pulls", "Integrated LED", "Bouclé bench"], photos: ["wardrobe", "wardrobeDetail"] },
  { slug: "stone-tv-wall", title: "Stone & Walnut TV Wall", category: "Living Room", concept: true,
    summary: "The screen sits within a veined stone panel, so the wall still holds the room when the television is off.",
    details: "A floating console hides the wiring and devices. Fluted walnut on one side and lit shelves on the other balance the composition.",
    materials: ["Veined stone", "Fluted walnut", "Concealed LED"], photos: ["tvWall", "shelfDetail"] },
  { slug: "dining-for-six", title: "Dining for Six", category: "Complete Home", concept: true,
    summary: "An oval stone table, walnut walls and low, warm light. A room that encourages people to stay a little longer.",
    details: "The oval top removes hard corners from a walking route, and the stone ledge behind doubles as a serving surface.",
    materials: ["Marble", "Walnut panelling", "Travertine ledge"], photos: ["dining"] },
  { slug: "working-library", title: "The Working Library", category: "Complete Home", concept: true,
    summary: "A wall of lit oak shelving behind a desk drawn for the room. Books above, paperwork below, nothing left on the floor.",
    details: "Closed cabinets at the base hide printers and files. The desk faces into the room, with daylight from the side to avoid glare.",
    materials: ["Oak", "Walnut", "Shelf lighting"], photos: ["study", "office"] },
  { slug: "plaster-arch", title: "The Plaster Arch", category: "Complete Home", concept: true,
    summary: "A passage treated as a room in its own right: one arch, one ledge, and daylight arriving from the side.",
    details: "The thickened opening frames the view from the entrance and gives a narrow plan a sense of arrival.",
    materials: ["Lime plaster", "Travertine", "Ceramic"], photos: ["arch", "materials"] },
];

/**
 * BEFORE / AFTER. Leave empty and the section stays hidden.
 * Add entries once you have a matching pair, shot from the same position:
 * { title: "Kitchen, Rohini", before: "kitchenBefore", after: "kitchenAfter" }
 */
export const beforeAfter: { title: string; before: PhotoKey; after: PhotoKey }[] = [];

/**
 * TESTIMONIALS: none supplied, so none are shown. When you have genuine, approved
 * client quotes, add them here and render them after <WhyUs /> in app/page.tsx.
 */

/* ----------------------------------------------------------------- about */

export const about = {
  title: "A studio that begins *by listening*",
  intro: "We are an interior design studio based in Rohini, working on homes across Delhi and the NCR.",
  story: [
    "Most people don't come to us with a style in mind. They come with a feeling: the house is too dark, the kitchen is always crowded, nobody uses the front room. That's a good place to start.",
    "We ask a lot of questions, measure carefully and sketch early. Trends can be fun to look at, but a home has to outlast them, so we lean on proportion, natural light and materials that age with grace.",
    "The finished rooms tend to be quiet. We like it that way. It leaves space for the people who live there.",
  ],
  quote: "A home should not ask to be *admired*. It should make you want to sit down.",
  vision: "Homes across Delhi NCR that feel personal, calm and built to last, whatever their size.",
  mission: "To bring careful planning, honest materials and clear communication to every home we work on, from a single kitchen to a complete house.",
  principles: [
    { title: "Listen before drawing", text: "We start with your day, not a mood board. Who wakes first, who cooks, who works from home." },
    { title: "Draw before building", text: "Decisions are cheaper on paper. Layouts, elevations and 3D views come before any carpentry." },
    { title: "Edit before adding", text: "When a room feels unfinished, we first look at what could be taken away." },
    { title: "Stay until it's right", text: "We walk through the finished home with you, room by room, and note what still needs attention." },
  ],
} as const;

/* --------------------------------------------------------------- contact */

export const propertyTypes = ["Apartment / Flat", "Builder Floor", "Independent House", "Villa / Farmhouse", "Office", "Other"] as const;
// Free-text, so no price bands are implied on the studio's behalf.
export const contactFaqs: Faq[] = [
  { q: "What happens in the free design consultation?", a: "We talk through your home, how you use it, what you'd like to change and the budget you have in mind. If it helps, share a floor plan or a few photos on WhatsApp beforehand. There is no obligation to go ahead." },
  { q: "How long does an interior project take?", a: "It depends on the scope. A single room is quicker than a kitchen, and a kitchen is quicker than a complete home. Material choices and any civil work also affect the schedule, so we share a stage-by-stage plan once the design is agreed." },
  { q: "Which areas do you serve?", a: "We're based in Rohini and work across North and North-West Delhi, including Pitampura, Shalimar Bagh, Prashant Vihar, Paschim Vihar and Model Town. We also take on homes across the rest of Delhi, Noida, Greater Noida, Ghaziabad, Gurugram and Faridabad." },
  { q: "How do I choose the best interior designer in Rohini, Delhi?", a: "Look for someone who asks about your routine before showing you designs, puts drawings and materials in writing, and explains the process clearly. Meet two or three studios and choose the one that listens. We're glad to be one of them." },
  { q: "Can I hire you for just one room?", a: "Yes. A kitchen, a bedroom or a single wall can be a good place to start." },
];
