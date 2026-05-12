import { Map, Star, Store, TrendingUp, Smartphone, UtensilsCrossed } from "lucide-react";

const USER_STEPS = [
  {
    icon: <Map className="w-6 h-6 text-primary" />,
    title: "Find Nearby Spots",
    description: "Use your GPS to discover verified street food vendors around you.",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6 text-primary" />,
    title: "Check Live Status",
    description: "Know if they are open and see live wait times before you visit.",
  },
  {
    icon: <Star className="w-6 h-6 text-primary" />,
    title: "Review & Share",
    description: "Help the community by leaving honest reviews and uploading photos.",
  },
];

const VENDOR_STEPS = [
  {
    icon: <Store className="w-6 h-6 text-primary" />,
    title: "Claim Your Stall",
    description: "Create your digital storefront in minutes. Add your menu and photos.",
  },
  {
    icon: <Smartphone className="w-6 h-6 text-primary" />,
    title: "Manage Live",
    description: "Update your open/close status and wait times directly from your phone.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-primary" />,
    title: "Grow Your Business",
    description: "Get discovered by thousands of hungry foodies in your city.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            How StreetBite Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Whether you're looking for your next meal or looking to grow your street food business, we've got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* For Foodies */}
          <div className="space-y-8">
            <div className="inline-block bg-primary/10 text-primary font-bold px-4 py-2 rounded-full mb-4">
              For Foodies
            </div>
            <div className="space-y-8">
              {USER_STEPS.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Vendors */}
          <div className="space-y-8 relative">
            <div className="hidden md:block absolute left-[-3rem] top-0 bottom-0 w-px bg-border"></div>
            <div className="inline-block bg-secondary text-primary font-bold px-4 py-2 rounded-full mb-4 border border-border">
              For Vendors
            </div>
            <div className="space-y-8">
              {VENDOR_STEPS.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center border border-border">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
