export type DestinationCategory = 'viewpoint' | 'heritage' | 'plantation' | 'town' | 'nearby';

export interface DestinationItem {
  id: string;
  name: string;
  category: DestinationCategory;
  categoryLabel: string;
  locationNote: string;
  distanceFromTown: string;
  elevation: string;
  coordinates: { lat: number; lng: number };
  summary: string;
  highlights: string[];
  visitorGuidance: string;
  image: string;
  imageAlt: string;
  imageAttribution: string;
  imageFocus?: 'top' | 'center';
  isPlaceholderPhoto?: boolean;
}

export interface HeritageChapter {
  id: string;
  era: string;
  title: string;
  subtitle: string;
  narrative: string;
  keyFacts: string[];
  image: string;
  imageAlt: string;
  imageAttribution: string;
}

export type GalleryCategory = 'all' | 'bandarawela' | 'heritage' | 'tea' | 'highlands';

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  src: string;
  alt: string;
  aspect: 'landscape' | 'portrait' | 'square';
  photographer: string;
  license: string;
  commonsFile: string;
}

export interface CityInfoCategory {
  id: string;
  title: string;
  overview: string;
  entries: {
    name: string;
    role: string;
    detail: string;
  }[];
}

export interface MapLandmark {
  id: string;
  name: string;
  category: 'landmark' | 'temple' | 'tea' | 'transport' | 'nearby';
  categoryLabel: string;
  position: { lat: number; lng: number };
  distanceFromCenter: string;
  travelTime: string;
  description: string;
}

export const HERO_MEDIA = {
  image: '/images/tea-morning.jpg',
  alt: 'Lush green tea slopes and forested ridges under bright highland clouds in Sri Lanka Uva Province',
  attribution: 'Bhanuka jithendra · CC BY-SA 4.0 · Wikimedia Commons',
};

