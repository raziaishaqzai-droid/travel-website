"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { useFavorites } from "@/contexts/favorites-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MapPin, Trash2, ArrowRight, Plane } from "lucide-react";

export default function FavoritesPage() {
  const { t } = useLanguage();
  const { favorites, removeFavorite } = useFavorites();

  const destinationFavorites = favorites.filter((f) => f.type === "destination");
  const hotelFavorites = favorites.filter((f) => f.type === "hotel");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80"
          alt="Favorites"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-background mb-4">
            {t("favorites")}
          </h1>
          <p className="text-xl text-background/90">Your saved destinations and hotels</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-4">{t("noFavorites")}</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Start exploring destinations and hotels to save your favorites for later.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/destinations">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plane className="mr-2 h-4 w-4" />
                  Explore Destinations
                </Button>
              </Link>
              <Link href="/hotels">
                <Button variant="outline">
                  Browse Hotels
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Favorite Destinations */}
            {destinationFavorites.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Saved Destinations ({destinationFavorites.length})</h2>
                  <Link href="/destinations" className="text-primary hover:underline flex items-center gap-1">
                    View all <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {destinationFavorites.map((item) => (
                    <Card key={item.id} className="group overflow-hidden border-0 shadow-lg">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                        <button
                          onClick={() => removeFavorite(item.id)}
                          className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-red-500 transition-colors group/btn"
                          aria-label={t("removeFromFavorites")}
                        >
                          <Trash2 className="h-5 w-5 text-background group-hover/btn:text-white" />
                        </button>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-background">{item.name}</h3>
                          {item.location && (
                            <div className="flex items-center gap-1 text-background/80 text-sm">
                              <MapPin className="h-4 w-4" />
                              <span>{item.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-primary">{t("from")} ${item.price}</span>
                          <Link href={`/destinations`}>
                            <Button size="sm" variant="outline">
                              {t("viewDetails")}
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Favorite Hotels */}
            {hotelFavorites.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Saved Hotels ({hotelFavorites.length})</h2>
                  <Link href="/hotels" className="text-primary hover:underline flex items-center gap-1">
                    View all <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotelFavorites.map((item) => (
                    <Card key={item.id} className="group overflow-hidden border-0 shadow-lg">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                        <button
                          onClick={() => removeFavorite(item.id)}
                          className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-red-500 transition-colors group/btn"
                          aria-label={t("removeFromFavorites")}
                        >
                          <Trash2 className="h-5 w-5 text-background group-hover/btn:text-white" />
                        </button>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-background">{item.name}</h3>
                          {item.location && (
                            <div className="flex items-center gap-1 text-background/80 text-sm">
                              <MapPin className="h-4 w-4" />
                              <span>{item.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold text-primary">${item.price}</span>
                            <span className="text-muted-foreground text-sm"> / {t("perNight")}</span>
                          </div>
                          <Link href={`/hotels`}>
                            <Button size="sm" variant="outline">
                              {t("viewDetails")}
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Quick Actions */}
        {favorites.length > 0 && (
          <section className="mt-16 py-12 bg-secondary rounded-2xl text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Book?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Turn your saved favorites into your next adventure.
            </p>
            <Link href="/booking">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plane className="mr-2 h-5 w-5" />
                {t("bookNow")}
              </Button>
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
