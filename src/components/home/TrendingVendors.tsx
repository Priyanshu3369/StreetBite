import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, BadgeCheck, Clock } from "lucide-react";
import Image from "next/image";

const VENDORS = [
  {
    id: "1",
    name: "Sharma Ji Ke Chole Bhature",
    area: "Lajpat Nagar",
    city: "Delhi",
    foodType: "North Indian",
    rating: 4.8,
    reviews: 1240,
    isOpen: true,
    waitTime: "15 min",
    imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
    isVerified: true,
  },
  {
    id: "2",
    name: "Bombay Vada Pav Centre",
    area: "Dadar West",
    city: "Mumbai",
    foodType: "Snacks",
    rating: 4.9,
    reviews: 3200,
    isOpen: true,
    waitTime: "5 min",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
    isVerified: true,
  },
  {
    id: "3",
    name: "Dolma Aunty Momos",
    area: "Lajpat Nagar",
    city: "Delhi",
    foodType: "Tibetan",
    rating: 4.6,
    reviews: 890,
    isOpen: false,
    waitTime: null,
    imageUrl: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=800&auto=format&fit=crop",
    isVerified: true,
  },
  {
    id: "4",
    name: "Raju Chaat Bhandar",
    area: "Bharat Nagar",
    city: "Delhi",
    foodType: "Chaat",
    rating: 4.7,
    reviews: 450,
    isOpen: true,
    waitTime: "10 min",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
    isVerified: false,
  },
];

export function TrendingVendors() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Trending Near You
            </h2>
            <p className="text-muted-foreground text-lg">
              The most loved street food spots people are raving about right now.
            </p>
          </div>
          <a href="/explore" className="text-primary font-semibold hover:underline pb-1">
            See all vendors &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VENDORS.map((vendor) => (
            <Card key={vendor.id} className="overflow-hidden group cursor-pointer border-border shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={vendor.imageUrl}
                  alt={vendor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {vendor.isOpen ? (
                    <Badge variant="default" className="bg-green-600 hover:bg-green-700 shadow-md">
                      Open Now
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-white/90 text-slate-700 shadow-md">
                      Closed
                    </Badge>
                  )}
                </div>
                {vendor.isOpen && vendor.waitTime && (
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md shadow-md flex items-center gap-1 text-xs font-bold text-slate-800">
                    <Clock className="w-3 h-3 text-primary" />
                    {vendor.waitTime} wait
                  </div>
                )}
              </div>
              
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-foreground line-clamp-1 flex items-center gap-1">
                    {vendor.name}
                    {vendor.isVerified && (
                      <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
                    )}
                  </h3>
                  <div className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded text-sm font-bold shrink-0">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    {vendor.rating}
                  </div>
                </div>
                
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <MapPin className="w-3.5 h-3.5 mr-1 shrink-0" />
                  <span className="truncate">{vendor.area}, {vendor.city}</span>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">
                    {vendor.foodType}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({vendor.reviews} reviews)
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
