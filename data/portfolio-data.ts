export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  image: string;
  alt: string;
  url: string;
  github?: string;
  stack: string;
  summary: string;
  role: string;
  note?: string;
  status?: string;
  featured?: boolean;
}

export interface DesignConcept {
  id: string;
  name: string;
  label: string;
  summary: string;
  url: string;
  image: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export const DEVELOPER_INFO = {
  name: "Magdy Jacob",
  title: "Frontend Developer & UI/UX Engineer",
  tagline:
    "Crafting digital experiences with precision, motion, and thoughtful code.",
  location: "Alexandria, Egypt",
  status: "Available for freelance projects & full-time roles",
  github: "https://github.com/magdy-jacob",
  email: "magdyjacob0@gmail.com",
  phone: "+20 100 000 0000",
  bio: "Frontend developer specializing in JavaScript, TypeScript, React, and Next.js. Experienced in designing and implementing high-performance enterprise dashboards, responsive client websites, and rich interactive applications. Passionate about marrying sharp visual design with clean, accessible engineering.",
  education: {
    institution: "Alexandria University",
    faculty: "Faculty of Agriculture, Agricultural Engineering",
    period: "2023 — 2027 (Expected)",
    degree: "Bachelor of Agricultural Engineering",
  },
  stats: [
    { label: "Selected Projects", value: "17+" },
    { label: "Years Experience", value: "2+" },
    { label: "Enterprise & Client Builds", value: "100%" },
    { label: "Frontend Focus", value: "React & Next" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "atelier-suits",
    number: "01",
    name: "ATELIER — Premium Menswear",
    category: "Frontend showcases",
    image: "/images/1-atelier-suits.webp",
    alt: "ATELIER menswear site with a large Elegance Begins Here headline over an olive-toned tailoring store scene",
    url: "https://suits-xi.vercel.app/",
    github: "https://github.com/magdy-jacob/suits",
    stack: "Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Lenis",
    summary:
      "A menswear tailoring site built on a scroll-scrubbed canvas sequence: 1,110 AI-generated frames (Google Flow) of a store walkthrough drawn as the page scrolls, with pinned headings, alternating editorial blocks and three different section layouts.",
    role: "Designed and built as a portfolio demo with AI assistance; the 1,110-frame sequence was generated with Google Flow. The brand, store, products and prices are sample content.",
    note: "Demo build with AI-generated imagery. Not a real client; no real store, orders or backend.",
    status: "Demo build",
    featured: true,
  },
  {
    id: "metaleaf-prism",
    number: "02",
    name: "MetaLeaf Prism VR",
    category: "Frontend showcases",
    image: "/images/2-metaleaf-prism.webp",
    alt: "MetaLeaf Prism VR concept site with a large FUTURE VISION headline over a person wearing a VR headset",
    url: "https://vrproject-mocha.vercel.app/",
    github: "https://github.com/magdy-jacob/VR",
    stack: "Next.js · React · TypeScript · Tailwind CSS · Three.js",
    summary:
      "A concept product site for a fictional VR headset: scroll-driven hero, a drag-and-zoom 3D viewer with hotspots, a two-model comparison and an animated spec dashboard.",
    role: "I designed and built it as a concept project with AI assistance. The product, prices and stats are invented sample content.",
    note: "Concept project. Fictional product; the 3D model is Grab3D's (CC0).",
    status: "Concept project",
    featured: true,
  },
  {
    id: "nintai",
    number: "03",
    name: "The NINTAI Method",
    category: "Client websites",
    image: "/images/nintai.webp",
    alt: "NINTAI fitness website with cream background, burgundy typography and illustrated strength-training hero",
    url: "https://www.thenintaimethod.com/",
    stack: "Next.js · TypeScript · Tailwind CSS",
    summary:
      "A personal-training and wellness website with a calm visual identity and clear routes into services and enquiries.",
    role: "I built the original public-facing website frontend.",
    featured: true,
  },
  {
    id: "half-past",
    number: "04",
    name: "Half Past",
    category: "Frontend showcases",
    image: "/images/2-half-past.webp",
    alt: "Half Past coffee website with the HALF PAST wordmark over a dark roasted-coffee hero",
    url: "https://halfpastcoffee.vercel.app/",
    github: "https://github.com/magdy-jacob/halfpastcoffee",
    stack: "Next.js · TypeScript · Tailwind CSS · GSAP · Lenis",
    summary:
      "A coffee-roastery site whose scenes play as scroll-scrubbed frame sequences: four AI-rendered clips cut into 101 frames each and drawn to canvas as the page scrolls.",
    role: "Designed and built as a client demo with AI assistance; the coffee renders were generated for this build.",
    note: "Demo build with AI-generated imagery. No real orders and no backend.",
    status: "Demo build",
  },
  {
    id: "six-and-co",
    number: "05",
    name: "SIX & CO",
    category: "Frontend showcases",
    image: "/images/1-six.webp",
    alt: "SIX & CO coffee website with a dark editorial layout, a large americano cup, floating coffee beans and a price table",
    url: "https://six-and-co.vercel.app/",
    github: "https://github.com/magdy-jacob/six-and-co",
    stack: "Next.js 16 · TypeScript · Tailwind CSS 4 · Framer Motion",
    summary:
      "A coffee-brand site built around a draggable cup carousel: six drinks, each with its own colour world, copy and price table.",
    role: "Designed and built the site, including the drag, wheel and keyboard carousel.",
    note: "Portfolio demo. Drinks, prices and contact details are sample data.",
    featured: true,
  },
  {
    id: "pulseboard",
    number: "06",
    name: "PulseBoard",
    category: "Frontend showcases",
    image: "/images/2-pulseboard.webp",
    alt: "PulseBoard dark sales dashboard with KPI sparkline cards, a revenue line chart and a category bar chart",
    url: "https://pulseboard-dashboard-ten.vercel.app/",
    github: "https://github.com/magdy-jacob/pulseboard-dashboard",
    stack: "Next.js · React · TypeScript · Tailwind CSS · Motion · Recharts · Three.js",
    summary:
      "A sales analytics dashboard with animated KPI cards, revenue charts, a searchable orders table, a drag-and-drop Kanban board, a 3D weekly revenue scene and instant Arabic/English RTL switching.",
    role: "Designed and built as a portfolio app with AI assistance, then customized by me.",
    note: "All data is generated demo data. There is no backend.",
    featured: true,
  },
  {
    id: "viral",
    number: "07",
    name: "The Viral Empire",
    category: "Client websites",
    image: "/images/viral.webp",
    alt: "The Viral Empire agency homepage with black and purple styling and a bold content-marketing headline",
    url: "https://theviralempire.agency",
    stack: "HTML5 · CSS3 · JavaScript · Responsive UI",
    summary:
      "A media-agency website presenting short-form content, creative services and project examples.",
    role: "I implemented the React website frontend for a referred client.",
    note: "My work is the website implementation, not the video or advertising content displayed inside it.",
    featured: true,
  },
  {
    id: "atelier",
    number: "08",
    name: "Lovely Atelier",
    category: "Client websites",
    image: "/images/atelier.webp",
    alt: "Lovely Atelier synthetic catalogue, pink layout and six dress cards",
    url: "https://atelier-management-chi.vercel.app/",
    stack: "Next.js · TypeScript · Tailwind CSS · Supabase",
    summary:
      "A dress-rental management with catalogue, bookings, returns, payment tracking and staff roles.",
    role: "Developed with AI assistance using Next.js, TypeScript, Tailwind CSS and Supabase.",
    note: "Live demo with sample data. Source code is public on GitHub.",
    featured: true,
  },
  {
    id: "micheal",
    number: "09",
    name: "Micheal Jacob",
    category: "Creative portfolios",
    image: "/images/micheal.webp",
    alt: "Micheal Jacob video-editor portfolio, black page with large white type and selected video work",
    url: "https://michealjacob.vercel.app/",
    stack: "HTML5 · CSS3 · JavaScript",
    summary:
      "A video-editor portfolio that brings selected work and service information into one place.",
    role: "Frontend implementation and site customization for a creative portfolio.",
    note: "The films, images and creative work belong to their respective creators.",
    featured: true,
  },
  {
    id: "mf",
    number: "10",
    name: "Marketing Flash",
    category: "Website contributions",
    image: "/images/mf.webp",
    alt: "Marketing Flash website preview",
    url: "https://marketing-flash.vercel.app/",
    stack: "Next.js · TypeScript · Tailwind CSS · Responsive Design",
    summary:
      "A high-energy digital agency website highlighting marketing services, case studies, and lead generation.",
    role: "Website contribution. Frontend component layout and interactive sections.",
    note: "Website presentation only. Displayed agency metrics and work are not independently verified.",
  },
  {
    id: "fady",
    number: "11",
    name: "Fady Adel",
    category: "Creative portfolios",
    image: "/images/fady.jpg",
    alt: "Fady Adel senior video editor and motion designer portfolio, dark theme with blue 3D abstract element and Make Raw Footage Move headline",
    url: "https://fady-adel.vercel.app/",
    stack: "HTML5 · CSS3 · JavaScript",
    summary:
      "Video-editor portfolio showcasing short-form commercials, showreels, and service information.",
    role: "I worked on this website. Specific implementation details and responsive UI.",
    note: "Website contribution, not ownership of the featured films or creative work.",
  },
  {
    id: "rakoty",
    number: "12",
    name: "Rakoty Language School",
    category: "Frontend showcases",
    image: "/images/rakoty.webp",
    alt: "Rakoty school website with navy and orange type, playful illustration accents and a student photograph",
    url: "https://rakoty.netlify.app/",
    stack: "HTML5 · CSS3 · JavaScript · Responsive Design",
    summary:
      "An information website presenting a school, its educational mission, and routes to admissions and contact.",
    role: "Frontend implementation and customization of the school website.",
  },
  {
    id: "realestate",
    number: "13",
    name: "Real Estate Development",
    category: "Website contributions",
    image: "/images/realestate.webp",
    alt: "Real Estate Development website preview",
    url: "https://real-estate-dev-theta.vercel.app/",
    stack: "Next.js · Tailwind CSS · Bilingual UI",
    summary:
      "A video-led luxury real-estate presentation with bilingual content and property project showcases.",
    role: "Frontend architecture and responsive interface layout.",
    note: "Website presentation only. No claim of a complete property platform or original ownership of all media.",
  },
  {
    id: "amr",
    number: "14",
    name: "Amr Portfolio",
    category: "Creative portfolios",
    image: "/images/amr.webp",
    alt: "Amr portfolio homepage with a pale background, coral heading and portrait at a laptop",
    url: "https://amr-cv.netlify.app/",
    stack: "HTML5 · CSS3 · JavaScript",
    summary:
      "A personal work showcase for a creative professional, with project and contact sections.",
    role: "I created the portfolio website to help present the owner's work.",
    note: "Website implementation only. The portfolio owner created the featured creative work.",
  },
  {
    id: "nofal",
    number: "15",
    name: "Ahmad Nofal",
    category: "Client websites",
    image: "/images/nofal.webp",
    alt: "Ahmad Nofal website preview",
    url: "https://ahmadnofal.pro",
    stack: "HTML5 · CSS3 · JavaScript",
    summary:
      "A promotional website presenting investment and education content with modern typography and sleek CTA sections.",
    role: "Frontend contribution and responsive layout integration.",
    note: "Website presentation and contribution only. Financial and education claims belong to the site owner.",
  },
  {
    id: "weather",
    number: "16",
    name: "Weather Cloud",
    category: "Frontend showcases",
    image: "/images/weather.webp",
    alt: "Weather Cloud website preview",
    url: "https://weathercloudmain.netlify.app",
    stack: "JavaScript · Weather API · CSS3",
    summary:
      "A weather interface featuring live forecast cards with an Alexandria default meteorological view.",
    role: "I worked on this weather interface.",
    note: "The checked page displayed a January 2025 default. Live data and search need revalidation.",
    status: "Live data showcase",
  },
  {
    id: "developer",
    number: "17",
    name: "Magdy | Developer Portfolio",
    category: "Personal portfolios",
    image: "/images/developer.webp",
    alt: "Magdy | Developer Portfolio website preview",
    url: "https://magdy-jacob.netlify.app",
    stack: "HTML5 · CSS3 · JavaScript",
    summary:
      "An earlier developer portfolio and a record of previous frontend presentation work.",
    role: "My earlier personal developer portfolio.",
    note: "Older portfolio. Testimonials and client results shown there are not repeated as verified claims here.",
    status: "Earlier portfolio",
  },
  {
    id: "designer",
    number: "18",
    name: "Magdy | Design Portfolio",
    category: "Personal portfolios",
    image: "/images/designer.webp",
    alt: "Magdy | Design Portfolio website preview",
    url: "https://magdyjacob.netlify.app",
    stack: "HTML5 · CSS3 · Visual Design",
    summary:
      "An earlier personal portfolio focused on visual and social-media design compositions.",
    role: "My earlier personal portfolio website.",
    note: "A separate design-focused portfolio, not a client project.",
    status: "Personal portfolio",
  },
  {
    id: "mj-move",
    number: "19",
    name: "MJ Movie",
    category: "Frontend showcases",
    image: "/images/1-mj-move.webp",
    alt: "MJ Movie movie-browser site with a Clayface hero banner and a What's Popular row of film posters",
    url: "https://mj-move.vercel.app/",
    stack: "Vue 3 · Vue Router · Axios · Bootstrap · TMDB API",
    summary:
      "A movie browser: hero slider, search, and genre and language browsing, with a detail page per film, all fed live from the TMDB API.",
    role: "I built the whole app: routing, the API layer, the sliders and the responsive layouts.",
    note: "Private repo. Film data and artwork come from TMDB.",
    status: "Personal project",
  },
];

export const DESIGNS: DesignConcept[] = [
  {
    id: "car-showroom",
    name: "Car Showroom",
    label: "UI layouts · light & dark",
    summary:
      "Vehicle browsing, category and detail layouts, plus shop, contact and account screens in light and dark variants.",
    url: "https://www.figma.com/design/LOLAnyZoYK6RhxCjT9Hq3N/Car-ShowRoom?node-id=0-1",
    image: "/images/figma-car-showroom.webp",
  },
  {
    id: "pet-care",
    name: "Pet Care",
    label: "Wireframe study",
    summary:
      "A navy, yellow and cream interface study covering a home page, shopping cart, product details and a product grid.",
    url: "https://www.figma.com/design/B8ClBuLcBgeRMg1QGwNzPJ/Pet-care?node-id=0-1",
    image: "/images/figma-pet-care.webp",
  },
  {
    id: "venom-spiderman",
    name: "Venom × Spider-Man",
    label: "Hero concept · light & dark",
    summary:
      "A two-variant landing-page hero study with contrasting light and dark compositions, bold editorial typography, and superhero character art balance.",
    url: "https://www.figma.com/design/wwuuz8z2BPzB6bdkHuMATu/Spiderman-x-Venom--Hero-section-free-download--Community-?node-id=0-1",
    image: "/images/figma-spiderman.webp",
  },
  {
    id: "nike-concept",
    name: "Nike website concept",
    label: "Brand concept · FigJam",
    summary:
      "A green-and-yellow storefront concept with a hero, product highlights and collection cards. A design study, not a working shop.",
    url: "https://www.figma.com/board/WtvBSaq7n0vJUKQkEHIK3r/Whiteboard---NIKE-WEBSITE?node-id=0-1",
    image: "/images/figma-nike.webp",
  },
];

export const TEAM_PROJECT = {
  title: "TechTrack",
  client: "Space Tech · Team Project",
  period: "Jul – Oct 2025",
  description:
    "A collaborative technology-learning roadmap platform built alongside frontend, UI/UX, and .NET backend teammates.",
  highlights: [
    "Built roadmap visualization and learning progress interfaces.",
    "Integrated REST APIs with Axios and central React Context state.",
    "Engineered full Arabic & English internationalization using react-i18next.",
    "Developed interactive homepage animations and coordinated Git branch merges across the frontend team.",
  ],
  stack: "React · Vite · Tailwind CSS · Axios · React Context · i18n",
  github: "https://github.com/magdy-jacob/TechTrack",
  note: "Training project, not a solo build. Backend was reported offline during review; source code is provided rather than a promised live demo.",
};

export const EXPERIENCES: Experience[] = [
  {
    company: "ENSERV",
    role: "Frontend Developer",
    period: "Aug 2023 – Mar 2025",
    location: "Remote (Egypt / Qatar)",
    description:
      "Built and maintained responsive HTML, CSS, and JavaScript interfaces for an enterprise business management suite: dashboards, KPI cards, financial reports, interactive project calendars, leave requests, and multi-stage approval workflows. Collaborated with a PHP/Laravel backend engineering team.",
    skills: [
      "HTML5 / CSS3",
      "JavaScript",
      "Enterprise Dashboards",
      "ERP / KPI UI",
      "Laravel API Collaboration",
    ],
  },
  {
    company: "Independent Client Work",
    role: "Frontend Developer & UI Builder",
    period: "2024 – Present",
    location: "Alexandria, Egypt",
    description:
      "Designed and implemented bespoke websites for individual creative professionals, personal trainers, digital agencies, and startups. Focused on fast load times, mobile-first layouts, and high-impact visual presentation.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Client Delivery",
    ],
  },
  {
    company: "Space Tech",
    role: "Frontend Track & Team Project (TechTrack)",
    period: "Jul – Oct 2025",
    location: "Egypt",
    description:
      "Completed intensive frontend training, culminating in the TechTrack collaborative project. Built roadmap pages, Axios API clients, Arabic/English bilingual localization, and orchestrated Git feature branches.",
    skills: ["React", "Vite", "Axios", "i18next", "Git Teamwork"],
  },
  {
    company: "Alexandria University",
    role: "Bachelor of Agricultural Engineering",
    period: "2023 – 2027 (Expected)",
    location: "Alexandria, Egypt",
    description:
      "Faculty of Agriculture. Developing strong analytical and problem-solving fundamentals alongside autonomous software engineering endeavors.",
    skills: [
      "Engineering Fundamentals",
      "Analytical Problem Solving",
      "Systems Thinking",
    ],
  },
];

export const CAPABILITIES: Capability[] = [
  {
    number: "01",
    title: "Next.js & React Engineering",
    description:
      "Production-grade, scalable web applications built with TypeScript, App Router, and server/client component boundaries for high performance.",
    details: [
      "Next.js App Router & SSR",
      "TypeScript Type Safety",
      "API Integration (REST / Axios)",
      "State Management & React Hooks",
    ],
  },
  {
    number: "02",
    title: "UI/UX & Framer Motion",
    description:
      "Fluid, intentional micro-interactions and smooth page transitions that elevate user engagement without hurting accessibility or FPS.",
    details: [
      "Framer Motion (motion/react)",
      "Micro-interactions & Hover States",
      "Scroll-triggered Animations",
      "Reduced Motion Compliance",
    ],
  },
  {
    number: "03",
    title: "Modern Tailwind & Design Systems",
    description:
      "Maintainable design tokens, responsive typography scales, dark/light contrast mastery, and reusable UI components.",
    details: [
      "Tailwind CSS v4 & Custom Tokens",
      "Mobile-First Responsive Layouts",
      "Dark & Warm Light Themes",
      "WCAG AA Accessible Contrast",
    ],
  },
  {
    number: "04",
    title: "Enterprise Dashboards & Portals",
    description:
      "Experience translating complex business data into clear, actionable interfaces with tables, status pills, charts, and approval flows.",
    details: [
      "Dashboard & KPI Presentation",
      "Data Tables & Filters",
      "Multi-step Approval Flows",
      "Cross-team Collaboration",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover & Architecture",
    description:
      "Understanding requirements, mapping user journeys, defining component architecture, and choosing the right tech stack.",
  },
  {
    number: "02",
    title: "Build & Animate",
    description:
      "Writing clean, semantic, and modular code with Tailwind CSS and Framer Motion, bringing visual concepts into crisp reality.",
  },
  {
    number: "03",
    title: "Optimize & Ship",
    description:
      "Auditing responsive behavior across devices, tuning Core Web Vitals, testing accessibility, and deploying with confidence.",
  },
];
