import listing1 from '@assets/generated_images/listing-1.jpg';
import listing2 from '@assets/generated_images/listing-2.jpg';
import listing3 from '@assets/generated_images/listing-3.jpg';

export interface Property {
  id: number;
  title: string;
  location: string;
  city: string;
  state: string;
  country: string;
  price: number;
  priceFormatted: string;
  beds: number;
  baths: number;
  sqft: number;
  type: string;
  image: string;
  description: string;
  features: string[];
  gallery?: string[];
  amenities?: string[];
  detailedDescription?: string;
  coordinates?: { lat: number; lng: number };
  yearBuilt?: number;
  lotSize?: number;
}

export const properties: Property[] = [
  {
    id: 1,
    title: "The Belvedere Estate",
    location: "Beverly Hills, California",
    city: "Beverly Hills",
    state: "California",
    country: "USA",
    price: 24500000,
    priceFormatted: "$24,500,000",
    beds: 7,
    baths: 9,
    sqft: 12500,
    type: "Estate",
    image: listing1,
    description: "A magnificent estate featuring classical architecture, landscaped gardens, and unparalleled luxury amenities.",
    features: ["Pool", "Home Theater", "Wine Cellar", "Gym", "Guest House"],
    gallery: [listing1, listing2, listing3, listing1, listing2],
    amenities: ["Infinity Pool", "Private Home Theater", "Wine Cellar & Tasting Room", "Fully Equipped Gym", "Guest House", "Landscaped Gardens", "Smart Home System", "Security System", "Gated Entry"],
    detailedDescription: "The Belvedere Estate represents the pinnacle of luxury living in Beverly Hills. This magnificent property combines classical architectural elegance with modern amenities, creating an unparalleled living experience. The estate sits on meticulously landscaped grounds, featuring mature trees, perfectly manicured lawns, and stunning garden vistas. Inside, the home offers expansive living spaces with soaring ceilings, custom millwork, and the finest finishes throughout. The gourmet kitchen features top-of-the-line appliances and opens to a spectacular outdoor entertainment area complete with an infinity pool, outdoor kitchen, and multiple seating areas perfect for hosting grand celebrations or intimate gatherings.",
    coordinates: { lat: 34.0736, lng: -118.4004 },
    yearBuilt: 2018,
    lotSize: 2.5
  },
  {
    id: 2,
    title: "Skyline Penthouse",
    location: "Manhattan, New York",
    city: "Manhattan",
    state: "New York",
    country: "USA",
    price: 18250000,
    priceFormatted: "$18,250,000",
    beds: 4,
    baths: 5,
    sqft: 5200,
    type: "Penthouse",
    image: listing2,
    description: "Soaring above the city with breathtaking views, this modern penthouse epitomizes urban luxury living.",
    features: ["City Views", "Concierge", "Private Elevator", "Terrace", "Smart Home"],
    gallery: [listing2, listing1, listing3, listing2, listing1],
    amenities: ["360-Degree City Views", "24/7 Concierge Service", "Private Elevator Access", "Wraparound Terrace", "Smart Home Integration", "Chef's Kitchen", "Master Suite with Spa Bath", "Climate Control", "Floor-to-Ceiling Windows"],
    detailedDescription: "Experience the ultimate in Manhattan luxury living from this exceptional penthouse residence. Perched high above the city, this architectural masterpiece offers breathtaking 360-degree views of the iconic skyline. The residence features an open-concept layout with floor-to-ceiling windows that flood the space with natural light. The gourmet kitchen is outfitted with premium appliances and custom cabinetry. The expansive wraparound terrace provides an exceptional outdoor living space, perfect for entertaining while taking in the stunning city vistas. Every detail has been carefully considered to create a sophisticated urban sanctuary.",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    yearBuilt: 2020,
    lotSize: 0.5
  },
  {
    id: 3,
    title: "Villa Azure",
    location: "Amalfi Coast, Italy",
    city: "Positano",
    state: "Campania",
    country: "Italy",
    price: 32000000,
    priceFormatted: "$32,000,000",
    beds: 6,
    baths: 8,
    sqft: 9800,
    type: "Villa",
    image: listing3,
    description: "Perched on the cliffs of the Amalfi Coast, this villa offers Mediterranean elegance with spectacular sea views.",
    features: ["Ocean View", "Infinity Pool", "Private Beach Access", "Wine Cellar", "Staff Quarters"],
    gallery: [listing3, listing2, listing1, listing3, listing2],
    amenities: ["Panoramic Sea Views", "Infinity Edge Pool", "Private Beach Access", "Wine Cellar", "Staff Quarters", "Mediterranean Gardens", "Al Fresco Dining Areas", "Outdoor Kitchen", "Private Dock"],
    detailedDescription: "Villa Azure is a breathtaking Mediterranean masterpiece perched on the dramatic cliffs of the Amalfi Coast. This exceptional property seamlessly blends indoor and outdoor living, with terraces and loggias that capture the stunning sea views and gentle coastal breezes. The villa's architecture reflects traditional Italian elegance while incorporating modern luxury amenities. The infinity pool appears to merge with the azure Mediterranean waters below. Lush gardens surround the property, featuring native plants, olive trees, and fragrant citrus groves. The villa includes direct access to a private beach, making it a rare gem on this coveted coastline.",
    coordinates: { lat: 40.6280, lng: 14.4849 },
    yearBuilt: 2015,
    lotSize: 1.8
  },
  {
    id: 4,
    title: "Hamptons Oceanfront",
    location: "Southampton, New York",
    city: "Southampton",
    state: "New York",
    country: "USA",
    price: 28900000,
    priceFormatted: "$28,900,000",
    beds: 8,
    baths: 10,
    sqft: 14200,
    type: "Estate",
    image: listing1,
    description: "Exquisite oceanfront estate with private beach, expansive grounds, and timeless architectural design.",
    features: ["Ocean View", "Private Beach", "Tennis Court", "Pool House", "Guest Cottage"]
  },
  {
    id: 5,
    title: "Modern Masterpiece",
    location: "Los Angeles, California",
    city: "Los Angeles",
    state: "California",
    country: "USA",
    price: 35500000,
    priceFormatted: "$35,500,000",
    beds: 6,
    baths: 9,
    sqft: 11000,
    type: "Modern",
    image: listing2,
    description: "A stunning contemporary architectural masterpiece with floor-to-ceiling glass, offering panoramic city and ocean views.",
    features: ["Panoramic Views", "Infinity Pool", "Home Theater", "Wine Cellar", "Smart Home"]
  },
  {
    id: 6,
    title: "Alpine Chalet",
    location: "Aspen, Colorado",
    city: "Aspen",
    state: "Colorado",
    country: "USA",
    price: 22000000,
    priceFormatted: "$22,000,000",
    beds: 7,
    baths: 8,
    sqft: 10500,
    type: "Chalet",
    image: listing3,
    description: "Luxury ski-in/ski-out chalet with rustic elegance and modern amenities in the heart of Aspen.",
    features: ["Ski Access", "Hot Tub", "Home Theater", "Wine Room", "Guest Suite"]
  },
  {
    id: 7,
    title: "Miami Beach Residence",
    location: "Miami Beach, Florida",
    city: "Miami Beach",
    state: "Florida",
    country: "USA",
    price: 19800000,
    priceFormatted: "$19,800,000",
    beds: 5,
    baths: 6,
    sqft: 7800,
    type: "Modern",
    image: listing1,
    description: "Ultra-modern beachfront residence with clean lines, open spaces, and direct access to pristine beaches.",
    features: ["Ocean View", "Private Beach", "Pool", "Rooftop Terrace", "Smart Home"]
  },
  {
    id: 8,
    title: "Chicago Luxury Penthouse",
    location: "Chicago, Illinois",
    city: "Chicago",
    state: "Illinois",
    country: "USA",
    price: 12500000,
    priceFormatted: "$12,500,000",
    beds: 4,
    baths: 5,
    sqft: 6200,
    type: "Penthouse",
    image: listing2,
    description: "Sophisticated penthouse offering sweeping lakefront and skyline views with world-class finishes.",
    features: ["Lake Views", "Private Elevator", "Terrace", "Wine Storage", "Concierge"]
  },
  {
    id: 9,
    title: "Tuscan Villa",
    location: "Florence, Italy",
    city: "Florence",
    state: "Tuscany",
    country: "Italy",
    price: 15500000,
    priceFormatted: "$15,500,000",
    beds: 8,
    baths: 7,
    sqft: 13200,
    type: "Villa",
    image: listing3,
    description: "Historic Tuscan villa surrounded by vineyards and olive groves, meticulously restored to modern standards.",
    features: ["Vineyard", "Pool", "Wine Cellar", "Gardens", "Guest House"]
  },
  {
    id: 10,
    title: "San Francisco Heights",
    location: "San Francisco, California",
    city: "San Francisco",
    state: "California",
    country: "USA",
    price: 26800000,
    priceFormatted: "$26,800,000",
    beds: 6,
    baths: 7,
    sqft: 9200,
    type: "Estate",
    image: listing1,
    description: "Prestigious Pacific Heights estate with Golden Gate Bridge views and impeccable classical architecture.",
    features: ["City Views", "Garden", "Wine Cellar", "Home Office", "Garage"]
  },
  {
    id: 11,
    title: "Boston Historic Mansion",
    location: "Boston, Massachusetts",
    city: "Boston",
    state: "Massachusetts",
    country: "USA",
    price: 17500000,
    priceFormatted: "$17,500,000",
    beds: 7,
    baths: 8,
    sqft: 11800,
    type: "Estate",
    image: listing2,
    description: "Beacon Hill mansion combining historical charm with contemporary luxury, featuring period details and modern systems.",
    features: ["Historic Details", "Garden", "Library", "Wine Cellar", "Elevator"]
  },
  {
    id: 12,
    title: "Dubai Marina Penthouse",
    location: "Dubai, UAE",
    city: "Dubai",
    state: "Dubai",
    country: "UAE",
    price: 21000000,
    priceFormatted: "$21,000,000",
    beds: 5,
    baths: 6,
    sqft: 8500,
    type: "Penthouse",
    image: listing3,
    description: "Ultra-luxury penthouse in the iconic Dubai Marina with sweeping views of the skyline and Arabian Gulf.",
    features: ["Marina Views", "Private Pool", "Smart Home", "Concierge", "Private Elevator"]
  }
];
