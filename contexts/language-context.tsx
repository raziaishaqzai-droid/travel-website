"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Language = "en";

interface Translations {
  [key: string]: {
    en: string;
  };
}

export const translations: Translations = {
  home: { en: "Home" },
  destinations: { en: "Destinations" },
  hotels: { en: "Hotels" },
  favorites: { en: "Favorites" },
  about: { en: "About" },
  contact: { en: "Contact" },
  booking: { en: "Booking" },
  login: { en: "Login" },
  admin: { en: "Admin" },
  exploreWorld: { en: "ExploreWorld" },
  exploreDream: { en: "Explore Your Dream Destinations" },
  discoverParadise: { en: "Discover Paradise" },
  startJourney: { en: "Start Your Journey" },
  bookNow: { en: "Book Now" },
  popularDestinations: { en: "Popular Destinations" },
  tourCategories: { en: "Tour Categories" },
  famousFoods: { en: "Famous Foods" },
  travelTips: { en: "Travel Tips" },
  gallery: { en: "Gallery" },
  from: { en: "From" },
  searchDestinations: { en: "Search destinations..." },
  price: { en: "Price" },
  continent: { en: "Continent" },
  sort: { en: "Sort" },
  allPrices: { en: "All Prices" },
  budget: { en: "Budget (<$1000)" },
  mid: { en: "Mid ($1000-$1500)" },
  luxury: { en: "Luxury ($1500+)" },
  allContinents: { en: "All Continents" },
  nameAZ: { en: "Name A-Z" },
  priceLowHigh: { en: "Price: Low to High" },
  priceHighLow: { en: "Price: High to Low" },
  topRated: { en: "Top Rated" },
  userReviews: { en: "User Reviews" },
  bestPlaces: { en: "Best Travel Places" },
  viewDetails: { en: "View Details" },
  discoverText: { en: "Discover amazing places around the world" },
  searchHotels: { en: "Search hotels..." },
  rating: { en: "Rating" },
  amenities: { en: "Amenities" },
  perNight: { en: "per night" },
  famousHotels: { en: "Famous Hotels" },
  hotelLocations: { en: "Hotel Locations" },
  ourMission: { en: "Our Mission" },
  ourValues: { en: "Our Values" },
  ourTeam: { en: "Our Team" },
  travelers: { en: "Travelers" },
  destinationsCount: { en: "Destinations" },
  hotelsCount: { en: "Hotels" },
  support: { en: "24/7 Support" },
  contactUs: { en: "Contact Us" },
  sendMessage: { en: "Send Message" },
  fullName: { en: "Full Name" },
  email: { en: "Email" },
  phone: { en: "Phone" },
  message: { en: "Message" },
  destination: { en: "Destination" },
  hotel: { en: "Hotel" },
  date: { en: "Date" },
  travelers_count: { en: "Number of Travelers" },
  submit: { en: "Submit" },
  welcome: { en: "Welcome Back" },
  password: { en: "Password" },
  signIn: { en: "Sign In" },
  signUp: { en: "Sign Up" },
  noAccount: { en: "Don't have an account?" },
  addDestination: { en: "Add Destination" },
  editDestination: { en: "Edit Destination" },
  deleteDestination: { en: "Delete" },
  save: { en: "Save" },
  cancel: { en: "Cancel" },
  newsletter: { en: "Subscribe to Newsletter" },
  yourEmail: { en: "Your email address" },
  subscribe: { en: "Subscribe" },
  quickLinks: { en: "Quick Links" },
  allRights: { en: "All rights reserved" },
  addToFavorites: { en: "Add to Favorites" },
  removeFromFavorites: { en: "Remove from Favorites" },
  noFavorites: { en: "No favorites yet" },
};

interface LanguageContextType {
  language: Language;
  t: (key: string) => string;
  mounted: boolean;
}

const defaultT = (key: string): string => {
  return translations[key]?.en || key;
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  t: defaultT,
  mounted: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const t = (key: string): string => {
    return translations[key]?.en || key;
  };

  if (!mounted) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language: "en", t, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}