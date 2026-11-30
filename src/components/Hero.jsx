import React from 'react';
import { 
  UtensilsCrossed, 
  PartyPopper, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  HeartHandshake, 
  CheckCircle2,
  ChevronRight,
  Flame,
  Star
} from 'lucide-react';

export default function Hero({ onBookChefClick, onPlanPartyClick }) {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-orange-50/70 via-white to-slate-50">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 right-10 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl" />
        <div className="absolute top-64 -left-20 w-80 h-80 bg-amber-200/35 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 w-72 h-72 bg-emerald-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-orange-800 text-xs sm:text-sm font-semibold tracking-wide">
              <Flame className="w-4 h-4 text-orange-600 animate-bounce" />
              <span>The Rapido for Home Cooking & Small House Parties</span>
            </div>

            {/* Main Catchy Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Flexible On-Demand <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500">
                Domestic Chefs
              </span>{' '}
              & Budget House Events
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Craving fresh, hot, wholesome home food without the chore of cooking? 
              Book a verified domestic chef at your doorstep in minutes, or rent chairs, tables, party decor, and mocktail makers for your next budget-friendly home bash.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onBookChefClick}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-base shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 group"
              >
                <UtensilsCrossed className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Book a Chef</span>
                <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onPlanPartyClick}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-base border-2 border-slate-200 hover:border-amber-400 shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 group"
              >
                <PartyPopper className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
                <span>Plan a Party & Rentals</span>
              </button>
            </div>

            {/* Trust & Guarantee Micro-tags */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Police-Verified Cooks</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Arrival in 30-45 Mins</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Cleaning Hassle</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Image Card */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white relative">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80" 
                  alt="Domestic chef preparing wholesome meals in clean home kitchen" 
                  className="w-full h-80 sm:h-96 object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Live Dispatch
                    </span>
                    <span className="text-xs text-slate-200">24 Chefs Available Now</span>
                  </div>
                  <h3 className="text-xl font-bold leading-tight">Fresh Warm Meals In Your Own Utensils</h3>
                  <p className="text-xs text-slate-300 mt-1">Starting from only ₹349 for single meals & custom family dining</p>
                </div>
              </div>

              {/* Floating Testimonial / Rating Badge */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-orange-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold">
                  <Star className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-extrabold text-slate-900">4.9 / 5.0</span>
                    <span className="text-[11px] text-amber-500">★★★★★</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">Over 1,200+ Happy Households</p>
                </div>
              </div>

              {/* Floating Quick Flow Badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-700 max-w-[210px]">
                <div className="flex items-center gap-2 mb-1">
                  <PartyPopper className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-amber-400">Budget House Event</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Chairs, tables, theme decoration & mocktail bartender on one single invoice!
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
