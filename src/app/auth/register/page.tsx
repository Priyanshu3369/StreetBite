"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  UtensilsCrossed,
  Store,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";

type Role = "foodie" | "vendor";

export default function RegisterPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const register = useAuthStore((s) => s.register);
  const router = useRouter();

  function handleRoleSelect(role: Role) {
    setSelectedRole(role);
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRole) return;

    setError("");
    setFieldErrors({});
    setIsSubmitting(true);

    const result = await register({
      name,
      email,
      password,
      role: selectedRole,
    });

    setIsSubmitting(false);

    if (!result.success) {
      setError(result.error || "Registration failed.");
      if (result.details) {
        setFieldErrors(result.details);
      }
      return;
    }

    // Redirect based on role
    if (selectedRole === "vendor") {
      router.push("/vendor/onboarding");
    } else {
      router.push("/");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <MapPin className="h-7 w-7 text-primary" />
            <span className="font-bold text-2xl tracking-tight text-primary">
              StreetBite
            </span>
          </Link>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Join StreetBite
              </h1>
              <p className="text-muted-foreground">
                Tell us who you are to get started
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Foodie Card */}
              <Card
                className="cursor-pointer border-2 border-transparent hover:border-primary hover:shadow-lg transition-all duration-300 group"
                onClick={() => handleRoleSelect("foodie")}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <UtensilsCrossed className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    I&apos;m a Foodie
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    I want to discover and review street food near me
                  </p>
                </CardContent>
              </Card>

              {/* Vendor Card */}
              <Card
                className="cursor-pointer border-2 border-transparent hover:border-primary hover:shadow-lg transition-all duration-300 group"
                onClick={() => handleRoleSelect("vendor")}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Store className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    I&apos;m a Vendor
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    I want to list my street food stall and reach more customers
                  </p>
                </CardContent>
              </Card>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-primary font-medium hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        )}

        {step === 2 && selectedRole && (
          <Card className="shadow-xl border-border">
            <CardContent className="p-8">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setError("");
                  setFieldErrors({});
                }}
                className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Change role
              </button>

              <div className="text-center mb-8">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  {selectedRole === "foodie" ? (
                    <UtensilsCrossed className="h-3.5 w-3.5 mr-1.5" />
                  ) : (
                    <Store className="h-3.5 w-3.5 mr-1.5" />
                  )}
                  {selectedRole === "foodie" ? "Foodie" : "Vendor"} Account
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  Create your account
                </h2>
                <p className="text-sm text-muted-foreground">
                  {selectedRole === "vendor"
                    ? "Sign up to list your stall on StreetBite"
                    : "Sign up to discover amazing street food"}
                </p>
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-lg p-3 mb-6">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="register-name"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Full Name
                  </label>
                  <Input
                    id="register-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    minLength={2}
                    className={cn("bg-white", fieldErrors.name && "border-destructive")}
                  />
                  {fieldErrors.name && (
                    <p className="text-xs text-destructive mt-1">{fieldErrors.name[0]}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="register-email"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Email Address
                  </label>
                  <Input
                    id="register-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={cn("bg-white", fieldErrors.email && "border-destructive")}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-destructive mt-1">{fieldErrors.email[0]}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="register-password"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Min 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className={cn("bg-white pr-10", fieldErrors.password && "border-destructive")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password ? (
                    <p className="text-xs text-destructive mt-1">{fieldErrors.password[0]}</p>
                  ) : (
                    <p className="text-xs text-muted-foreground mt-1">
                      Must contain at least 1 letter and 1 number
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full shadow-md mt-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <ArrowRight className="h-4 w-4 mr-2" />
                  )}
                  {isSubmitting
                    ? "Creating account..."
                    : selectedRole === "vendor"
                      ? "Continue to List Your Stall"
                      : "Create Account"}
                </Button>
              </form>

              <p className="text-center text-sm text-muted-foreground mt-6">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="text-primary font-medium hover:underline"
                >
                  Log in
                </Link>
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
