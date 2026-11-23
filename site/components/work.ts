import nintai from './images/nintai';
import viral from './images/viral';
import atelier from './images/atelier';
import micheal from './images/micheal';
import mf from './images/mf';
import fady from './images/fady';
import performa from './images/performa';
import rakoty from './images/rakoty';
import realestate from './images/realestate';
import amr from './images/amr';
import nofal from './images/nofal';
import unigine from './images/unigine';
import romanov from './images/romanov';
import enserv from './images/enserv';
import weather from './images/weather';
import developer from './images/developer';
import designer from './images/designer';
type Work = {id:string; number:string; name:string; category:string; image?:string; alt:string; url:string; stack:string; summary:string; role:string; note?:string; status?:string};
export const work:Work[]=[
  {
    "id": "nintai",
    "number": "01",
    "name": "The NINTAI Method",
    "category": "Client websites",
    "image": nintai,
    "alt": "NINTAI fitness website with cream background, burgundy typography and illustrated strength-training hero",
    "url": "https://www.thenintaimethod.com/",
    "stack": "Next.js · TypeScript · Tailwind CSS",
    "summary": "A personal-training and wellness website with a calm visual identity and clear routes into services and enquiries.",
    "role": "I built the original public-facing website frontend."
  },
  {
    "id": "viral",
    "number": "02",
    "name": "The Viral Empire",
    "category": "Client websites",
    "image": viral,
    "alt": "The Viral Empire agency homepage with black and purple styling and a bold content-marketing headline",
    "url": "https://theviralempire.agency",
    "stack": "React · JavaScript · CSS",
    "summary": "A media-agency website presenting short-form content, creative services and project examples.",
    "role": "I implemented the React website frontend for a referred client.",
    "note": "My work is the website implementation, not the video or advertising content displayed inside it."
  },
  {
    "id": "atelier",
    "number": "03",
    "name": "Lovely Atelier",
    "category": "Application demos",
    "url": "https://github.com/magdy-jacob/atelier-management",
    "stack": "",
    "summary": "A dress-rental management demo with catalogue, bookings, returns, payment tracking and staff roles.",
    "role": "Developed with AI assistance using Next.js, TypeScript, Tailwind CSS and Supabase.",
    "note": "Demo data. The app is access-protected, so this card opens the public source code rather than promising visitor access.",
    "status": "AI-assisted demo · source code",
    "alt": "Lovely Atelier synthetic demo catalogue, pink layout and six dress cards",
    "image": atelier
  },
  {
    "id": "micheal",
    "number": "04",
    "name": "Micheal Jacob",
    "category": "Creative portfolios",
    "image": micheal,
    "alt": "Micheal Jacob video-editor portfolio, black page with large white type and selected video work",
    "url": "https://michealjacob.netlify.app/",
    "stack": "HTML · CSS · JavaScript",
    "summary": "A video-editor portfolio that brings selected work and service information into one place.",
    "role": "Frontend implementation and site customization for a creative portfolio.",
    "note": "The films, images and creative work belong to their respective creators."
  },
  {
    "id": "mf",
    "number": "05",
    "name": "Marketing Flash",
    "category": "Website contributions",
    "url": "https://marketing-flash.vercel.app/",
    "stack": "",
    "summary": "An additional website project I worked on.",
    "role": "Website contribution. Detailed role and stack are not specified here.",
    "note": "Website presentation only. Displayed agency metrics and work are not independently verified.",
    "alt": "Marketing Flash website preview",
    "image": mf
  },
  {
    "id": "fady",
    "number": "06",
    "name": "Fady Adel",
    "category": "Creative portfolios",
    "url": "https://fadyadelprotfolio.netlify.app",
    "stack": "",
    "summary": "Video-editor portfolio with selected work and service information.",
    "role": "I worked on this website. Specific implementation details are not listed here.",
    "note": "Website contribution, not ownership of the featured films or creative work.",
    "alt": "Fady Adel website preview",
    "image": fady
  },
  {
    "id": "performa",
    "number": "07",
    "name": "Performa",
    "category": "Frontend showcases",
    "image": performa,
    "alt": "Performa car-listing website with a Bentley hero photograph, white navigation and red buttons",
    "url": "https://performashowroom.netlify.app",
    "stack": "HTML · CSS · JavaScript",
    "summary": "A car-listing frontend with vehicle presentation and promotional landing-page sections.",
    "role": "Frontend customization and implementation of a template-based vehicle website.",
    "note": "Frontend showcase, not a claim of a completed booking or payment backend. The source identifies Themesflat as the template author."
  },
  {
    "id": "rakoty",
    "number": "08",
    "name": "Rakoty Language School",
    "category": "Frontend showcases",
    "image": rakoty,
    "alt": "Rakoty school website with navy and orange type, playful illustration accents and a student photograph",
    "url": "https://rakoty.netlify.app/",
    "stack": "HTML · CSS · JavaScript",
    "summary": "An information website presenting a school, its mission and routes to admissions and contact information.",
    "role": "Frontend implementation and customization of the school website."
  },
  {
    "id": "realestate",
    "number": "09",
    "name": "Real Estate Development",
    "category": "Website contributions",
    "url": "https://real-estate-dev-theta.vercel.app/",
    "stack": "",
    "summary": "A video-led real-estate presentation with bilingual content.",
    "role": "I worked on this website. Detailed role and stack are not specified here.",
    "note": "Website presentation only. No claim of a complete property platform or original ownership of all media.",
    "status": "Website contribution",
    "alt": "Real Estate Development website preview",
    "image": realestate
  },
  {
    "id": "amr",
    "number": "10",
    "name": "Amr Portfolio",
    "category": "Creative portfolios",
    "image": amr,
    "alt": "Amr portfolio homepage with a pale background, coral heading and portrait at a laptop",
    "url": "https://amr-cv.netlify.app/",
    "stack": "HTML · CSS · JavaScript",
    "summary": "A personal work showcase for a creative professional, with project and contact sections.",
    "role": "I created the portfolio website to help present the owner's work.",
    "note": "Website implementation only. The portfolio owner created the featured creative work."
  },
  {
    "id": "nofal",
    "number": "11",
    "name": "Ahmad Nofal",
    "category": "Website contributions",
    "url": "https://ahmadnofal.pro",
    "stack": "",
    "summary": "A promotional website presenting investment and education content.",
    "role": "I worked on this website. My exact contribution and technology stack are not specified here.",
    "note": "Website presentation and contribution only. Financial and education claims belong to the site owner.",
    "alt": "Ahmad Nofal website preview",
    "image": nofal
  },
  {
    "id": "unigine",
    "number": "12",
    "name": "Unigine",
    "category": "Frontend showcases",
    "url": "https://uniginegame.netlify.app",
    "stack": "",
    "summary": "A purple gaming landing page with tournament and community sections.",
    "role": "I worked on this landing-page website.",
    "note": "A landing-page showcase, not a claim of an operating gaming or tournament platform.",
    "status": "Landing-page showcase",
    "alt": "Unigine website preview",
    "image": unigine
  },
  {
    "id": "romanov",
    "number": "13",
    "name": "Romanov Store",
    "category": "Frontend showcases",
    "url": "https://romanov-store.netlify.app",
    "stack": "",
    "summary": "A food-store frontend with product presentation and a sample shopping-cart interface.",
    "role": "I worked on this website frontend.",
    "note": "Practice/showcase interface. Checkout and ordering were not verified.",
    "status": "Frontend showcase",
    "alt": "Romanov Store website preview",
    "image": romanov
  },
  {
    "id": "enserv",
    "number": "14",
    "name": "ENSERV | Sign-in Interface",
    "category": "Frontend showcases",
    "url": "https://signinenserv.netlify.app",
    "stack": "",
    "summary": "A sign-in and verification interface associated with my ENSERV frontend work.",
    "role": "Frontend interface work. Backend business logic and authentication services are not claimed.",
    "note": "This page demonstrates the sign-in UI, not a complete working HR or authentication system.",
    "status": "Interface only",
    "alt": "ENSERV | Sign-in Interface website preview",
    "image": enserv
  },
  {
    "id": "weather",
    "number": "15",
    "name": "Weather Cloud",
    "category": "Frontend showcases",
    "url": "https://weathercloudmain.netlify.app",
    "stack": "",
    "summary": "A weather interface with an Alexandria default view.",
    "role": "I worked on this weather interface.",
    "note": "The checked page displayed a January 2025 default. Live data and search need revalidation.",
    "status": "Live data not verified",
    "alt": "Weather Cloud website preview",
    "image": weather
  },
  {
    "id": "developer",
    "number": "16",
    "name": "Magdy | Developer Portfolio",
    "category": "Personal portfolios",
    "url": "https://magdy-jacob.netlify.app",
    "stack": "",
    "summary": "An earlier developer portfolio and a record of previous presentation work.",
    "role": "My earlier personal developer portfolio.",
    "note": "Older portfolio. Testimonials and client results shown there are not repeated as verified claims here.",
    "status": "Earlier portfolio",
    "alt": "Magdy | Developer Portfolio website preview",
    "image": developer
  },
  {
    "id": "designer",
    "number": "17",
    "name": "Magdy | Design Portfolio",
    "category": "Personal portfolios",
    "url": "https://magdyjacob.netlify.app",
    "stack": "",
    "summary": "An earlier personal portfolio focused on visual and social-media design.",
    "role": "My earlier personal portfolio website.",
    "note": "A separate design-focused portfolio, not a client project.",
    "status": "Personal portfolio",
    "alt": "Magdy | Design Portfolio website preview",
    "image": designer
  }
];
