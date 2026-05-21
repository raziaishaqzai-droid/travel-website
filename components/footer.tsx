"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative mt-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-foreground/85 dark:bg-background/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">{t("exploreWorld")}</h3>
            <p className="text-background/80 dark:text-foreground/70">
              Your trusted partner for unforgettable travel experiences around the world.
            </p>
            <div className="flex items-center gap-2 text-background/80 dark:text-foreground/70">
              <MapPin className="h-4 w-4 text-primary" />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-2 text-background/80 dark:text-foreground/70">
              <Phone className="h-4 w-4 text-primary" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2 text-background/80 dark:text-foreground/70">
              <Mail className="h-4 w-4 text-primary" />
              <span>info@exploreworld.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-background dark:text-foreground">{t("quickLinks")}</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: t("home") },
                { href: "/destinations", label: t("destinations") },
                { href: "/hotels", label: t("hotels") },
                { href: "/about", label: t("about") },
                { href: "/contact", label: t("contact") },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-background/80 dark:text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-background dark:text-foreground">Services</h4>
            <ul className="space-y-2 text-background/80 dark:text-foreground/70">
              <li>Flight Booking</li>
              <li>Hotel Reservations</li>
              <li>Tour Packages</li>
              <li>Travel Insurance</li>
              <li>Visa Assistance</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-background dark:text-foreground">{t("newsletter")}</h4>
            <p className="text-background/80 dark:text-foreground/70">
              Subscribe to get special offers and travel tips.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder={t("yourEmail")} 
                className="bg-background/10 border-background/20 text-background dark:bg-foreground/10 dark:text-foreground placeholder:text-background/50 dark:placeholder:text-foreground/50"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0">
                {t("subscribe")}
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/20 dark:border-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 dark:text-foreground/60 text-sm">
              &copy; 2024 ExploreWorld. {t("allRights")}
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-background/60 dark:text-foreground/60 hover:text-primary text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-background/60 dark:text-foreground/60 hover:text-primary text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
