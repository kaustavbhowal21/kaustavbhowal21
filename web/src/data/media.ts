export interface VlogChapter {
  time: string;
  seconds: number;
  title: string;
  note: string;
}

export interface VlogEntry {
  slug: string;
  number: string;
  title: string;
  date: string;
  duration: string;
  location: string;
  summary: string;
  tags: string[];
  posterGradient: string;
  videoUrl?: string; // Ready for Cloudflare R2 / Mux / YouTube ID
  chapters: VlogChapter[];
}

export interface PhotoAlbum {
  slug: string;
  title: string;
  date: string;
  location: string;
  coordinates: [number, number]; // [lat, lng]
  category: "Campus Life" | "Competitions" | "Sports & Culture";
  camera: string;
  story: string;
  frames: {
    id: string;
    caption: string;
    aspect: "wide" | "square" | "tall";
    palette: string;
    note: string;
  }[];
}

export interface AtlasLocation {
  id: string;
  city: string;
  coordinates: { x: number; y: number }; // Percentage coordinates on stylized India geo-canvas
  title: string;
  period: string;
  highlights: string[];
  relatedLink: string;
}

export const vlogs: VlogEntry[] = [
  {
    slug: "iitg-to-chennai-quantfest-and-bombay",
    number: "VLOG #03",
    title: "From IIT Guwahati to Chennai QuantFest & IIT Bombay Finals",
    date: "2026-10-18",
    duration: "06:42",
    location: "Guwahati · Chennai · Mumbai",
    summary:
      "Behind the scenes of flying straight from semester labs to the IICPC QuantFest Grand Finale in Chennai and AMS Derive Convergence Finals at IIT Bombay.",
    tags: ["QuantFest", "AMS Derive", "Travel", "IITG"],
    posterGradient: "linear-gradient(135deg, #1E3A5F 0%, #E04F33 100%)",
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Hostel Packing & Last-Minute Probability Review",
        note: "Reviewing Markov chains and expected value shortcuts at 1:30 AM before the morning flight.",
      },
      {
        time: "02:14",
        seconds: 134,
        title: "Inside the IICPC QuantFest Grand Finale (Chennai)",
        note: "Qualifying top 57 out of 11,000+ in Prelims and walking into the on-site Chennai arena.",
      },
      {
        time: "04:40",
        seconds: 280,
        title: "IIT Bombay AMS Derive — Securing Rank 4",
        note: "Reflections on intense problem-solving rounds, meeting quant peers, and Mumbai campus walks.",
      },
    ],
  },
  {
    slug: "icpc-regionals-chal-gaya-toh-theek",
    number: "VLOG #02",
    title: "ICPC Asia Regionals with Team 'chal gaya toh theek'",
    date: "2026-09-25",
    duration: "08:15",
    location: "Kanpur & Amritapuri",
    summary:
      "3 keyboards? No—1 keyboard, 3 brains, 5 hours of pressure. Documenting team strategy, balloon moments, and debugging segment trees under contest clock.",
    tags: ["ICPC", "Competitive Programming", "Vlog"],
    posterGradient: "linear-gradient(135deg, #0F172A 0%, #2563EB 100%)",
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Final Regional Selection Pool (Rank 15)",
        note: "How our IITG squad prepared through 5-hour mock regionals.",
      },
      {
        time: "03:05",
        seconds: 185,
        title: "Contest Morning & Balloon Rush",
        note: "First AC on graph connectivity and deciding when to pivot off a tricky DP.",
      },
      {
        time: "06:12",
        seconds: 372,
        title: "Post-Contest Debrief & Late-Night Chai",
        note: "What we learned about stress-testing solutions before submitting.",
      },
    ],
  },
  {
    slug: "manthan-dance-gold-and-hostel-nights",
    number: "VLOG #01",
    title: "2 AM Rehearsals to Manthan Gold Medal — IITG Cultural GC",
    date: "2026-04-12",
    duration: "05:18",
    location: "IIT Guwahati",
    summary:
      "Why balancing 9.90 SPI semesters with hostel group dance practices and intra-batch football kept year one unforgettable.",
    tags: ["Manthan", "Dance", "Campus Life"],
    posterGradient: "linear-gradient(135deg, #31102F 0%, #E04F33 100%)",
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Post-Lab Rehearsal Grind",
        note: "Walking straight from CS1214 OOP labs to choreography practice.",
      },
      {
        time: "02:30",
        seconds: 150,
        title: "Stage Lights & Auditorium Energy",
        note: "Synchronized formation cues and the roar when results were announced.",
      },
    ],
  },
];

