export type ArchiveCategory =
  | "rivers"
  | "landscapes"
  | "wildlife"
  | "culture"
  | "architecture"
  | "experiences";

export interface ChitwanPlate {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
  category: ArchiveCategory;
  credit: string;
  license: string;
}

export const NAV_LINKS = [
  { label: "Discover", href: "/" },
  { label: "Stay", href: "/stay" },
  { label: "Experiences", href: "/experiences" },
  { label: "Landscape", href: "/landscape" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Story", href: "/story" },
] as const;

export const RETREAT_COORDINATES = {
  brand: "Saal & Silt",
  tagline: "A Chitwan Wilderness Retreat",
  region: "Chitwan, Nepal",
  parkReference: "UNESCO Natural Heritage Site #284",
} as const;

export const RIVER_WAYPOINTS = [
  {
    id: "sauraha-bend",
    label: "Sauraha riverbend",
    caption: "Wooden dugout canoes moored along quiet silt channels at dusk.",
    src: "/images/chitwan/rivers/sauraha-sunset-dusk.jpg",
    alt: "Wooden dugout canoes moored along the Rapti riverbend facing distant Siwalik hills",
  },
  {
    id: "beeshazar-oxbow",
    label: "Beeshazar oxbows",
    caption: "Still Ramsar wetlands framed by tall Sal trees and migratory waterfowl.",
    src: "/images/chitwan/landscapes/bishazaari-wetland.jpg",
    alt: "Beeshazar Taal wetland bordered by Sal forest in Chitwan",
  },
  {
    id: "narayani-confluence",
    label: "Narayani floodplain",
    caption: "Braided gravel bars and wide river terraces drifting down from the Himalayas.",
    src: "/images/chitwan/rivers/narayani-river-view.jpg",
    alt: "Broad braided river channels of the Narayani in Chitwan, Nepal",
  },
] as const;

export const LANDSCAPE_CONTRASTS = [
  {
    id: "sal-forest",
    index: "01",
    title: "Sal Forest",
    latin: "Shorea robusta",
    eyebrow: "Subtropical Canopy",
    summary:
      "Chitwan preserves the largest and least disturbed expanse of subtropical Sal forest in the Terai—tall straight trunks, filtered morning light, and dry leaf-litter trails.",
    ecologyNote: "93,200 ha protected core · 75,000 ha community buffer zone",
    image: "/images/chitwan/landscapes/sal-forest-canopy.jpg",
    alt: "Sal forest canopy and flooded trees reflecting inside Chitwan National Park",
    secondaryImage: "/images/chitwan/landscapes/chitwan-forest-depth.jpg",
    secondaryAlt: "Dense green subtropical woodland trail in Chitwan",
  },
  {
    id: "the-river",
    index: "02",
    title: "River and Wetlands",
    latin: "Rapti & Narayani Floodplains",
    eyebrow: "Braided Silt Channels",
    summary:
      "Bounded by the Narayani and Rapti rivers to the north and the Reu to the south, braided silt banks and oxbow lagoons shift gently with every monsoon.",
    ecologyNote: "Hand-carved wooden dugout canoes · Gharial sandbanks",
    image: "/images/chitwan/rivers/rapti-canoe-gold.jpg",
    alt: "Boatman poling a wooden dugout canoe across golden Rapti River water",
    secondaryImage: "/images/chitwan/rivers/sauraha-sunset-dusk.jpg",
    secondaryAlt: "Wooden dugout canoes moored along the Rapti riverbend at dusk",
  },
  {
    id: "grasslands",
    index: "03",
    title: "Open Grassland",
    latin: "Alluvial Floodplain",
    eyebrow: "Open Horizon",
    summary:
      "Tall elephant grass, misty winter reed beds, and Ramsar-listed Beeshazar wetlands sustain the world's second-largest population of Greater One-horned Rhinoceros and over 525 bird species.",
    ecologyNote: "Beeshazar & Associated Lakes · Ramsar Wetland (2003)",
    image: "/images/chitwan/wildlife/rhino-chitwan-grassland.jpg",
    alt: "Greater one-horned rhinoceros in tall green Chitwan grassland with cattle egret",
    secondaryImage: "/images/chitwan/landscapes/bishazaari-wetland.jpg",
    secondaryAlt: "Beeshazar Taal wetland surrounded by Sal forest",
  },
] as const;

export interface AccommodationConcept {
  id: string;
  name: string;
  conceptNote: string;
  orientation: string;
  description: string;
  materials: readonly string[];
  image: string;
  alt: string;
}

export const ACCOMMODATION_CONCEPTS: readonly AccommodationConcept[] = [
  {
    id: "forest-retreat",
    name: "Forest Retreat",
    conceptNote: "Concept Typology · Woodland Edge",
    orientation: "Sheltered Woodland Plinth",
    description:
      "Conceived as a quiet low-rise pavilion beneath mature woodland shade, pairing woven bamboo veranda screens and thatched overhangs with passive earthen cooling.",
    materials: ["Thatched roof overhang", "Split-bamboo screen", "Warm mud plaster"],
    image: "/images/chitwan/accommodation/lodge-garden-pavilion.jpg",
    alt: "Open bamboo and thatched pavilion nestled inside lush green foliage",
  },
  {
    id: "river-suite",
    name: "River Suite",
    conceptNote: "Concept Typology · Floodplain Axis",
    orientation: "Rapti Horizon Orientation",
    description:
      "Elevated timber-and-lime interiors with tall French shutters, hand-woven cane seating, and cool terracotta-toned stone floors calibrated for afternoon stillness.",
    materials: ["Reclaimed timber joinery", "Woven cane lounge", "Lime-washed walls"],
    image: "/images/chitwan/accommodation/lodge-suite-interior.jpg",
    alt: "Boutique timber and cane suite interior with tall forest-green doors",
  },
  {
    id: "garden-residence",
    name: "Garden Residence",
    conceptNote: "Concept Typology · Courtyard Grounds",
    orientation: "Native Grass & Mist Paths",
    description:
      "Freestanding courtyard quarters connected by permeable brick and stone footpaths lined with clumping native grasses and early-morning garden mist.",
    materials: ["Permeable garden paths", "River-cobble plinth", "Natural linen"],
    image: "/images/chitwan/accommodation/lodge-misty-grounds.jpg",
    alt: "Misty stone garden path bordered by dense green Chitwan foliage",
  },
  {
    id: "family-hideaway",
    name: "Family Hideaway",
    conceptNote: "Concept Typology · Shared Veranda Wing",
    orientation: "Open Dining & Gathering Deck",
    description:
      "Generous timber-raftered communal living and dining wings styled around traditional Terai longhouse hospitality for unhurried shared meals.",
    materials: ["Exposed timber rafters", "Cane dining chairs", "Porous veranda"],
    image: "/images/chitwan/accommodation/lodge-dining-veranda.jpg",
    alt: "Open timber-framed veranda dining room with woven cane chairs",
  },
] as const;

export interface ChitwanExperience {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  ethicsNote: string;
  image: string;
  alt: string;
}

export const EXPERIENCES_LIST: readonly ChitwanExperience[] = [
  {
    id: "river-canoeing",
    index: "01",
    title: "River Canoeing",
    subtitle: "Silent drift along the Rapti",
    description:
      "Glide at dawn in a traditional hand-carved wooden dugout canoe as mist rises off braided silt banks, passing basking Gharials and shoreline kingfishers.",
    ethicsNote: "Non-motorized wooden craft · Quiet wildlife distance",
    image: "/images/chitwan/experiences/river-canoeing-rapti.jpg",
    alt: "Morning dugout canoe drifting down the Rapti River in Chitwan National Park",
  },
  {
    id: "guided-walk",
    index: "02",
    title: "Guided Jungle Walk",
    subtitle: "On foot with local naturalists",
    description:
      "Move slowly along Sal forest trails and grassland edges accompanied by trained Chitwan naturalists reading pugmarks, alarm calls, and seasonal flora.",
    ethicsNote: "Zero elephant rides · Low-impact foot exploration",
    image: "/images/chitwan/experiences/jungle-walk-chitwan.jpg",
    alt: "Field binoculars overlooking Chitwan elephant grass trails",
  },
  {
    id: "birdwatching",
    index: "03",
    title: "Birdwatching",
    subtitle: "525 recorded avian species",
    description:
      "From Stork-billed Kingfishers and Woolly-necked Storks to winter migratory waterfowl across Beeshazar Taal and river oxbows.",
    ethicsNote: "Dawn wetland & canopy observation",
    image: "/images/chitwan/wildlife/stork-billed-kingfisher.jpg",
    alt: "Stork-billed kingfisher perched in Chitwan National Park",
  },
  {
    id: "jeep-safari",
    index: "04",
    title: "Responsible Jeep Safari",
    subtitle: "Buffer zone & grassland tracks",
    description:
      "Traverse designated dirt tracks across alluvial grasslands and riverine clearings at respectful observation distances without crowding wildlife.",
    ethicsNote: "Park-regulated routes · Low-speed etiquette",
    image: "/images/chitwan/experiences/jeep-safari-chitwan.jpg",
    alt: "Open safari vehicle moving along a grassy track in Chitwan National Park",
  },
  {
    id: "tharu-heritage",
    index: "05",
    title: "Tharu Heritage",
    subtitle: "Living mud craft & village walks",
    description:
      "Respectful neighborhood walks introducing mud-plaster longhouses, hand-sculpted Mokha wall reliefs, woven bamboo crafts, and floodplain stewardship.",
    ethicsNote: "Community-paced · Never staged as spectacle",
    image: "/images/chitwan/culture/tharu-mokha-relief.jpg",
    alt: "Traditional hand-sculpted Tharu Mokha clay relief mural on earthen wall",
  },
  {
    id: "local-culinary",
    index: "06",
    title: "Terai Culinary Table",
    subtitle: "Seasonal harvest & Dhikri",
    description:
      "Experience regional Terai flavors shaped by river, paddy, and hearth—from steamed Dhikri rice cakes and forest greens to mustard-seed curries.",
    ethicsNote: "Regionally sourced ingredients · Traditional hearth craft",
    image: "/images/chitwan/culture/tharu-dhikri-cuisine.jpg",
    alt: "Traditional steamed Tharu Dhikri rice cakes prepared in Chitwan",
  },
] as const;

export const THARU_HERITAGE_PLATES = [
  {
    id: "mokha",
    label: "Mokha clay relief",
    title: "Hand-sculpted earth and terracotta",
    detail:
      "Tharu women hand-sculpt raised clay bas-reliefs and botanical motifs directly onto lime-washed mud walls using natural mineral pigments.",
    image: "/images/chitwan/culture/tharu-mokha-relief.jpg",
    alt: "Terracotta and white chalk Mokha relief art framing a blue wooden door",
  },
  {
    id: "joinery",
    label: "Thermal craft",
    title: "Bamboo lattice, husk, and mud",
    detail:
      "Thick earthen walls mixed with rice husk and cross-ventilated bamboo windows naturally temper subtropical heat and monsoon humidity.",
    image: "/images/chitwan/culture/tharu-house-window.jpg",
    alt: "Bamboo lattice window framed in ochre mud plaster beside a stone grain mill",
  },
  {
    id: "motifs",
    label: "Living heritage",
    title: "Peacock, lotus, and river motifs",
    detail:
      "Passed down across generations, carved wall friezes celebrate harvest cycles, lotus ponds, and auspicious birds of the floodplain.",
    image: "/images/chitwan/culture/tharu-village-courtyard.jpg",
    alt: "Hand-sculpted peacock and floral Mokha bas-reliefs around a Tharu village window",
  },
] as const;

export interface TeraiTimeChapter {
  id: string;
  time: string;
  phase: string;
  headline: string;
  narrative: string;
  bgHex: string;
  image: string;
  alt: string;
}

export const DAY_IN_THE_TERAI: readonly TeraiTimeChapter[] = [
  {
    id: "first-light",
    time: "05:45",
    phase: "First Light",
    headline: "Mist gathers quietly over the river.",
    narrative:
      "Cool morning fog hangs low across the Rapti channel before sunrise while a solitary poleman guides a wooden dugout past sleeping sandbanks.",
    bgHex: "#1F332B",
    image: "/images/chitwan/rivers/sauraha-misty-morning.jpg",
    alt: "Thick morning mist over the Rapti River with a boatman poling a canoe",
  },
  {
    id: "morning",
    time: "08:15",
    phase: "Morning",
    headline: "Sunlight breaks through the grassland.",
    narrative:
      "First warmth clears the canopy haze and tall elephant grass, revealing spotted deer and fresh tracks pressed into damp floodplain silt.",
    bgHex: "#2A3E33",
    image: "/images/chitwan/wildlife/spotted-deer-mist.jpg",
    alt: "Spotted deer emerging through morning Chitwan grassland mist",
  },
  {
    id: "golden-hour",
    time: "17:20",
    phase: "Golden Hour",
    headline: "The Rapti turns to warm copper.",
    narrative:
      "Low Terai light across calm river channels draws egrets and storks back toward woodland roosts as the afternoon heat subsides.",
    bgHex: "#4D3428",
    image: "/images/chitwan/rivers/rapti-sunset-light.jpg",
    alt: "Golden hour reflections around a dugout canoe on the Rapti River",
  },
  {
    id: "after-dark",
    time: "19:45",
    phase: "After Dark",
    headline: "Dusk settles along the Siwalik ridge.",
    narrative:
      "Wooden canoes rest along the silt bank while evening brings quiet warmth, hearth-cooked food, and unhurried stillness.",
    bgHex: "#182A23",
    image: "/images/chitwan/rivers/sauraha-sunset-dusk.jpg",
    alt: "Dusk settling over wooden canoes and thatched shelter along the Rapti River",
  },
] as const;

/**
 * 9 UNIQUE documentary photographs for Skiper UI #30 Oliver Parallax.
 */
export const GALLERY_PHOTOS: readonly ChitwanPlate[] = [
  {
    id: "plate-01",
    src: "/images/chitwan/rivers/rapti-sauraha-wide.jpg",
    alt: "Boatman crossing Rapti River beside green Chitwan forest bank",
    caption: "Dugout crossing below the northern Sal woodland",
    location: "Rapti River, Chitwan",
    category: "rivers",
    credit: "Ajay Gautam",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-02",
    src: "/images/chitwan/wildlife/rhino-portrait-sharp.jpg",
    alt: "Greater one-horned rhinoceros standing in Chitwan alluvial plains",
    caption: "Greater One-horned Rhinoceros along open floodplain",
    location: "Chitwan National Park",
    category: "wildlife",
    credit: "Charles J. Sharp",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-03",
    src: "/images/chitwan/culture/tharu-mokha-relief.jpg",
    alt: "Tharu Mokha clay relief surrounding blue timber door",
    caption: "Mokha terracotta and chalk bas-relief doorway",
    location: "Chitwan Tharu Settlement",
    category: "culture",
    credit: "Sanjib Chaudhary",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-04",
    src: "/images/chitwan/landscapes/bishazaari-wetland.jpg",
    alt: "Beeshazar Taal wetland bordered by Sal forest in Chitwan",
    caption: "Beeshazar Taal oxbow wetland within the buffer zone",
    location: "Beeshazar Ramsar Site",
    category: "landscapes",
    credit: "Rajivkilanashrestha",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-05",
    src: "/images/chitwan/wildlife/gharial-chitwan.jpg",
    alt: "Female and juvenile Gharial resting on Chitwan sandy bank",
    caption: "Endangered Gharial on undisturbed river silt",
    location: "Kasara / Rapti Basin",
    category: "wildlife",
    credit: "Charles J. Sharp",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-06",
    src: "/images/chitwan/accommodation/lodge-garden-pavilion.jpg",
    alt: "Open bamboo and thatched pavilion nestled in dense foliage",
    caption: "Woven bamboo lattice and shaded thatch shelter",
    location: "Architectural Concept Study",
    category: "architecture",
    credit: "Public Domain / Wikimedia Commons",
    license: "CC0",
  },
  {
    id: "plate-07",
    src: "/images/chitwan/landscapes/kasara-morning-light.jpg",
    alt: "Morning mist breaking over open clearing near Kasara",
    caption: "First light cutting through Kasara winter haze",
    location: "Kasara, Chitwan",
    category: "landscapes",
    credit: "Mohan K. Duwal",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-08",
    src: "/images/chitwan/wildlife/spotted-deer-meghauli.jpg",
    alt: "Spotted deer grazing across Meghauli grassland at Chitwan",
    caption: "Chital herd across the open Meghauli grasslands",
    location: "Meghauli, West Chitwan",
    category: "wildlife",
    credit: "Sushila Gurung",
    license: "CC BY-SA 4.0",
  },
  {
    id: "plate-09",
    src: "/images/chitwan/rivers/narayani-river-view.jpg",
    alt: "Braided channel and distant hills of Narayani River",
    caption: "Broad silt channels of the Narayani River system",
    location: "Narayani River, Chitwan",
    category: "rivers",
    credit: "Sunarrohan",
    license: "CC BY-SA 4.0",
  },
] as const;

export const CONSERVATION_PILLARS = [
  {
    number: "93,200 ha",
    title: "Protected core habitat",
    description:
      "Inscribed under UNESCO Criteria (vii), (ix), and (x) in 1984—sheltering Sal forests, alluvial grasslands, and braided river floodplains.",
  },
  {
    number: "525+",
    title: "Recorded bird species",
    description:
      "61% of Nepal's avian diversity alongside 56 mammal species and endangered Gharials documented across Rapti, Narayani, and Beeshazar wetlands.",
  },
  {
    number: "Zero",
    title: "Captive wildlife encounters",
    description:
      "Strictly aligned with ethical wilderness observation: no elephant riding, no staged animal encounters, and uncrowded viewing distances.",
  },
  {
    number: "1996",
    title: "Community buffer stewardship",
    description:
      "Surrounding 75,000 ha buffer zones empower Tharu and local Chitwan communities to co-steward forests, wetlands, and low-impact livelihoods.",
  },
] as const;
