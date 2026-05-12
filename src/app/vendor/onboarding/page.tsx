"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FOOD_CATEGORIES } from "@/lib/validations/vendor";
import {
  MapPin,
  Store,
  ArrowRight,
  Loader2,
  CheckCircle,
} from "lucide-react";

function VendorOnboardingForm() {
  const [stallName, setStallName] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { user, setUser } = useAuthStore();
  const router = useRouter();

  // If vendor already has a profile, redirect to dashboard
  useEffect(() => {
    if (user?.hasVendorProfile) {
      router.replace("/vendor/dashboard");
    }
  }, [user?.hasVendorProfile, router]);

  if (user?.hasVendorProfile) {
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/vendor/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: stallName,
          category,
          city,
          area,
          address,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create listing.");
        setIsSubmitting(false);
        return;
      }

      // Update user state to reflect onboarding completion
      if (user) {
        setUser({ ...user, hasVendorProfile: true });
      }

      router.push("/vendor/dashboard");
    } catch {
      setError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 py-12">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />

      <div className="relative max-w-2xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <MapPin className="h-7 w-7 text-primary" />
            <span className="font-bold text-2xl tracking-tight text-primary">
              StreetBite
            </span>
          </Link>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-green-700">
                Account Created
              </span>
            </div>
            <div className="w-8 h-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                2
              </div>
              <span className="text-sm font-medium text-foreground">
                List Your Stall
              </span>
            </div>
          </div>
        </div>

        <Card className="shadow-xl border-border">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Store className="h-7 w-7 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Tell us about your stall
              </h1>
              <p className="text-muted-foreground">
                Fill in the basics — you can always update details from your
                dashboard later.
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-lg p-3 mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="stall-name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Stall Name <span className="text-destructive">*</span>
                </label>
                <Input
                  id="stall-name"
                  type="text"
                  placeholder="e.g. Sharma Ji Ke Chole Bhature"
                  value={stallName}
                  onChange={(e) => setStallName(e.target.value)}
                  required
                  minLength={3}
                  className="bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Food Category <span className="text-destructive">*</span>
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select a category</option>
                  {FOOD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    City <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="city"
                    type="text"
                    placeholder="e.g. Delhi"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    minLength={2}
                    className="bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="area"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Area / Locality <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="area"
                    type="text"
                    placeholder="e.g. Lajpat Nagar"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required
                    minLength={2}
                    className="bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Full Address <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="address"
                  placeholder="Full address or landmark..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  minLength={5}
                  rows={3}
                  className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full shadow-md"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <ArrowRight className="h-4 w-4 mr-2" />
                )}
                {isSubmitting
                  ? "Creating your listing..."
                  : "Create Your Listing"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function VendorOnboardingPage() {
  return (
    <RoleGuard allowedRoles={["vendor"]}>
      <VendorOnboardingForm />
    </RoleGuard>
  );
}
