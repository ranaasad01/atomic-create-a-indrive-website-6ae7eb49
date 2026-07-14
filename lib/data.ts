export interface NavLink {
  label: string;
  href: string;
  type: "route" | "anchor";
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", type: "route" },
  { label: "For Drivers", href: "/for-drivers", type: "route" },
  { label: "Safety", href: "/safety", type: "route" },
  { label: "Cities", href: "/cities", type: "route" },
];

export const BRAND = {
  name: "InDrive",
  tagline: "Ride on Your Terms",
  appStoreUrl: "#",
  googlePlayUrl: "#",
  twitter: "https://twitter.com/indrive",
  instagram: "https://instagram.com/indrive",
  facebook: "https://facebook.com/indrive",
  linkedin: "https://linkedin.com/company/indrive",
  supportEmail: "support@indrive.com",
  driverEmail: "drivers@indrive.com",
};

export interface City {
  name: string;
  country: string;
  region: string;
  active: boolean;
}

export const cities: City[] = [
  { name: "New York", country: "United States", region: "North America", active: true },
  { name: "Los Angeles", country: "United States", region: "North America", active: true },
  { name: "Mexico City", country: "Mexico", region: "Latin America", active: true },
  { name: "São Paulo", country: "Brazil", region: "Latin America", active: true },
  { name: "Bogotá", country: "Colombia", region: "Latin America", active: true },
  { name: "Lima", country: "Peru", region: "Latin America", active: true },
  { name: "Cairo", country: "Egypt", region: "Middle East & Africa", active: true },
  { name: "Lagos", country: "Nigeria", region: "Middle East & Africa", active: true },
  { name: "Nairobi", country: "Kenya", region: "Middle East & Africa", active: true },
  { name: "Almaty", country: "Kazakhstan", region: "Central Asia", active: true },
  { name: "Tashkent", country: "Uzbekistan", region: "Central Asia", active: true },
  { name: "Tbilisi", country: "Georgia", region: "Eastern Europe", active: true },
  { name: "Yerevan", country: "Armenia", region: "Eastern Europe", active: true },
  { name: "Dhaka", country: "Bangladesh", region: "South Asia", active: true },
  { name: "Karachi", country: "Pakistan", region: "South Asia", active: true },
  { name: "Jakarta", country: "Indonesia", region: "Southeast Asia", active: true },
];

export type TestimonialType = {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  rating: number;
  avatar: string;
};

export const testimonials: TestimonialType[] = [
  {
    id: "t1",
    name: "Maria Santos",
    role: "Rider",
    city: "São Paulo",
    quote:
      "I saved 30% on my daily commute the first week. Being able to propose my own fare changed everything.",
    rating: 5,
    avatar: "https://images.squarespace-cdn.com/content/v1/660c1c59f0a4a4346ddcfa24/a707c0ca-39e9-4a9d-ab1b-1ab211ff8b9c/EstudioMariaSantos187795.jpg",
  },
  {
    id: "t2",
    name: "Ahmed Hassan",
    role: "Driver",
    city: "Cairo",
    quote:
      "I earn more because I choose which rides to accept. No algorithm cutting my income without explanation.",
    rating: 5,
    avatar: "https://upload.wikimedia.org/wikipedia/commons/4/41/Ahmed_Hassan_Mahgoub_1.jpg",
  },
  {
    id: "t3",
    name: "Carlos Rivera",
    role: "Rider",
    city: "Bogotá",
    quote:
      "The negotiation feature is genius. Drivers are friendlier too because the deal is fair for both sides.",
    rating: 5,
    avatar: "https://www.ladygunn.com/wp-content/uploads/2021/06/CARLOS_RIVERA_F02_042-scaled-e1622838016931.jpg",
  },
  {
    id: "t4",
    name: "Asel Nurova",
    role: "Driver",
    city: "Almaty",
    quote:
      "I switched from another platform six months ago. My monthly earnings went up by 40% and I work fewer hours.",
    rating: 5,
    avatar: "https://media.licdn.com/dms/image/v2/C4D03AQEIHmf6OJyNqw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1659463317540?e=2147483647&v=beta&t=A8YLAmhTAJEt0E8XcrTRlRlkKLELXTKV34zAoDeUa50",
  },
];