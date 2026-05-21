"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { useFavorites } from "@/contexts/favorites-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Volume2, 
  VolumeX, 
  Star, 
  Heart,
  MapPin,
  Plane,
  Compass,
  Camera,
  Mountain,
  Waves
} from "lucide-react";
import { 
  destinations, 
  tourCategories, 
  famousFoods, 
  travelTips,
  galleryImages 
} from "@/data/travel-data";

export default function HomePage() {
  const { t } = useLanguage();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Ensure video plays smoothly and continuously on load
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set video properties for smooth playback
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    
    // Force play on load
    const playVideo = async () => {
      try {
        await video.play();
      } catch {
        // Autoplay blocked - try again on user interaction
        const handleInteraction = async () => {
          try {
            await video.play();
            document.removeEventListener("click", handleInteraction);
            document.removeEventListener("touchstart", handleInteraction);
          } catch {
            // Still blocked
          }
        };
        document.addEventListener("click", handleInteraction);
        document.addEventListener("touchstart", handleInteraction);
      }
    };

    playVideo();

    // Handle visibility change to resume playback
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && video.paused) {
        video.play().catch(() => {});
      }
    };

    // Ensure seamless looping - preload and restart before end
    const handleTimeUpdate = () => {
      if (video.duration - video.currentTime < 0.5) {
        video.currentTime = 0;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const popularDestinations = destinations.slice(0, 4);

  const handleFavoriteToggle = (dest: typeof destinations[0]) => {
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

  const categoryIcons: Record<string, React.ReactNode> = {
    beach: <Waves className="h-8 w-8" />,
    mountain: <Mountain className="h-8 w-8" />,
    city: <MapPin className="h-8 w-8" />,
    cultural: <Camera className="h-8 w-8" />,
    adventure: <Compass className="h-8 w-8" />,
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Video Background - فقط ویدیو، بدون poster */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source 
            src="https://videos.pexels.com/video-files/1409899/1409899-uhd_2560_1440_25fps.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-foreground/40" />
        
        {/* Sound Toggle */}
        <button
          onClick={toggleMute}
          className="absolute bottom-8 right-8 z-20 p-3 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/30 transition-colors"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX className="h-6 w-6 text-background" />
          ) : (
            <Volume2 className="h-6 w-6 text-background" />
          )}
        </button>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6 text-balance">
            {t("exploreDream")}
          </h1>
          <p className="text-xl md:text-2xl text-background/90 mb-8">
            {t("discoverParadise")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/destinations">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                <Plane className="mr-2 h-5 w-5" />
                {t("startJourney")}
              </Button>
            </Link>
            <Link href="/booking">
              <Button size="lg" variant="outline" className="border-background text-background hover:bg-background/20 px-8">
                {t("bookNow")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("popularDestinations")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDestinations.map((dest) => (
            <Card key={dest.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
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
                  aria-label={isFavorite(dest.id) ? t("removeFromFavorites") : t("addToFavorites")}
                >
                  <Heart 
                    className={`h-5 w-5 ${isFavorite(dest.id) ? "fill-red-500 text-red-500" : "text-background"}`} 
                  />
                </button>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-background">{dest.name}</h3>
                  <p className="text-background/80 text-sm">{dest.country}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-background text-sm">{dest.rating}</span>
                    </div>
                    <span className="text-background font-semibold">{t("from")} ${dest.price}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Discover Paradise */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=800&q=80"
                alt="Paradise beach"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">{t("discoverParadise")}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Experience the world&apos;s most breathtaking destinations with our curated travel experiences. 
                From pristine beaches to majestic mountains, we help you create memories that last a lifetime.
              </p>
              <div className="flex gap-4">
                <Link href="/destinations">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Explore Destinations
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Categories */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("tourCategories")}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {tourCategories.map((category) => (
            <Card key={category.id} className="group hover:shadow-lg transition-shadow cursor-pointer border-0 bg-secondary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {categoryIcons[category.id]}
                </div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} Tours</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Famous Foods */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("famousFoods")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {famousFoods.map((food) => (
              <Card key={food.id} className="group overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={food.image}
                    alt={food.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{food.name}</h3>
                    <span className="text-2xl">{food.flag}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{food.country}</span>
                    <span className="font-semibold text-primary">${food.price}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("travelTips")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {travelTips.map((tip) => (
            <Card key={tip.id} className="border-0 shadow-md hover:shadow-lg transition-shadow bg-card">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <span className="text-lg font-bold">{tip.id}</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
                <p className="text-muted-foreground">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("gallery")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative h-48 md:h-64 rounded-xl overflow-hidden group">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}