export const GEOGRAPHY_FACTS = [
  { label: 'Province & District', value: 'Uva Province · Badulla District' },
  { label: 'Town Elevation', value: 'Approx. 1,226 m (4,022 ft) ASL' },
  { label: 'Climate Profile', value: 'Temperate Upland (16 °C – 26 °C)' },
  { label: 'Municipal Population', value: 'Approx. 32,000 (70,000+ DS division)' },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'porawagala',
    name: 'Porawagala Viewpoint',
    category: 'viewpoint',
    categoryLabel: 'Mountain Ridge Viewpoint',
    locationNote: 'Mahaulpotha ridge, east of Bandarawela town',
    distanceFromTown: '3.5 km from town center',
    elevation: 'Approx. 1,330 m ASL',
    coordinates: { lat: 6.8331, lng: 81.0076 },
    summary:
      'Named after the Sinhala word "pora" for its axe-head rock silhouette, Porawagala rises above Bandarawela to offer sweeping 360-degree vistas across Uva valleys, terraced tea slopes, and the winding Main Line railway below.',
    highlights: [
      'Wide panoramic ridge overlooking Bandarawela valley and distant central highland peaks on clear mornings',
      'Vantage view of trains emerging near Tunnel No. 39 along the Badulla–Bandarawela railway track',
      'Sunrise and early-morning cloud inversions between mountain ridges',
    ],
    visitorGuidance:
      'Accessible via a short 15-minute tuk-tuk or car ride from central Bandarawela followed by a gentle ridge walk. Best visited between 6:00 AM and 9:00 AM before afternoon valley mist rises.',
    image: '/images/bandarawela-hills.jpg',
    imageAlt:
      'Scenic twilight skyline over the Bandarawela hills used as a regional placeholder for Porawagala Viewpoint',
    imageAttribution: 'Arhun Nishanthan · CC BY-SA 4.0 (Regional Bandarawela ridge placeholder)',
    isPlaceholderPhoto: true,
  },
  {
    id: 'dowa-temple',
    name: 'Dowa Rock Temple',
    category: 'heritage',
    categoryLabel: 'Ancient Rock Sanctuary',
    locationNote: 'Dhowa village along the Bandarawela–Badulla A16 road',
    distanceFromTown: '7.5 km north of town',
    elevation: 'Approx. 1,180 m ASL',
    coordinates: { lat: 6.8631, lng: 81.0264 },
    summary:
      'Dating back more than two millennia to the 1st century BC reign of King Valagamba, Dhowa Rajamaha Viharaya is celebrated for its monumental 12-meter (38-foot) unfinished standing Buddha figure carved straight into a vertical granite cliff.',
    highlights: [
      '12-meter rock-carved standing Buddha relief sculpted into the natural cliff face',
      'Ancient cave shrine preserving colorful Kandyan-period mural paintings and Jataka narratives',
      'Historic stone gateway, Bo-tree terrace, and riverside setting along the Badulla Oya valley',
    ],
    visitorGuidance:
      'Open daily for worshippers and cultural visitors. Modest attire covering shoulders and knees is required, and footwear must be removed before entering the sacred stone precincts.',
    image: '/images/dhowa-buddha.jpg',
    imageAlt: 'The 12-meter rock-carved unfinished Buddha statue at Dhowa Rajamaha Viharaya near Bandarawela',
    imageAttribution: 'A.Savin · Free Art License · Wikimedia Commons',
    imageFocus: 'top',
  },
  {
    id: 'tea-plantations',
    name: 'Uva Highland Tea Estates',
    category: 'plantation',
    categoryLabel: 'Plantation Landscapes',
    locationNote: 'Dambatenne, Nayabedda, and surrounding Uva slopes',
    distanceFromTown: '5 km – 25 km surrounding ridges',
    elevation: '1,000 m – 1,900 m ASL',
    coordinates: { lat: 6.7807, lng: 81.0155 },
    summary:
      'Encircling Bandarawela are some of Sri Lanka’s most storied high-grown tea gardens, shaped by cool mountain breezes and the seasonal dry Cachan winds that give Uva teas their distinctive brisk aroma.',
    highlights: [
      'Endless emerald contours draped across Nayabedda, Kelliebedde, and Dambatenne estates',
      'Historic 19th-century tea factories preserving traditional orthodox rolling and drying craft',
      'Panoramic ridge trails leading up to Lipton’s Seat above Haputale and Dambatenne',
    ],
    visitorGuidance:
      'Morning hours offer clear views of tea pluckers at work along the contours and active factory tours. Bring a light windbreaker as ridge temperatures drop quickly in mist.',
    image: '/images/tea-uva-hills.jpg',
    imageAlt: 'Misty highland tea plantations and shade trees in the Uva hills near Haputale and Bandarawela',
    imageAttribution: 'Vyacheslav Argenberg · CC BY 4.0 · Wikimedia Commons',
  },
  {
    id: 'bandarawela-town',
    name: 'Bandarawela Town & Railway Heritage',
    category: 'town',
    categoryLabel: 'Highland Commercial Center',
    locationNote: 'Central Bandarawela Municipal Area, Badulla District',
    distanceFromTown: 'Town Center (0 km)',
    elevation: '1,226 m ASL',
    coordinates: { lat: 6.8259, lng: 80.9982 },
    summary:
      'Laid out during the late 19th century as a restorative hill station and plantation railhead, Bandarawela blends brisk mountain air, bustling up-country vegetable markets, colonial rest houses, and multi-faith places of worship.',
    highlights: [
      'Historic Bandarawela Railway Station on the Colombo–Badulla Main Line',
      'Bandarawela Economic Center supplying fresh temperate vegetables across Sri Lanka',
      'Rest House Bandarawela, Murugan Kovil, St. Anthony’s Church, and tree-lined hillside avenues',
    ],
    visitorGuidance:
      'Ideal as a calm highland base for exploring Uva Province, offering reliable banking, healthcare, rail connections, and cooler evenings compared to neighboring valley towns.',
    image: '/images/bandarawela-station-office.jpg',
    imageAlt: 'Historic ticket office and platform architecture at Bandarawela Railway Station',
    imageAttribution: 'calflier001 · CC BY-SA 2.0 · Wikimedia Commons',
  },
  {
    id: 'nearby-attractions',
    name: 'Nearby Hill-Country Attractions',
    category: 'nearby',
    categoryLabel: 'Ella, Demodara & Haputale Circuit',
    locationNote: 'Within 20 – 60 minutes of Bandarawela',
    distanceFromTown: '8 km – 25 km radius',
    elevation: '950 m – 1,970 m ASL',
    coordinates: { lat: 6.8768, lng: 81.0608 },
    summary:
      'Bandarawela sits at the geographical crossroads of Uva’s celebrated highland corridor—connecting the colonial stone Nine Arch Bridge in Demodara, Ella Gap, Ravana Falls, Adisham Bungalow, and Lipton’s Seat.',
    highlights: [
      'Nine Arch Bridge & Demodara Railway Loop (13 km northeast)',
      'Ella Gap & Little Adam’s Peak ridge walks (8 km east) and Ravana Falls (14 km)',
      'Adisham Bungalow / St. Benedict’s Monastery & Thangamale Sanctuary near Haputale (17 km)',
    ],
    visitorGuidance:
      'Day trips from Bandarawela can easily be paired by morning Main Line train to Ella or Demodara and return via A16 mountain highway before dusk.',
    image: '/images/nine-arch-train.jpg',
    imageAlt: 'Train crossing the stone Nine Arches Bridge surrounded by hill-country forest in Demodara near Ella',
    imageAttribution: 'A.Savin · Free Art License · Wikimedia Commons',
  },
];

