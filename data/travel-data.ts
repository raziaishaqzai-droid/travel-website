export const destinations = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    continent: "Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    price: 1200,
    rating: 4.8,
    description: "The City of Light beckons with iconic landmarks and romantic ambiance."
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    price: 1500,
    rating: 4.9,
    description: "A fascinating blend of traditional temples and cutting-edge technology."
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    price: 1800,
    rating: 4.7,
    description: "Experience luxury and innovation in this desert oasis."
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: 2500,
    rating: 5.0,
    description: "Paradise on Earth with crystal-clear waters and pristine beaches."
  },
  {
    id: "new-york",
    name: "New York",
    country: "USA",
    continent: "North America",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    price: 1400,
    rating: 4.6,
    description: "The city that never sleeps offers endless possibilities."
  },
  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    continent: "Europe",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    price: 1100,
    rating: 4.8,
    description: "Ancient history meets vibrant modern life in the Eternal City."
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    price: 900,
    rating: 4.7,
    description: "Tropical paradise known for beaches, temples, and rice terraces."
  },
  {
    id: "sydney",
    name: "Sydney",
    country: "Australia",
    continent: "Oceania",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80",
    price: 1600,
    rating: 4.5,
    description: "Stunning harbor, iconic opera house, and beautiful beaches."
  }
];

export const hotels = [
  {
    id: "grand-paris",
    name: "Grand Hotel Paris",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    price: 350,
    rating: 4.9,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant"],
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  {
    id: "tokyo-imperial",
    name: "Tokyo Imperial Hotel",
    location: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    price: 420,
    rating: 4.8,
    amenities: ["WiFi", "Gym", "Restaurant", "Business Center"],
    coordinates: { lat: 35.6762, lng: 139.6503 }
  },
  {
    id: "burj-dubai",
    name: "Burj Al Arab",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    price: 1200,
    rating: 5.0,
    amenities: ["WiFi", "Pool", "Spa", "Beach", "Restaurant"],
    coordinates: { lat: 25.1412, lng: 55.1853 }
  },
  {
    id: "maldives-resort",
    name: "Maldives Paradise Resort",
    location: "Maldives",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
    price: 800,
    rating: 4.9,
    amenities: ["WiFi", "Pool", "Spa", "Beach", "Diving"],
    coordinates: { lat: 3.2028, lng: 73.2207 }
  },
  {
    id: "manhattan-plaza",
    name: "Manhattan Plaza Hotel",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    price: 380,
    rating: 4.6,
    amenities: ["WiFi", "Gym", "Restaurant", "Bar"],
    coordinates: { lat: 40.7580, lng: -73.9855 }
  },
  {
    id: "rome-grand",
    name: "Rome Grand Palace",
    location: "Rome, Italy",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    price: 290,
    rating: 4.7,
    amenities: ["WiFi", "Restaurant", "Spa", "Garden"],
    coordinates: { lat: 41.9028, lng: 12.4964 }
  }
];

export const tourCategories = [
  { id: "beach", name: "Beach Tours", icon: "🏖️", count: 45 },
  { id: "mountain", name: "Mountain Adventures", icon: "🏔️", count: 32 },
  { id: "city", name: "City Breaks", icon: "🏙️", count: 58 },
  { id: "cultural", name: "Cultural Tours", icon: "🏛️", count: 41 },
  { id: "adventure", name: "Adventure Sports", icon: "🎿", count: 27 }
];

export const famousFoods = [
  { id: 1, name: "Sushi", country: "Japan", flag: "🇯🇵", price: 25, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80" },
  { id: 2, name: "Pizza", country: "Italy", flag: "🇮🇹", price: 15, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80" },
  { id: 3, name: "Croissant", country: "France", flag: "🇫🇷", price: 5, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80" },
  { id: 4, name: "Tacos", country: "Mexico", flag: "🇲🇽", price: 12, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80" },
  { id: 5, name: "Pad Thai", country: "Thailand", flag: "🇹🇭", price: 10, image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&q=80" },
  { id: 6, name: "Shawarma", country: "UAE", flag: "🇦🇪", price: 8, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80" },
  { id: 7, name: "Fish & Chips", country: "UK", flag: "🇬🇧", price: 18,image: "https://media.istockphoto.com/id/656630296/photo/delicious-crispy-fish-and-chips-close-up.webp?s=1024x1024&w=is&k=20&c=9tz9y7ixadUvYmH14ODNM2UMgcUM76oYzgHOwsHqzzM=" },
  { id: 8, name: "Pho", country: "Vietnam", flag: "🇻🇳", price: 12, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80" }
];
export const travelTips = [
  { id: 1, title: "Pack Light", description: "Bring versatile clothing that can be mixed and matched." },
  { id: 2, title: "Travel Insurance", description: "Always purchase comprehensive travel insurance." },
  { id: 3, title: "Local Currency", description: "Carry some local currency for small purchases." },
  { id: 4, title: "Digital Copies", description: "Keep digital copies of important documents." },
  { id: 5, title: "Learn Phrases", description: "Learn basic phrases in the local language." },
  { id: 6, title: "Stay Connected", description: "Get a local SIM or international data plan." }
];

export const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80", alt: "Tropical beach" },
  { id: 2, src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80", alt: "Mountain lake" },
  { id: 3, src: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600&q=80", alt: "City skyline" },
  { id: 4, src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80", alt: "Forest path" },
  { id: 5, src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80", alt: "Sunset view" },
  { id: 6, src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80", alt: "Temple garden" }
];

export const teamMembers = [
  { id: 1, name: "Sarah Johnson", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { id: 2, name: "Michael Chen", role: "Travel Director", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { id: 3, name: "Emily Davis", role: "Customer Relations", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
  { id: 4, name: "David Wilson", role: "Operations Manager", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" }
];

export const userReviews = [
  { id: 1, name: "John Smith", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", rating: 5, comment: "Amazing experience! The booking process was seamless and the destinations were breathtaking.", destination: "Maldives" },
  { id: 2, name: "Emma Wilson", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", rating: 5, comment: "ExploreWorld made our honeymoon unforgettable. Highly recommend their services!", destination: "Paris" },
  { id: 3, name: "James Brown", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80", rating: 4, comment: "Great selection of hotels and excellent customer support throughout our trip.", destination: "Tokyo" }
];

export const bestPlaces = [
  { id: "netherlands", name: "Netherlands", image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80", description: "Discover windmills, tulips, and charming canal cities.", highlights: ["Amsterdam", "Tulip Fields", "Windmills"] },
  { id: "greece", name: "Greece", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80", description: "Ancient ruins, stunning islands, and Mediterranean beauty.", highlights: ["Santorini", "Athens", "Mykonos"] },
  { id: "italy", name: "Italy", image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80", description: "Art, history, cuisine, and breathtaking landscapes.", highlights: ["Venice", "Florence", "Amalfi Coast"] }
];