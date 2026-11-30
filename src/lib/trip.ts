import type { TripInfo, TripStop, TripTakeaway } from "./types";

/*
 * Educational trip content — BSIT Davao Day Tour (Nov 25, 2026), from the official itinerary.
 * Takeaways and the quote are written as reflections: edit them to say what YOU took away.
 * To add photos: put files in /public/images/trip/ and set `image: "/images/trip/your-photo.jpg"` on a stop.
 * Stops without an image show their emoji icon instead.
 */

export const tripInfo: TripInfo = {
  title: "Davao Day Tour",
  destination: "Davao City, Philippines",
  dates: "November 25, 2026 · 1 day",
  organizer: "BSIT · Holy Cross of Davao College",
  summary:
    "One day, two tech companies. Our BSIT class left the classroom to see how software gets built at Jairosoft and how the infrastructure behind it runs inside the VITRO data center.",
  stats: [
    { value: "1", label: "Day" },
    { value: "2", label: "Companies" },
    { value: "47", label: "Students" },
    { value: "9.5", label: "Hours" },
  ],
};

export const tripStops: TripStop[] = [
  {
    time: "7:30 AM",
    title: "Assembly & Send-off",
    place: "HCDC Campus",
    icon: "🚌",
    accent: "purple",
    desc: "We assembled at the HCDC campus, met our tour guides, and boarded the bus — 47 BSIT students and one faculty adviser heading out for a full day of company visits.",
    highlights: ["Meet the tour guides", "Bus assignments", "Depart 8:00 AM"],
    image: "/images/trip/SCHOOL.jpg",
    imageAlt: "Holy Cross of Davao College campus building",
  },
  {
    time: "9:00 AM",
    title: "Jairosoft, Inc.",
    place: "Davao City",
    icon: "💻",
    accent: "cyan",
    desc: "Our first company visit was Jairosoft, a software firm built around Agile teams of Sitecore-certified architects, project managers, full-stack developers, and test engineers. We saw how they run projects with Scrum and SAFe, design systems using SOLID principles, Domain-Driven Design, and N-tier architecture, and build on ASP.NET Core, C#, and Azure — with QA covering test-driven development, unit testing, and Selenium.",
    highlights: ["Agile · Scrum · SAFe", "ASP.NET Core · C# · Azure", "TDD & QA"],
    image: "/images/trip/received_1846336103280763.jpeg",
    imageAlt: "Our BSIT class group photo outside the Jairosoft building beside the tour bus",
  },
  {
    time: "12:00 PM",
    title: "Lunch Break",
    place: "Buffet 101, SM Lanang",
    icon: "🍽️",
    accent: "pink",
    desc: "A well-earned eat-all-you-can buffet at Buffet 101 in SM Lanang — and a chance to compare notes on the morning's visit before heading to the data center.",
    highlights: ["International buffet", "Recap with classmates"],
    image: "/images/trip/received_1676469980637427.jpeg",
    imageAlt: "Classmates posing around the table at Buffet 101",
  },
  {
    time: "2:00 PM",
    title: "PLDT VITRO, Inc.",
    place: "PLDT InnoLab & VITRO Data Center",
    icon: "🗄️",
    accent: "red",
    desc: "We started with a presentation at PLDT InnoLab, then toured the VITRO data center in small batches of ten. VITRO, a subsidiary of ePLDT under the PLDT Group, is the country's leading hyperscale data center provider — delivering secure, reliable, and compliant infrastructure for enterprises, hyperscalers, and telcos.",
    highlights: ["PLDT InnoLab presentation", "Data center tour", "Hyperscale infrastructure"],
    image: "/images/trip/received_2077857692870183.jpeg",
    imageAlt: "Our batch with VITRO staff in front of the VITRO Davao and ePLDT sign",
  },
];

export const tripTakeaways: TripTakeaway[] = [
  { icon: "🧭", title: "Theory has a home", desc: "Design patterns, SOLID, and Agile stopped being exam topics once we saw a real team using them every day." },
  { icon: "🧪", title: "Quality is a team", desc: "Jairosoft treats testing as its own discipline — TDD, unit tests, and automation are built in, not bolted on." },
  { icon: "🏗️", title: "The cloud is physical", desc: "Walking through VITRO showed that every app we build depends on power, cooling, and security in a real building." },
  { icon: "🌱", title: "A clearer direction", desc: "Seeing both software and infrastructure up close helped me picture where I want to fit in the industry." },
];

export const tripQuote = {
  text: "The trip didn't just show me where tech is going — it showed me where I fit in it.",
  author: "Personal reflection, Davao Day Tour",
};
