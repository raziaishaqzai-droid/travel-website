"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { useFavorites } from "@/contexts/favorites-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Star, Heart, MapPin, Wifi, Waves, Dumbbell, UtensilsCrossed, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchHotels } from "@/services/api";

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-4 w-4" />,
  Pool: <Waves className="h-4 w-4" />,
  Gym: <Dumbbell className="h-4 w-4" />,
  Restaurant: <UtensilsCrossed className="h-4 w-4" />,
  Spa: <Waves className="h-4 w-4" />,
  Beach: <Waves className="h-4 w-4" />,
};

interface Hotel {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  amenities: string[];
  coordinates: { lat: number; lng: number };
}

const famousHotels = [
  { id: 1, name: "The Ritz London", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80", location: "London, UK" },
  { id: 2, name: "Marina Bay Sands", image: "https://images.unsplash.com/photo-1567981964706-6c5a9a71e62a?w=800&q=80", location: "Singapore" },
  { id: 3, name: "Atlantis The Palm", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80", location: "Dubai, UAE" },
  { id: 4, name: "Four Seasons Bora Bora", image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80", location: "French Polynesia" },
  { id: 5, name: "Bellagio Las Vegas", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", location: "Las Vegas, USA" },
];

export default function HotelsPage() {
  const { t } = useLanguage();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedHotel, setSelectedHotel] = useState<string | null>(null);
  const sliderRef = useRef<NodeJS.Timeout | null>(null);

  const allAmenities = ["WiFi", "Pool", "Spa", "Gym", "Restaurant", "Beach"];

  // دریافت داده از API
  useEffect(() => {
    const loadHotels = async () => {
      try {
        setLoading(true);
        const data = await fetchHotels();
        setHotels(data);
        setError("");
      } catch (err) {
        setError("Failed to load hotels. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadHotels();
  }, []);

  // اسلایدر خودکار
  useEffect(() => {
    sliderRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % famousHotels.length);
    }, 4000);

    return () => {
      if (sliderRef.current) clearInterval(sliderRef.current);
    };
  }, []);

  // فیلتر هتل‌ها
  const filteredHotels = useMemo(() => {
    let filtered = [...hotels];

    if (searchQuery) {
      filtered = filtered.filter(
        (hotel) =>
          hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (priceFilter !== "all") {
      if (priceFilter === "budget") {
        filtered = filtered.filter((hotel) => hotel.price < 300);
      } else if (priceFilter === "mid") {
        filtered = filtered.filter((hotel) => hotel.price >= 300 && hotel.price < 500);
      } else if (priceFilter === "luxury") {
        filtered = filtered.filter((hotel) => hotel.price >= 500);
      }
    }

    if (ratingFilter !== "all") {
      const minRating = parseFloat(ratingFilter);
      filtered = filtered.filter((hotel) => hotel.rating >= minRating);
    }

    if (selectedAmenities.length > 0) {
      filtered = filtered.filter((hotel) =>
        selectedAmenities.every((amenity) => hotel.amenities.includes(amenity))
      );
    }

    return filtered;
  }, [hotels, searchQuery, priceFilter, ratingFilter, selectedAmenities]);

  const handleFavoriteToggle = (hotel: Hotel) => {
    const favoriteItem = {
      id: hotel.id,
      type: "hotel" as const,
      name: hotel.name,
      image: hotel.image,
      price: hotel.price,
      location: hotel.location,
    };

    if (isFavorite(hotel.id)) {
      removeFavorite(hotel.id);
    } else {
      addFavorite(favoriteItem);
    }
  };

  const handleAmenityToggle = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % famousHotels.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + famousHotels.length) % famousHotels.length);

  // وضعیت بارگذاری
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading hotels...</p>
        </div>
      </div>
    );
  }

  // وضعیت خطا
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive text-lg mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="relative h-80 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
          alt="Hotels"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-background mb-4">
            {t("hotels")}
          </h1>
          <p className="text-xl text-background/90">Find your perfect stay</p>
        </div>
      </section>

      {/* نوار جستجو - دیگر sticky نیست */}
      <div className="bg-background border-b border-border transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t("searchHotels")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-4">
              <Select value={priceFilter} onValueChange={setPriceFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder={t("price")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="budget">&lt;$300/night</SelectItem>
                  <SelectItem value="mid">$300-$500</SelectItem>
                  <SelectItem value="luxury">$500+</SelectItem>
                </SelectContent>
              </Select>
              <Select value={ratingFilter} onValueChange={setRatingFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder={t("rating")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="4.5">4.5+ Stars</SelectItem>
                  <SelectItem value="4.7">4.7+ Stars</SelectItem>
                  <SelectItem value="4.9">4.9+ Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-4">
            <span className="text-sm font-medium text-muted-foreground self-center">{t("amenities")}:</span>
            {allAmenities.map((amenity) => (
              <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={selectedAmenities.includes(amenity)}
                  onCheckedChange={() => handleAmenityToggle(amenity)}
                />
                <span className="text-sm">{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredHotels.map((hotel) => (
            <Card 
              key={hotel.id} 
              className={`group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all cursor-pointer ${
                selectedHotel === hotel.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedHotel(hotel.id)}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={hotel.image}
                  alt={hotel.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFavoriteToggle(hotel);
                  }}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
                >
                  <Heart 
                    className={`h-5 w-5 ${isFavorite(hotel.id) ? "fill-red-500 text-red-500" : "text-background"}`} 
                  />
                </button>
                <div className="absolute bottom-4 left-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-background font-medium">{hotel.rating}</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold mb-1">{hotel.name}</h3>
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{hotel.location}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {hotel.amenities.slice(0, 4).map((amenity) => (
                    <span key={amenity} className="flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded-full">
                      {amenityIcons[amenity]}
                      {amenity}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">${hotel.price}</span>
                  <span className="text-muted-foreground text-sm">/ {t("perNight")}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No hotels found matching your criteria.</p>
          </div>
        )}
      </section>

      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">{t("famousHotels")}</h2>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {famousHotels.map((hotel) => (
                  <div key={hotel.id} className="w-full flex-shrink-0">
                    <div className="relative h-96">
                      <Image src={hotel.image} alt={hotel.name} fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                      <div className="absolute bottom-8 left-8">
                        <h3 className="text-3xl font-bold text-background mb-2">{hotel.name}</h3>
                        <div className="flex items-center gap-2 text-background/90">
                          <MapPin className="h-5 w-5" />
                          <span>{hotel.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-background" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-background" />
            </button>
            <div className="flex justify-center gap-2 mt-4">
              {famousHotels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentSlide === index ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Hotel Locations</h2>
        <div className="relative bg-secondary rounded-2xl overflow-hidden h-96">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
                alt="World map"
                fill
                className="object-cover opacity-30"
              />
              {hotels.map((hotel) => (
                <button
                  key={hotel.id}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                    selectedHotel === hotel.id ? "scale-125 z-10" : ""
                  }`}
                  style={{
                    left: `${((hotel.coordinates.lng + 180) / 360) * 100}%`,
                    top: `${((90 - hotel.coordinates.lat) / 180) * 100}%`,
                  }}
                  onClick={() => setSelectedHotel(hotel.id)}
                >
                  <div className={`p-2 rounded-full ${selectedHotel === hotel.id ? "bg-primary" : "bg-primary/70"} text-primary-foreground shadow-lg`}>
                    <MapPin className="h-5 w-5" />
                  </div>
                  {selectedHotel === hotel.id && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-card shadow-lg rounded-lg p-3 min-w-48 z-20">
                      <h4 className="font-semibold">{hotel.name}</h4>
                      <p className="text-sm text-muted-foreground">{hotel.location}</p>
                      <p className="text-primary font-bold mt-1">${hotel.price}/night</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}