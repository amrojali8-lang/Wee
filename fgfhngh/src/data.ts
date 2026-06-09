import { ServiceItem, ReviewItem, FAQItem } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "essential-package",
    title: "Essential Valet",
    subtitle: "Complete Essential Interior & Exterior Care",
    description:
      "Our signature foundational package covering deep interior cleaning and exterior wash for a fresh, clean finish.",
    highlights: [
      "Full Interior Vacuum",
      "Wet clean of seats and carpets",
      "Clean & polish interior surfaces",
      "Two-bucket wash method",
      "Snow foam pre-wash",
      "Jet wash rinse",
      "Contact wash",
    ],
    price: "£80",
    duration: "1.5 - 2.5 Hours",
    image:
      "/src/assets/images/regenerated_image_1781002679793.jpg",
    tag: "Essential Care",
    pricingNotes: ["£100 for a 7 seater", "£105 for a van"],
  },
  {
    id: "premium-package",
    title: "Premium Valet",
    subtitle: "Steam Sanitised Cabin & Intensive Wash",
    description:
      "Deep steam cleaning and full exterior detailing for a showroom finish.",
    highlights: [
      "Full Interior Vacuum",
      "Steam cleaning of seats and carpets",
      "Steam treatment of interior surfaces",
      "Deep sanitisation & odour removal",
      "Snow foam pre-wash",
      "Jet wash rinse",
      "Contact wash",
    ],
    price: "£125",
    duration: "2.5 - 4 Hours",
    image:
      "/src/assets/images/regenerated_image_1781002676768.jpg",
    tag: "Most Popular",
    pricingNotes: ["£150 for a 7 seater", "£160 for a van"],
  },
  {
    id: "deep-clean-package",
    title: "Deep Clean",
    subtitle: "Stain & Hair Extraction Focus",
    description:
      "Deep interior cleaning removing stains, dirt and pet hair for a fresh cabin.",
    highlights: [
      "Wet vacuuming of seats and carpets",
      "Stain removal from upholstery",
      "Dog hair extraction",
      "Surface polishing",
      "Cabin freshness restoration",
    ],
    price: "£35",
    duration: "1.5 - 3 Hours",
    image:
      "/src/assets/images/regenerated_image_1781002682502.jpg",
    tag: "Interior Focus",
    pricingNotes: ["£55 for a 7 seater", "£60 for a van"],
    travelFeeNote: "A travel fee may apply depending on location.",
  },
  {
    id: "full-steam-ahead-package",
    title: "Full Steam Ahead",
    subtitle: "Comprehensive Steam Cleaning",
    description:
      "Full steam interior cleaning for deep sanitisation and long-lasting freshness.",
    highlights: [
      "Full steam interior clean",
      "Deep sanitisation",
      "Fabric & leather treatment",
      "Vent and corner cleaning",
      "Long-lasting freshness",
    ],
    price: "£75",
    duration: "2 - 3.5 Hours",
    image:
      "/src/assets/images/regenerated_image_1781002685097.jpg",
    tag: "Ultimate Freshness",
    pricingNotes: ["£90 for a 7 seater", "£95 for a van"],
    travelFeeNote: "Travel fee may apply depending on location.",
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Richard Harrison",
    carModel: "Tesla Model Y",
    rating: 5,
    comment:
      "Amazing service! My car looks brand new after detailing. Highly recommended.",
    date: "1 week ago",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120",
  },
  {
    id: "rev-2",
    author: "Sophia Sterling",
    carModel: "Volvo XC90",
    rating: 5,
    comment:
      "Interior was extremely clean. Steam cleaning made a huge difference!",
    date: "3 weeks ago",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120",
  },
  {
    id: "rev-3",
    author: "Edward Bennett",
    carModel: "BMW M3",
    rating: 5,
    comment:
      "Professional and detailed work. Very satisfied with the results.",
    date: "4 days ago",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120",
  },
];

export const WHY_CHOOSE_US_DATA = [
  {
    title: "Professional & trained detailers",
    description:
      "Experienced team using professional tools and safe cleaning methods.",
  },
  {
    title: "High-quality products & equipment",
    description:
      "We use premium cleaning materials for safe and effective detailing.",
  },
  {
    title: "Attention to every small detail",
    description:
      "We focus on deep cleaning every corner of your vehicle.",
  },
  {
    title: "Trusted local car care service in UK",
    description:
      "Reliable mobile service across Sussex and West Midlands.",
  },
];

export const FAQS_DATA = [
  {
    id: "faq-1",
    question: "Do you travel to my location?",
    answer:
      "Yes, we provide mobile car detailing at your home or workplace.",
  },
  {
    id: "faq-2",
    question: "How long does a service take?",
    answer:
      "Depending on package, it takes between 1.5 to 4 hours.",
  },
  {
    id: "faq-3",
    question: "Is your service insured?",
    answer:
      "Yes, we are fully insured for all vehicle types.",
  },
  {
    id: "faq-4",
    question: "How do I book?",
    answer:
      "You can contact us via phone, email or Instagram DM.",
  },
];