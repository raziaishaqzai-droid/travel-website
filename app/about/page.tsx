"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, Building2, Headphones, Heart, Shield, Globe, Award } from "lucide-react";
import { teamMembers } from "@/data/travel-data";

const stats = [
  { icon: Users, value: "50K+", label: "travelers" },
  { icon: MapPin, value: "100+", label: "destinationsCount" },
  { icon: Building2, value: "500+", label: "hotelsCount" },
  { icon: Headphones, value: "24/7", label: "support" },
];

const values = [
  { icon: Heart, title: "Customer First", description: "We put our travelers at the heart of everything we do." },
  { icon: Shield, title: "Trust & Safety", description: "Your safety and security are our top priorities." },
  { icon: Globe, title: "Global Reach", description: "Access to destinations and experiences worldwide." },
  { icon: Award, title: "Excellence", description: "Committed to delivering exceptional travel experiences." },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero with Local Video Background */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source 
            src="/videos/about-bg.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-background mb-6">
            {t("about")} ExploreWorld
          </h1>
          <p className="text-xl md:text-2xl text-background/90 max-w-3xl mx-auto">
            Creating unforgettable travel experiences since 2010
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-10 w-10 mx-auto mb-4 text-primary-foreground" />
                <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80">{t(stat.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80"
              alt="Our mission"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("ourMission")}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At ExploreWorld, we believe that travel has the power to transform lives. Our mission is to make 
              extraordinary travel experiences accessible to everyone, connecting people with the world&apos;s most 
              amazing destinations while promoting sustainable and responsible tourism.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Since our founding in 2010, we have helped over 50,000 travelers explore more than 100 destinations 
              across the globe. Our team of passionate travel experts works tirelessly to curate unique experiences 
              that go beyond typical tourist attractions.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("ourValues")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="border-0 shadow-md text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("ourTeam")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.id} className="border-0 shadow-lg overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold text-lg mb-2">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Story</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            ExploreWorld was founded with a simple vision: to make the world more accessible to everyone. 
            What started as a small travel blog has grown into a full-service travel platform trusted by 
            thousands of adventurers worldwide.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Today, we partner with the best hotels, airlines, and local guides to bring you authentic, 
            curated travel experiences. Whether you&apos;re seeking adventure in the mountains, relaxation on 
            pristine beaches, or cultural immersion in historic cities, ExploreWorld is your trusted companion.
          </p>
        </div>
      </section>
    </div>
  );
}