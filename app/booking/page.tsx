"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Users, CheckCircle, Plane } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { destinations, hotels } from "@/data/travel-data";

const schema = yup.object({
  fullName: yup.string().required("Full name is required").min(2, "Name must be at least 2 characters"),
  email: yup.string().required("Email is required").email("Please enter a valid email"),
  phone: yup.string().required("Phone number is required").min(10, "Please enter a valid phone number"),
  destination: yup.string().required("Please select a destination"),
  hotel: yup.string().required("Please select a hotel"),
  date: yup.string().required("Please select a travel date"),
  travelers: yup.string().required("Please select number of travelers"),
}).required();

type FormData = yup.InferType<typeof schema>;

export default function BookingPage() {
  const { t } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Generate booking reference
    const ref = `EW${Date.now().toString(36).toUpperCase()}`;
    setBookingRef(ref);

    // Save to localStorage
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push({
      ...data,
      id: ref,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("bookings", JSON.stringify(bookings));

    setIsSubmitted(true);
    reset();
  };

  const handleNewBooking = () => {
    setIsSubmitted(false);
    setBookingRef("");
  };

  return (
    <div className="min-h-screen">
      {/* Hero with Travel Background */}
      <section className="relative min-h-[400px] py-8 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
          alt="Book your trip"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 w-full max-w-xl mx-auto px-4">
          {isSubmitted ? (
            <Card className="glass border-0 shadow-2xl">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                <p className="text-muted-foreground mb-4">
                  Your adventure awaits. We&apos;ve sent confirmation details to your email.
                </p>
                <div className="bg-secondary rounded-lg p-4 mb-6">
                  <p className="text-sm text-muted-foreground">Booking Reference</p>
                  <p className="text-2xl font-bold text-primary">{bookingRef}</p>
                </div>
                <Button 
                  onClick={handleNewBooking}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Plane className="mr-2 h-4 w-4" />
                  Book Another Trip
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="glass border-0 shadow-2xl">
              <CardHeader className="text-center pb-1 pt-4">
                <CardTitle className="text-xl md:text-2xl font-bold">
                  {t("bookNow")}
                </CardTitle>
                <p className="text-muted-foreground text-sm">Plan your perfect getaway</p>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <Label htmlFor="fullName" className="text-sm">{t("fullName")} *</Label>
                      <Input
                        id="fullName"
                        {...register("fullName")}
                        placeholder="John Doe"
                        className={errors.fullName ? "border-destructive" : ""}
                      />
                      {errors.fullName && (
                        <p className="text-sm text-destructive">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <Label htmlFor="email" className="text-sm">{t("email")} *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="john@example.com"
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Phone */}
                    <div className="space-y-1">
                      <Label htmlFor="phone" className="text-sm">{t("phone")} *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                        placeholder="+1 (555) 000-0000"
                        className={errors.phone ? "border-destructive" : ""}
                      />
                      {errors.phone && (
                        <p className="text-sm text-destructive">{errors.phone.message}</p>
                      )}
                    </div>

                    {/* Destination */}
                    <div className="space-y-1">
                      <Label className="text-sm">{t("destination")} *</Label>
                      <Controller
                        name="destination"
                        control={control}
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger className={errors.destination ? "border-destructive" : ""}>
                              <SelectValue placeholder="Select destination" />
                            </SelectTrigger>
                            <SelectContent>
                              {destinations.map((dest) => (
                                <SelectItem key={dest.id} value={dest.id}>
                                  {dest.name}, {dest.country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.destination && (
                        <p className="text-sm text-destructive">{errors.destination.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Hotel */}
                    <div className="space-y-1">
                      <Label className="text-sm">{t("hotel")} *</Label>
                      <Controller
                        name="hotel"
                        control={control}
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger className={errors.hotel ? "border-destructive" : ""}>
                              <SelectValue placeholder="Select hotel" />
                            </SelectTrigger>
                            <SelectContent>
                              {hotels.map((hotel) => (
                                <SelectItem key={hotel.id} value={hotel.id}>
                                  {hotel.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.hotel && (
                        <p className="text-sm text-destructive">{errors.hotel.message}</p>
                      )}
                    </div>

                    {/* Date */}
                    <div className="space-y-1">
                      <Label htmlFor="date" className="text-sm">{t("date")} *</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="date"
                          type="date"
                          {...register("date")}
                          className={`pl-10 ${errors.date ? "border-destructive" : ""}`}
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>
                      {errors.date && (
                        <p className="text-sm text-destructive">{errors.date.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Travelers */}
                  <div className="space-y-1">
                    <Label className="text-sm">{t("travelers_count")} *</Label>
                    <Controller
                      name="travelers"
                      control={control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className={errors.travelers ? "border-destructive" : ""}>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <SelectValue placeholder="Select travelers" />
                            </div>
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? "Traveler" : "Travelers"}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.travelers && (
                      <p className="text-sm text-destructive">{errors.travelers.message}</p>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Processing..."
                    ) : (
                      <>
                        <Plane className="mr-2 h-5 w-5" />
                        {t("submit")}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Book With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Best Price Guarantee", description: "We match any comparable price you find elsewhere." },
              { title: "Free Cancellation", description: "Plans change. Cancel up to 48 hours before for a full refund." },
              { title: "24/7 Support", description: "Our travel experts are available around the clock to assist you." },
            ].map((benefit) => (
              <Card key={benefit.title} className="border-0 shadow-md text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