export const photoAlbums: PhotoAlbum[] = [
  {
    slug: "iitg-campus-monsoon-and-labs",
    title: "IIT Guwahati — Monsoon Mornings & FPGA Nights",
    date: "Oct. 2026",
    location: "Guwahati, Assam",
    coordinates: [26.1879, 91.6916],
    category: "Campus Life",
    camera: "35mm · f/2.0 (Placeholder Gallery Ready for R2 Uploads)",
    story:
      "Misty walks past Serpentine Lake, late-night Vivado synthesis runs, and whiteboard sketches before Coding Club sessions.",
    frames: [
      {
        id: "f1",
        caption: "Misty dawn over Serpentine Lake before 8 AM CS1215 Digital Design",
        aspect: "wide",
        palette: "linear-gradient(135deg, #1E3A5F 0%, #3B82F6 55%, #93C5FD 100%)",
        note: "Campus Landscape",
      },
      {
        id: "f2",
        caption: "Artix-7 FPGA board running custom RV32IM Battle Tanks over UART",
        aspect: "square",
        palette: "linear-gradient(135deg, #0F172A 0%, #0EA5E9 100%)",
        note: "Hardware Lab",
      },
      {
        id: "f3",
        caption: "Whiteboard DP state transitions after Coding Club mentoring",
        aspect: "square",
        palette: "linear-gradient(135deg, #27272A 0%, #F59E0B 100%)",
        note: "CP Module",
      },
    ],
  },
  {
    slug: "manthan-and-football-gc",
    title: "Manthan Dance Gold & Intra-Batch Football Silver",
    date: "Mar. 2026",
    location: "IIT Guwahati",
    coordinates: [26.1912, 91.6941],
    category: "Sports & Culture",
    camera: "50mm · Floodlights & Stage",
    story:
      "Life outside the terminal: winning Gold in Inter-Hostel Group Dance at Manthan and battling to Silver under the football ground floodlights.",
    frames: [
      {
        id: "m1",
        caption: "Inter-Hostel Group Dance Finale — Gold Medal Formation",
        aspect: "wide",
        palette: "linear-gradient(135deg, #7C2D12 0%, #E04F33 65%, #FDBA74 100%)",
        note: "Manthan GC",
      },
      {
        id: "m2",
        caption: "Floodlit semi-final night — Intra-Batch Football Tournament",
        aspect: "square",
        palette: "linear-gradient(135deg, #064E3B 0%, #10B981 100%)",
        note: "Football Silver",
      },
    ],
  },
  {
    slug: "national-contest-circuit",
    title: "Across India: Kolkata, Chennai, Bombay & ICPC Regionals",
    date: "2024–2026",
    location: "Kolkata · Chennai · Mumbai · Kanpur",
    coordinates: [19.1334, 72.9133],
    category: "Competitions",
    camera: "Travel Photo Log",
    story:
      "Every contest pin holds a story—from ISI Kolkata INMO training camp in 2024 to ICPC Kanpur/Amritapuri, Chennai QuantFest, and IIT Bombay Derive.",
    frames: [
      {
        id: "c1",
        caption: "Convergence Finals Day at IIT Bombay — AMS Derive Rank 4",
        aspect: "wide",
        palette: "linear-gradient(135deg, #1E1B4B 0%, #6366F1 100%)",
        note: "IIT Bombay",
      },
      {
        id: "c2",
        caption: "IICPC QuantFest Grand Finale badge & Chennai campus walk",
        aspect: "square",
        palette: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 100%)",
        note: "Chennai",
      },
    ],
  },
];

export const atlasLocations: AtlasLocation[] = [
  {
    id: "kolkata",
    city: "Kolkata",
    coordinates: { x: 69, y: 51 },
    title: "RMO State Topper & INMO Camp",
    period: "2023–2025",
    highlights: ["RMO 2024 State Topper (83/102)", "INMO Training Camp at ISI Kolkata", "WBJEE AIR 86"],
    relatedLink: "/academics",
  },
  {
    id: "guwahati",
    city: "IIT Guwahati",
    coordinates: { x: 83, y: 37 },
    title: "Home Base — B.Tech. CSE",
    period: "2025–2029",
    highlights: ["CPI 9.71 (Sem I 9.51, Sem II 9.90)", "Senior Coordinator, CP Module", "Manthan Gold & Football Silver"],
    relatedLink: "/academics",
  },
  {
    id: "kanpur",
    city: "Kanpur",
    coordinates: { x: 52, y: 38 },
    title: "ICPC Asia Kanpur Regionals",
    period: "2026",
    highlights: ["Team 'chal gaya toh theek'", "Rank 15 Final Selection Pool"],
    relatedLink: "/media",
  },
  {
    id: "mumbai",
    city: "IIT Bombay",
    coordinates: { x: 28, y: 60 },
    title: "AMS Derive '26 Finals",
    period: "2026",
    highlights: ["Rank 4 / 2,500+ Nationally", "Quant Finance & Problem-Solving"],
    relatedLink: "/work",
  },
  {
    id: "chennai",
    city: "Chennai",
    coordinates: { x: 53, y: 78 },
    title: "IICPC QuantFest Grand Finale",
    period: "2026",
    highlights: ["Rank 49 / 600+ Regionals", "Rank 57 / 11,000+ Prelims"],
    relatedLink: "/media",
  },
  {
    id: "amritapuri",
    city: "Amritapuri",
    coordinates: { x: 40, y: 86 },
    title: "ICPC Asia Amritapuri Regionals",
    period: "2026",
    highlights: ["Onsite Regional Contestant", "5-Hour Algorithmic Contest"],
    relatedLink: "/media",
  },
];
