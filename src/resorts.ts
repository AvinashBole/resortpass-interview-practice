export type Resort = { id: string; name: string; city: string; price: number; rating: number; amenities: string[] };

export const resorts: Resort[] = [
  { id: "ocean-house", name: "Ocean House", city: "Santa Monica", price: 85, rating: 4.8, amenities: ["Pool", "Spa", "Beach"] },
  { id: "palm-retreat", name: "Palm Retreat", city: "Palm Springs", price: 65, rating: 4.5, amenities: ["Pool", "Cabanas"] },
  { id: "harbor-hotel", name: "Harbor Hotel", city: "San Diego", price: 95, rating: 4.7, amenities: ["Pool", "Spa", "Gym"] },
  { id: "desert-springs", name: "Desert Springs", city: "Palm Springs", price: 55, rating: 4.2, amenities: ["Pool", "Gym"] },
  { id: "coastline-resort", name: "Coastline Resort", city: "San Diego", price: 120, rating: 4.9, amenities: ["Pool", "Spa", "Beach", "Cabanas"] }
];