export const HERITAGE_CHAPTERS: HeritageChapter[] = [
  {
    id: 'ancient-sanctuary',
    era: '1st Century BC · Ancient Roots',
    title: 'King Valagamba’s Highland Refuge',
    subtitle: 'Bandarawela & Dhowa Caves',
    narrative:
      'Long before modern roads crossed the central massif, the forested valleys around Bandarawela served as a natural bastion for Sinhalese royalty. During the 1st century BC, King Valagamba sought shelter in the rock caverns of Dhowa while rallying support to reclaim Anuradhapura, transforming these hillside shelters into enduring Buddhist sanctuaries.',
    keyFacts: [
      'Dhowa Rajamaha Viharaya preserves a 12-meter unfinished rock-cut Buddha attributed to this royal refuge era',
      'Ancient Kandyan-period artisans later painted intricate frescoes across the granite cave ceiling',
      'Local monastic chronicles link surrounding rocky outcrops to centuries-old forest hermitages',
    ],
    image: '/images/dhowa-murals.jpg',
    imageAlt: 'Traditional Kandyan-era mural paintings inside the cave shrine at Dhowa Rock Temple',
    imageAttribution: 'A.Savin · Free Art License · Wikimedia Commons',
  },
  {
    id: 'uva-province',
    era: 'Pre-1818 · Kingdom of Uva',
    title: 'Uva Province Cultural Heritage',
    subtitle: 'Highland Valleys & Uva Wellassa Spirit',
    narrative:
      'Bandarawela lies in the heart of Badulla District within Uva Province, a region historically celebrated for its resilient rural communities, terraced paddy cultivation, and the 1817–1818 Uva-Wellassa resistance. Village life grew around hillside irrigation channels, temple festivals, and agricultural exchange across mountain passes.',
    keyFacts: [
      'Part of historic Uva Province, bordered by the central highlands and eastern plains',
      'Multi-ethnic heritage uniting Sinhala, Up-country Tamil, and Muslim trading communities',
      'Traditional civic festivals centering on Buddhist viharas, Hindu kovils, churches, and mosques',
    ],
    image: '/images/bandarawela-kovil.jpg',
    imageAlt: 'Sculpted temple architecture at Murugan Kovil in Bandarawela, Uva Province',
    imageAttribution: 'Pierre André Leclercq · CC BY-SA 4.0 · Wikimedia Commons',
  },
  {
    id: 'tea-plantation-era',
    era: '1870s – 1920s · Planter & Rail Era',
    title: 'Ceylon Tea & The Main Line Railway',
    subtitle: 'From Coffee Blight to High-Grown Tea',
    narrative:
      'Following the 1870s coffee leaf rust blight, planters across Uva replanted the mountain slopes with Camellia sinensis tea bushes. The arrival of the up-country Main Line railway to Bandarawela in 1894 transformed the settlement into a pivotal tea transport terminus and a restorative highland sanatorium prized for its crisp, dry air.',
    keyFacts: [
      'Main Line railway reached Bandarawela in 1894 before extending to Badulla in 1924',
      'High-altitude Uva estates gained international renown, including Sir Thomas Lipton’s Dambatenne estate',
      'Generations of Up-country Tamil plantation families shaped the living heritage of Uva’s tea hills',
    ],
    image: '/images/tea-historic-1880.jpg',
    imageAlt: 'Historic 1880 albumen print documenting an early Ceylon tea estate plantation',
    imageAttribution: 'Public Domain · Wikimedia Commons',
  },
  {
    id: 'traditional-lifestyle',
    era: 'Living Heritage · Today',
    title: 'Highland Agriculture & Community Life',
    subtitle: 'Terraced Farms, Markets & Cool-Weather Craft',
    narrative:
      'Today, Bandarawela remains a working agricultural town shaped by dawn vegetable harvests, tea estate routines, and steady civic life. Families cultivate terraced plots of leeks, carrots, cabbages, and beans along steep valley benches while welcoming travelers drawn to the quiet rhythm of the hills.',
    keyFacts: [
      'Terraced up-country vegetable farming alongside commercial floriculture and spice gardens',
      'Daily wholesale trade connecting Uva smallholders to island-wide markets',
      'Slow-paced town life anchored around schools, railway platforms, and neighborhood markets',
    ],
    image: '/images/tea-pluckers.jpg',
    imageAlt: 'Tea pluckers harvesting fresh leaves across lush highland slopes in Sri Lanka',
    imageAttribution: 'Dan Lundberg · CC BY-SA 2.0 · Wikimedia Commons',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-01',
    title: 'Morning Over Uva Tea Slopes',
    location: 'Uva Highlands, Sri Lanka',
    category: 'tea',
    categoryLabel: 'Tea Estates',
    src: '/images/tea-morning.jpg',
    alt: 'Bright morning clouds over emerald tea fields and shade trees in the Uva hills',
    aspect: 'landscape',
    photographer: 'Bhanuka jithendra',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:A beautiful morning in a tea estate.jpg',
  },
  {
    id: 'g-02',
    title: 'Bandarawela Station Ticket Office',
    location: 'Bandarawela Railway Station',
    category: 'bandarawela',
    categoryLabel: 'Bandarawela',
    src: '/images/bandarawela-station-office.jpg',
    alt: 'Colonial timber ticket office at Bandarawela Railway Station',
    aspect: 'landscape',
    photographer: 'calflier001',
    license: 'CC BY-SA 2.0',
    commonsFile: 'File:BANDARAWELLA STATION TICKET OFFICE SRI LANKA JUNE 2011 (6092883631).jpg',
  },
  {
    id: 'g-03',
    title: 'Rock-Carved Buddha at Dhowa',
    location: 'Dhowa Rajamaha Viharaya',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    src: '/images/dhowa-buddha.jpg',
    alt: '12-meter ancient Buddha statue carved into granite cliff at Dhowa Rock Temple',
    aspect: 'portrait',
    photographer: 'A.Savin',
    license: 'Free Art License',
    commonsFile: 'File:SL Ella asv2020-01 img32 Dhowa Temple.jpg',
  },
  {
    id: 'g-04',
    title: 'Nine Arch Bridge & S12 Diesel Train',
    location: 'Demodara, near Bandarawela',
    category: 'highlands',
    categoryLabel: 'Rail & Viewpoints',
    src: '/images/nine-arch-train.jpg',
    alt: 'Sri Lanka Railways S12 diesel trainset crossing the Nine Arches Bridge in Demodara',
    aspect: 'landscape',
    photographer: 'A.Savin',
    license: 'Free Art License',
    commonsFile: 'File:SL Demodara near Ella asv2020-01 img02.jpg',
  },
  {
    id: 'g-05',
    title: 'Jacaranda Bloom in Bandarawela',
    location: 'Kelliebedde / Bandarawela Town',
    category: 'bandarawela',
    categoryLabel: 'Bandarawela',
    src: '/images/bandarawela-town.jpg',
    alt: 'Purple jacaranda tree blooming beside hillside buildings in Bandarawela',
    aspect: 'square',
    photographer: 'Kaushiru90',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:Bandarawela Sri Lanka.jpg',
  },
  {
    id: 'g-06',
    title: 'Misty Tea Hills in Uva',
    location: 'Haputale–Bandarawela Ridge',
    category: 'tea',
    categoryLabel: 'Tea Estates',
    src: '/images/tea-uva-hills.jpg',
    alt: 'Tea estate slopes enveloped in highland mist with tall shade trees',
    aspect: 'landscape',
    photographer: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    commonsFile: 'File:Haputale, Sri Lanka, Tea plantations.jpg',
  },
  {
    id: 'g-07',
    title: 'Class G2-535 Locomotive',
    location: 'Bandarawela Railway Station',
    category: 'bandarawela',
    categoryLabel: 'Bandarawela',
    src: '/images/bandarawela-locomotive.jpg',
    alt: 'Class G2-535 locomotive resting at Bandarawela Railway Station',
    aspect: 'landscape',
    photographer: 'Minusha Dulwan',
    license: 'CC BY 4.0',
    commonsFile: 'File:Class G2-535 Locomotive at Bandarawela Railway Station.jpg',
  },
  {
    id: 'g-08',
    title: 'Highland Blossom Over Bandarawela',
    location: 'Bandarawela Ridge',
    category: 'bandarawela',
    categoryLabel: 'Bandarawela',
    src: '/images/bandarawela-vista.jpg',
    alt: 'Grevillea blossom framing misty morning ridges in Bandarawela',
    aspect: 'portrait',
    photographer: 'Danny r a98',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:Scenic view from Bandarawela, Sri Lanka.jpg',
  },
  {
    id: 'g-09',
    title: 'Rest House Bandarawela at Dusk',
    location: 'Bandarawela Town',
    category: 'bandarawela',
    categoryLabel: 'Bandarawela',
    src: '/images/bandarawela-rest-house.jpg',
    alt: 'Evening garden lights at historic Rest House Bandarawela',
    aspect: 'landscape',
    photographer: 'Umedha Hettigoda',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:Rest House Bandarawela - Bandarawela, Sri Lanka (55155057402).jpg',
  },
  {
    id: 'g-10',
    title: 'Dhowa Cave Sanctuary Murals',
    location: 'Dhowa Rock Temple',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    src: '/images/dhowa-murals.jpg',
    alt: 'Traditional painted cave murals inside Dhowa Rock Temple',
    aspect: 'landscape',
    photographer: 'A.Savin',
    license: 'Free Art License',
    commonsFile: 'File:SL Ella asv2020-01 img29 Dhowa Temple.jpg',
  },
  {
    id: 'g-11',
    title: 'Dhowa Shrine Chamber',
    location: 'Dhowa Rock Temple',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    src: '/images/dhowa-interior.jpg',
    alt: 'Interior sanctum and painted stone walls of Dhowa Rock Temple',
    aspect: 'landscape',
    photographer: 'A.Savin',
    license: 'Free Art License',
    commonsFile: 'File:SL Ella asv2020-01 img28 Dhowa Temple.jpg',
  },
  {
    id: 'g-12',
    title: 'Bandarawela Murugan Kovil',
    location: 'Bandarawela Town',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    src: '/images/bandarawela-kovil.jpg',
    alt: 'Ornate Hindu shrine sculpture at Murugan Kovil in Bandarawela',
    aspect: 'portrait',
    photographer: 'Pierre André Leclercq',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:Bandarawela Murugan Kovil en2015 (3).jpg',
  },
  {
    id: 'g-13',
    title: 'Lipton’s Seat Ridge Panorama',
    location: 'Dambatenne, Haputale',
    category: 'highlands',
    categoryLabel: 'Rail & Viewpoints',
    src: '/images/liptons-seat-pano.jpg',
    alt: 'Tree fern framing sweeping Uva mountain ranges from Lipton’s Seat',
    aspect: 'landscape',
    photographer: 'AriyaHetti',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:Lipton-seat Sri Lanka.jpg',
  },
  {
    id: 'g-14',
    title: 'Ella Gap Mountain Valley',
    location: 'Ella Gap, Badulla District',
    category: 'highlands',
    categoryLabel: 'Rail & Viewpoints',
    src: '/images/ella-gap-valley.jpg',
    alt: 'Steep green mountain ridge overlooking the southern valley at Ella Gap',
    aspect: 'landscape',
    photographer: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    commonsFile: 'File:Ella Gap (Valley), Sri Lanka.jpg',
  },
  {
    id: 'g-15',
    title: 'Ravana Falls Cascade',
    location: 'Ella–Wellawaya Road',
    category: 'highlands',
    categoryLabel: 'Rail & Viewpoints',
    src: '/images/ravana-falls.jpg',
    alt: 'Multi-tiered Ravana Falls cascading down rocky highland cliffs',
    aspect: 'portrait',
    photographer: 'A.Savin',
    license: 'Free Art License',
    commonsFile: 'File:SL Ella asv2020-01 img01 Ravana Falls.jpg',
  },
  {
    id: 'g-16',
    title: 'Cloud-Draped Tea Contours',
    location: 'Haputale–Bandarawela Highlands',
    category: 'tea',
    categoryLabel: 'Tea Estates',
    src: '/images/tea-clouds.jpg',
    alt: 'Drifting white clouds across dense green mountain tea rows',
    aspect: 'landscape',
    photographer: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    commonsFile: 'File:Haputale, Sri Lanka, Tea plantations in clouds 2.jpg',
  },
  {
    id: 'g-17',
    title: 'High-Altitude Tea & Albizia Trees',
    location: 'Uva Tea Belt',
    category: 'tea',
    categoryLabel: 'Tea Estates',
    src: '/images/tea-trees.jpg',
    alt: 'Shade trees rising over terraced highland tea estates in mist',
    aspect: 'landscape',
    photographer: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    commonsFile: 'File:Haputale, Sri Lanka, Tea plantations and trees.jpg',
  },
  {
    id: 'g-18',
    title: 'Tea Pluckers on Highland Slopes',
    location: 'Sri Lankan Hill Country',
    category: 'tea',
    categoryLabel: 'Tea Estates',
    src: '/images/tea-pluckers.jpg',
    alt: 'Tea estate workers hand-plucking fresh shoots in highland rows',
    aspect: 'landscape',
    photographer: 'Dan Lundberg',
    license: 'CC BY-SA 2.0',
    commonsFile: 'File:20160127 Sri Lanka 4060 crop sRGB (25674524341).jpg',
  },
  {
    id: 'g-19',
    title: 'Glenanore Highland Railway Curve',
    location: 'Main Line near Haputale–Bandarawela',
    category: 'highlands',
    categoryLabel: 'Rail & Viewpoints',
    src: '/images/highland-railway.jpg',
    alt: 'Scenic Main Line railway corridor winding through misty hill country',
    aspect: 'landscape',
    photographer: 'Alexey Komarov',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:A view from railways near Glenanore Railway Station 2023-04-30.jpg',
  },
  {
    id: 'g-20',
    title: 'Nine Arches Stone Viaduct',
    location: 'Demodara, Badulla District',
    category: 'highlands',
    categoryLabel: 'Rail & Viewpoints',
    src: '/images/nine-arch-bridge.jpg',
    alt: 'Historic brick and stone arches of the Nine Arch Bridge in lush jungle',
    aspect: 'landscape',
    photographer: 'Jonashtand',
    license: 'CC BY-SA 4.0',
    commonsFile: 'File:202312 Nine Arches Bridge, Sri Lanka.jpg',
  },
  {
    id: 'g-21',
    title: 'Bandarawela Hillside Houses',
    location: 'Bandarawela Valley',
    category: 'bandarawela',
    categoryLabel: 'Bandarawela',
    src: '/images/bandarawela-panoramio.jpg',
    alt: 'Hillside neighborhood and valley greenery in Bandarawela',
    aspect: 'portrait',
    photographer: 'Luboš Holič',
    license: 'CC BY-SA 3.0',
    commonsFile: 'File:Bandarawela, Sri Lanka - panoramio.jpg',
  },
  {
    id: 'g-22',
    title: 'Dhowa Temple Exterior Precinct',
    location: 'Dhowa, Bandarawela–Badulla Road',
    category: 'heritage',
    categoryLabel: 'Temples & Heritage',
    src: '/images/dhowa-exterior.jpg',
    alt: 'Stone gateway and temple courtyard at Dhowa Rajamaha Viharaya',
    aspect: 'landscape',
    photographer: 'A.Savin',
    license: 'Free Art License',
    commonsFile: 'File:SL Ella asv2020-01 img27 Dhowa Temple.jpg',
  },
];

