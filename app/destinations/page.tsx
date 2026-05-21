"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { useFavorites } from "@/contexts/favorites-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Star, Heart, MapPin } from "lucide-react";
import { fetchDestinations } from "@/services/api";
import { userReviews, bestPlaces } from "@/data/travel-data";

interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  image: string;
  price: number;
  rating: number;
  description: string;
}

export default function DestinationsPage() {
  const { t } = useLanguage();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [continentFilter, setContinentFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        setLoading(true);
        const data = await fetchDestinations();
        setDestinations(data);
        setError("");
      } catch (err) {
        setError("Failed to load destinations. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadDestinations();
  }, []);

  const filteredDestinations = useMemo(() => {
    let filtered = [...destinations];

    if (searchQuery) {
      filtered = filtered.filter(
        (dest) =>
          dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dest.country.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (priceFilter !== "all") {
      if (priceFilter === "budget") {
        filtered = filtered.filter((dest) => dest.price < 1000);
      } else if (priceFilter === "mid") {
        filtered = filtered.filter((dest) => dest.price >= 1000 && dest.price < 1500);
      } else if (priceFilter === "luxury") {
        filtered = filtered.filter((dest) => dest.price >= 1500);
      }
    }

    if (continentFilter !== "all") {
      filtered = filtered.filter((dest) => dest.continent === continentFilter);
    }

    if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [destinations, searchQuery, priceFilter, continentFilter, sortBy]);

  const handleFavoriteToggle = (dest: Destination) => {
    const favoriteItem = {
      id: dest.id,
      type: "destination" as const,
      name: dest.name,
      image: dest.image,
      price: dest.price,
      location: dest.country,
    };

    if (isFavorite(dest.id)) {
      removeFavorite(dest.id);
    } else {
      addFavorite(favoriteItem);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading destinations...</p>
        </div>
      </div>
    );
  }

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
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
          alt="Destinations"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-background mb-4">
            {t("destinations")}
          </h1>
          <p className="text-xl text-background/90">{t("discoverText")}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("searchDestinations")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder={t("price")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allPrices")}</SelectItem>
              <SelectItem value="budget">{t("budget")}</SelectItem>
              <SelectItem value="mid">{t("mid")}</SelectItem>
              <SelectItem value="luxury">{t("luxury")}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={continentFilter} onValueChange={setContinentFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder={t("continent")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allContinents")}</SelectItem>
              <SelectItem value="Asia">Asia</SelectItem>
              <SelectItem value="Europe">Europe</SelectItem>
              <SelectItem value="North America">North America</SelectItem>
              <SelectItem value="Oceania">Oceania</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder={t("sort")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">{t("nameAZ")}</SelectItem>
              <SelectItem value="price-low">{t("priceLowHigh")}</SelectItem>
              <SelectItem value="price-high">{t("priceHighLow")}</SelectItem>
              <SelectItem value="rating">{t("topRated")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filteredDestinations.map((dest) => (
            <Card key={dest.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <button
                  onClick={() => handleFavoriteToggle(dest)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 transition-colors"
                >
                  <Heart 
                    className={`h-5 w-5 ${isFavorite(dest.id) ? "fill-red-500 text-red-500" : "text-background"}`} 
                  />
                </button>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-background">{dest.name}</h3>
                  <div className="flex items-center gap-1 text-background/80 text-sm">
                    <MapPin className="h-4 w-4" />
                    <span>{dest.country}</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{dest.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">{dest.rating}</span>
                  </div>
                  <span className="font-semibold text-primary">{t("from")} ${dest.price}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No destinations found matching your criteria.</p>
          </div>
        )}
      </section>

      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">{t("userReviews")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userReviews.map((review) => (
              <Card key={review.id} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image src={review.avatar} alt={review.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{review.name}</h4>
                      <p className="text-sm text-muted-foreground">{review.destination}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">{t("bestPlaces")}</h2>
        <div className="space-y-12">
          {bestPlaces.map((place, index) => (
            <div 
              key={place.id} 
              className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className={`relative h-80 rounded-2xl overflow-hidden ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <Image src={place.image} alt={place.name} fill className="object-cover" />
              </div>
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <h3 className="text-2xl font-bold mb-4">{place.name}</h3>
                <p className="text-muted-foreground mb-6 text-lg">{place.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {place.highlights.map((highlight) => (
                    <span 
                      key={highlight} 
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  {t("viewDetails")}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}