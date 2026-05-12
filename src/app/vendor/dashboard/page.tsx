"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { Header } from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import {
  Store,
  Eye,
  Bookmark,
  MapPin,
  Clock,
  BarChart3,
} from "lucide-react";

function DashboardContent() {
  const user = useAuthStore((s) => s.user);

  const stats = [
    {
      label: "Profile Views",
      value: "—",
      icon: <Eye className="h-5 w-5 text-primary" />,
    },
    {
      label: "Saves",
      value: "—",
      icon: <Bookmark className="h-5 w-5 text-primary" />,
    },
    {
      label: "Map Clicks",
      value: "—",
      icon: <MapPin className="h-5 w-5 text-primary" />,
    },
    {
      label: "Avg Wait Time",
      value: "—",
      icon: <Clock className="h-5 w-5 text-primary" />,
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-10 max-w-5xl">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary to-orange-500 rounded-2xl p-8 mb-8 text-white">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Store className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  Welcome, {user?.name || "Vendor"}!
                </h1>
                <p className="text-white/80 text-sm">
                  Manage your stall, update your status, and reach more
                  customers.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-border">
                <CardContent className="p-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card className="border-border">
            <CardContent className="p-8 text-center">
              <BarChart3 className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-foreground mb-2">
                Dashboard Coming Soon
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Your full vendor dashboard with menu management, live status
                controls, analytics, and photo gallery is being built. Stay
                tuned!
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}

export default function VendorDashboardPage() {
  return (
    <RoleGuard allowedRoles={["vendor"]}>
      <DashboardContent />
    </RoleGuard>
  );
}