export const CITY_INFO_CATEGORIES: CityInfoCategory[] = [
  {
    id: 'community',
    title: 'Local Community & Governance',
    overview:
      'Bandarawela serves as a peaceful, multi-ethnic commercial and administrative center in Badulla District, governed locally by the Bandarawela Municipal Council and the Bandarawela Divisional Secretariat.',
    entries: [
      {
        name: 'Bandarawela Municipal Council',
        role: 'Local Government Authority',
        detail:
          'Oversees municipal urban planning, road upkeep, street lighting, public markets, sanitation, and civic recreational grounds within town limits.',
      },
      {
        name: 'Divisional Secretariat – Bandarawela',
        role: 'Civil Administration',
        detail:
          'Coordinates national civil registration, land administration, social welfare programs, and Grama Niladhari divisions across the wider divisional territory.',
      },
      {
        name: 'Cultural Coexistence',
        role: 'Multi-Faith Civic Fabric',
        detail:
          'Home to Sinhalese, Up-country Tamil, Muslim, and Burgher families celebrating Buddhist, Hindu, Islamic, and Christian traditions side by side.',
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    overview:
      'Recognized as one of Uva Province’s foremost educational centers, Bandarawela hosts prominent national schools serving urban neighborhoods and surrounding highland villages.',
    entries: [
      {
        name: 'Bandarawela Central College',
        role: 'National School',
        detail:
          'Major co-educational national school offering secondary and Advanced Level streams in science, commerce, and arts.',
      },
      {
        name: 'Vishaka Balika Maha Vidyalaya',
        role: 'National Girls’ School',
        detail:
          'Leading girls’ national school known across Badulla District for academic, literary, and co-curricular achievement.',
      },
      {
        name: 'St. Joseph’s Maha Vidyalaya & Little Flower’s Convent',
        role: 'National Schools',
        detail:
          'Historic educational institutions established in the highland town, educating generations of students across Uva Province.',
      },
      {
        name: 'Dharmapala & Dharmashoka Maha Vidyalayas',
        role: 'Provincial & Secondary Schools',
        detail:
          'Key public schools complementing Bandarawela’s strong primary and secondary schooling network alongside nearby S. Thomas’ College, Gurutalawa.',
      },
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    overview:
      'Public and community medical services support residents across Bandarawela town, rural agrarian settlements, and neighboring tea estates.',
    entries: [
      {
        name: 'Bandarawela Base Hospital',
        role: 'Primary Government Hospital',
        detail:
          'Provides emergency care, outpatient clinics, inpatient wards, and specialist referral services for Bandarawela and nearby divisions.',
      },
      {
        name: 'Medical Officer of Health (MOH) Office',
        role: 'Preventive & Maternal Health',
        detail:
          'Delivers immunization clinics, maternal and child health programs, and public sanitation oversight across local communities.',
      },
      {
        name: 'Private Clinics & Estate Dispensaries',
        role: 'Community Care',
        detail:
          'Accessible dental, diagnostic, Ayurvedic, and pharmacy services concentrated around Main Street and estate health centers.',
      },
    ],
  },
  {
    id: 'transport',
    title: 'Transport & Connectivity',
    overview:
      'Positioned on Sri Lanka’s A16 highland highway and the Colombo–Badulla Main Line railway, Bandarawela acts as a vital transit junction for Uva Province.',
    entries: [
      {
        name: 'Bandarawela Railway Station',
        role: 'Sri Lanka Railways · Main Line',
        detail:
          'Served daily by up-country passenger trains including the Podi Menike, Udarata Menike, and Ella Odyssey linking Colombo Fort, Kandy, Nanu Oya, Ella, and Badulla.',
      },
      {
        name: 'Bandarawela Central Bus Terminal',
        role: 'SLTB & Private Intercity Coaches',
        detail:
          'Frequent bus departures to Colombo, Kandy, Badulla, Nuwara Eliya, Haputale, Wellawaya, and Monaragala.',
      },
      {
        name: 'A16 & A4 Highway Corridors',
        role: 'Highland Road Network',
        detail:
          'Connects Bandarawela north to Badulla via Hali-Ela and south toward Beragala, Ratnapura, and the southern plains.',
      },
    ],
  },
  {
    id: 'economy',
    title: 'Local Economy',
    overview:
      'Cool upland temperatures support high-value agriculture, Ceylon tea production, regional wholesale trading, and growing sustainable tourism.',
    entries: [
      {
        name: 'Up-Country Vegetable Cultivation',
        role: 'Horticulture Backbone',
        detail:
          'Smallholder farms cultivate carrots, leeks, cabbage, beetroot, potatoes, and green beans across terraced valley slopes.',
      },
      {
        name: 'Bandarawela Economic Center',
        role: 'Wholesale Agricultural Hub',
        detail:
          'Central trading facility where regional farmers supply fresh highland produce to distributors across Sri Lanka.',
      },
      {
        name: 'Uva Ceylon Tea & Eco-Tourism',
        role: 'Estates & Hospitality',
        detail:
          'Surrounding tea factories, specialty floriculture, spice farming, and boutique hill-country guesthouses sustain year-round employment.',
      },
    ],
  },
  {
    id: 'facilities',
    title: 'Public Facilities & Institutions',
    overview:
      'Everyday civic infrastructure, postal services, banking branches, and community spaces anchor life in the town center.',
    entries: [
      {
        name: 'Bandarawela Public Library & Municipal Grounds',
        role: 'Civic & Recreation Spaces',
        detail:
          'Public reading rooms, town playground, and community halls hosting regional sports, cultural gatherings, and seasonal fairs.',
      },
      {
        name: 'Bandarawela Post Office & Police Station',
        role: 'Public Services & Safety',
        detail:
          'Central postal, telecommunications, and community policing offices situated near the town center and railway precinct.',
      },
      {
        name: 'Commercial Banking & Retail Quarter',
        role: 'Financial Services',
        detail:
          'Major Sri Lankan state and private banks with ATM access, alongside bookshops, craft markets, and highland produce stalls.',
      },
    ],
  },
];

export const MAP_LANDMARKS: MapLandmark[] = [
  {
    id: 'bandarawela-center',
    name: 'Bandarawela Town & Railway Station',
    category: 'transport',
    categoryLabel: 'Town & Rail Hub',
    position: { lat: 6.8259, lng: 80.9982 },
    distanceFromCenter: '0 km (Central Hub)',
    travelTime: 'Center',
    description:
      'Central hill-country town sitting at 1,226 m elevation on the Colombo–Badulla Main Line railway and A16 highway.',
  },
  {
    id: 'porawagala-pin',
    name: 'Porawagala Viewpoint',
    category: 'landmark',
    categoryLabel: 'Viewpoint',
    position: { lat: 6.8331, lng: 81.0076 },
    distanceFromCenter: '3.5 km',
    travelTime: '15 min drive',
    description:
      'Panoramic 1,330 m ridge viewpoint overlooking Bandarawela valley, distant central peaks, and the winding railway near Tunnel No. 39.',
  },
  {
    id: 'dowa-pin',
    name: 'Dowa Rock Temple',
    category: 'temple',
    categoryLabel: 'Ancient Temple',
    position: { lat: 6.8631, lng: 81.0264 },
    distanceFromCenter: '7.5 km',
    travelTime: '15–20 min drive',
    description:
      'Historic 1st-century BC rock sanctuary famed for its 12-meter unfinished granite Buddha carving and Kandyan cave murals.',
  },
  {
    id: 'ella-pin',
    name: 'Ella Town & Ella Gap',
    category: 'nearby',
    categoryLabel: 'Nearby Attraction',
    position: { lat: 6.8667, lng: 81.0467 },
    distanceFromCenter: '8 km',
    travelTime: '20 min drive / train',
    description:
      'Celebrated mountain gap town offering ridge hikes to Little Adam’s Peak and Ella Rock.',
  },
  {
    id: 'demodara-pin',
    name: 'Nine Arch Bridge & Demodara Loop',
    category: 'nearby',
    categoryLabel: 'Nearby Attraction',
    position: { lat: 6.8768, lng: 81.0608 },
    distanceFromCenter: '13 km',
    travelTime: '30 min drive',
    description:
      'Iconic colonial stone-and-brick railway viaduct nestled in dense highland greenery between Ella and Demodara.',
  },
  {
    id: 'ravana-pin',
    name: 'Ravana Falls',
    category: 'nearby',
    categoryLabel: 'Nearby Waterfall',
    position: { lat: 6.8409, lng: 81.0544 },
    distanceFromCenter: '14 km',
    travelTime: '30 min drive',
    description:
      'Dramatic cascading rock waterfall along the Ella–Wellawaya mountain road.',
  },
  {
    id: 'adisham-pin',
    name: 'Adisham Bungalow (St. Benedict’s)',
    category: 'temple',
    categoryLabel: 'Heritage Monastery',
    position: { lat: 6.7654, lng: 80.9621 },
    distanceFromCenter: '17 km',
    travelTime: '40 min drive',
    description:
      'Tudor-style stone country house built in 1931 near Haputale, adjacent to the Thangamale Bird Sanctuary.',
  },
  {
    id: 'liptons-seat-pin',
    name: 'Lipton’s Seat & Dambatenne Tea Estate',
    category: 'tea',
    categoryLabel: 'Tea Estate',
    position: { lat: 6.7807, lng: 81.0155 },
    distanceFromCenter: '25 km',
    travelTime: '55 min drive',
    description:
      'Historic 1,970 m summit lookout inside Dambatenne Tea Estate where Sir Thomas Lipton surveyed Uva’s tea slopes.',
  },
];

export const TRAVEL_MODES = [
  {
    title: 'By Train (Main Line Scenic Route)',
    route: 'Colombo Fort → Kandy / Peradeniya → Nanu Oya → Haputale → Bandarawela',
    summary:
      'Bandarawela Railway Station sits directly on Sri Lanka Railways’ celebrated Main Line. Daily express services including Podi Menike and Udarata Menike wind through misty cloud forests, mountain tunnels, and tea slopes.',
    details: [
      'Typical journey from Colombo Fort: ~7.5 to 8.5 hours depending on service',
      'Typical journey from Kandy: ~4.5 to 5.5 hours; from Ella: ~25 minutes',
      'Reserve 1st or 2nd class observation seats in advance via Sri Lanka Railways',
    ],
  },
  {
    title: 'By Road (Highland Highways)',
    route: 'Colombo → Ratnapura → Balangoda → Beragala → Haputale → Bandarawela (A4 / A16)',
    summary:
      'Well-paved mountain highways connect Bandarawela to Colombo (~200 km) via the Southern/A4 highland ascent through Beragala, and to Kandy (~125 km) via Nuwara Eliya and Welimada.',
    details: [
      'From Colombo (~200 km): approx. 5.5 to 6.5 hours by car or intercity coach',
      'From Kandy (~125 km): approx. 3.5 to 4.5 hours through Nuwara Eliya (A5 / A16)',
      'Frequent SLTB and private buses operate from Bandarawela Central Bus Terminal',
    ],
  },
];

export const VISITOR_TIPS = [
  {
    label: 'Best Season to Visit',
    detail:
      'Mild temperatures year-round (16 °C – 26 °C). January to April and July to September typically offer the clearest mountain mornings for Porawagala and Lipton’s Seat.',
  },
  {
    label: 'What to Pack',
    detail:
      'Layered cotton clothing for bright midday sun, a warm sweater or windbreaker for cool evenings, and grippy walking shoes for estate footpaths and viewpoints.',
  },
  {
    label: 'Temple Etiquette',
    detail:
      'When visiting Dowa Rock Temple and local viharas, wear attire covering shoulders and knees, remove shoes and hats at sacred precincts, and keep flash photography off inside cave murals.',
  },
];
