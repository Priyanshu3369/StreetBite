"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Navigation, Search } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Now live in Mumbai & Delhi
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground">
            Discover India's Best <br className="hidden md:block" />
            <span className="text-primary">Street Food</span> Near You
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Find trusted, verified street food vendors. Check live wait times, read real reviews, and explore curated foodie trails in your city.
          </p>

          <div className="mt-8 max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-lg border border-border flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 flex items-center">
              <MapPin className="absolute left-3 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter city or area..."
                className="pl-10 border-0 focus-visible:ring-0 shadow-none text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="hidden sm:block w-px bg-border my-2"></div>
            <div className="relative flex-1 flex items-center">
              <Search className="absolute left-3 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for momos, chaat..."
                className="pl-10 border-0 focus-visible:ring-0 shadow-none text-base"
              />
            </div>
            <Button size="lg" className="w-full sm:w-auto rounded-xl shadow-md">
              Find Food
            </Button>
          </div>

          <div className="pt-6 flex flex-wrap justify-center gap-4 text-sm font-medium text-muted-foreground">
            <button className="flex items-center gap-1 hover:text-primary transition-colors bg-secondary px-4 py-2 rounded-full border border-border">
              <Navigation className="h-4 w-4" />
              Near Me Now
            </button>
            <span className="flex items-center px-4 py-2">🔥 Trending: Vada Pav, Chole Bhature, Pani Puri</span>
          </div>
        </motion.div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div className="absolute top-1/4 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-3xl opacity-50 -z-10"></div>
    </section>
  );
}
