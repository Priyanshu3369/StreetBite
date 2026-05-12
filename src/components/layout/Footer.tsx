import Link from "next/link";
import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <MapPin className="h-6 w-6 text-primary" />
              <span className="inline-block font-bold text-xl tracking-tight text-white">
                StreetBite
              </span>
            </Link>
            <p className="text-slate-400 text-sm mb-6">
              Discover, navigate, and review the best street food vendors in your city.
            </p>
            <div className="flex gap-4 text-slate-400">
              <a href="#" className="hover:text-primary transition-colors text-sm">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors text-sm">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors text-sm">Facebook</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">For Foodies</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/explore" className="hover:text-primary transition-colors">Explore</Link></li>
              <li><Link href="/trails" className="hover:text-primary transition-colors">Foodie Trails</Link></li>
              <li><Link href="/events" className="hover:text-primary transition-colors">Events</Link></li>
              <li><Link href="/auth/login" className="hover:text-primary transition-colors">Login / Sign Up</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">For Vendors</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/vendor/register" className="hover:text-primary transition-colors">List Your Stall</Link></li>
              <li><Link href="/vendor/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/vendor/login" className="hover:text-primary transition-colors">Vendor Login</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} StreetBite. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Made with ❤️ for Indian Street Food</p>
        </div>
      </div>
    </footer>
  );
}
