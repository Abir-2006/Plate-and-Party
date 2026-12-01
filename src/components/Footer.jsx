import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UtensilsCrossed, 
  PartyPopper, 
  ShieldCheck, 
  Phone,
  Mail,
  MapPin,
  ArrowRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {/* Brand info */}
          <div className="space-y-3.5">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <span className="text-xl font-black text-white">Plate &amp; Party</span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Flexible on-demand domestic chefs for healthy single-meal cooking and budget-friendly house event services. Freshly cooked at your home in 35 mins.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Police &amp; Hygiene Verified Cooks</span>
            </div>
          </div>

          {/* Customer-facing navigation */}
          <div>
            <h5 className="font-bold text-white uppercase text-xs tracking-wider mb-3.5">Explore Services</h5>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/book-chef" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-orange-500" />
                  <span>Book a Chef</span>
                </Link>
              </li>
              <li>
                <Link to="/plan-event" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <PartyPopper className="w-3.5 h-3.5 text-amber-500" />
                  <span>Plan an Event</span>
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-orange-400 transition-colors">
                  <span>Why Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Quick Booking CTA */}
          <div className="space-y-3.5">
            <h5 className="font-bold text-white uppercase text-xs tracking-wider">Ready to Dine or Host?</h5>
            <div className="space-y-2 text-slate-400">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                <span>+91 98765 43210 (Support 7 AM – 11 PM)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-orange-400" />
                <span>care@plateandparty.in</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-400" />
                <span>Operating Citywide • 30–45 Min Dispatch</span>
              </p>
            </div>
            <div className="pt-1 flex flex-wrap gap-2">
              <Link
                to="/book-chef"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors shadow-sm"
              >
                <span>Book a Chef Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/plan-event"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-bold transition-colors shadow-sm"
              >
                <span>Plan an Event</span>
              </Link>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Plate &amp; Party Platform. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed for healthy single-meal cooking &amp; stress-free house gatherings
          </p>
        </div>
      </div>
    </footer>
  );
}
