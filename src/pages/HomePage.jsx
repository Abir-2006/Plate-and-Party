import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UtensilsCrossed, 
  PartyPopper, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2,
  ChevronRight,
  Flame,
  Star,
  Users,
  Armchair,
  GlassWater,
  ChefHat,
  ArrowRight,
  Check,
  TrendingDown
} from 'lucide-react';
import { AVAILABLE_CHEFS } from '../data/mockData';

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-24 pb-20 animate-in fade-in duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-orange-50/70 via-white to-slate-50">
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
                Book a verified domestic cook at your doorstep in minutes, or rent chairs, tables, party decor, and mocktail artisans for your next house bash.
              </p>

              {/* Primary Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/book-chef"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-base shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 group"
                >
                  <UtensilsCrossed className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Book a Chef</span>
                  <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/plan-event"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-base border-2 border-slate-200 hover:border-amber-400 shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 group"
                >
                  <PartyPopper className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
                  <span>Plan a Party & Rentals</span>
                </Link>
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

            {/* Right Column: Hero Visual Card */}
            <div className="lg:col-span-5 pb-4 sm:pb-12">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white relative">
                  <img 
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80" 
                    alt="Domestic chef preparing wholesome meals in clean home kitchen" 
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  
                  {/* Dark bottom gradient scrim over lower half for crisp contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
                    <div className="sm:max-w-[55%] space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                          <Sparkles className="w-3 h-3" /> Live Dispatch
                        </span>
                        <span className="text-xs font-semibold text-white drop-shadow-xs">24 Chefs Available Now</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold leading-snug text-white drop-shadow-sm">
                        Fresh Warm Meals In Your Own Utensils
                      </h3>
                      <p className="text-xs text-slate-100 leading-relaxed drop-shadow-xs">
                        Starting from ₹40–₹80/person labor fee or all-inclusive kits
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Testimonial Badge */}
                <div className="absolute -top-4 -left-3 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-orange-100 flex items-center gap-3 z-10">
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

                {/* Budget House Event Card — stacked cleanly below photo on mobile, offset cleanly below bottom-right on desktop */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-12 sm:-right-4 lg:-right-6 bg-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-700 w-full sm:max-w-[215px] z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <PartyPopper className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-xs font-bold text-amber-400">Budget House Event</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Chairs, tables, theme decoration &amp; mocktails on one single invoice!
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TWO PRIMARY SERVICE TILES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Our Two Dedicated Portals
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
            Tailored For Daily Cooking & Weekend Celebrations
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Whether you need a quick healthy dinner after a long workday or complete equipment for a 20-guest birthday gathering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Book a Domestic Chef */}
          <div className="rounded-3xl bg-gradient-to-br from-orange-50/60 to-white border-2 border-orange-200/80 p-8 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-orange-400 transition-all group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform">
                <UtensilsCrossed className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-orange-700 uppercase tracking-wider">Service 01</span>
                <h3 className="text-2xl font-black text-slate-900 mt-0.5">Book a Domestic Chef</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Single-meal on-demand domestic cooks arriving at your door in 30-45 minutes. Choose between providing your own groceries or letting the chef arrive fully stocked.
                </p>
              </div>

              <ul className="space-y-2 pt-2 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Healthy single-meal cooking (Lunch, Dinner, Breakfast)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Flexible sourcing: pay only cooking labor or all-inclusive</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Custom spice levels, diabetic-friendly, low-oil options</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link
                to="/book-chef"
                className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-orange-600/25 transition-all"
              >
                <span>Launch Chef Booking Wizard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Plan an Event */}
          <div className="rounded-3xl bg-gradient-to-br from-amber-50/60 to-white border-2 border-amber-200/80 p-8 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-amber-400 transition-all group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-110 transition-transform">
                <PartyPopper className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Service 02</span>
                <h3 className="text-2xl font-black text-slate-900 mt-0.5">Plan a House Party & Rentals</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Host friends without rental stress. Rent banquet chairs, folding buffet dining tables, fine ceramic cutlery, room-multiplier lighting decor, and dedicated mocktail artisans.
                </p>
              </div>

              <ul className="space-y-2 pt-2 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Banquet chairs (₹25), tables (₹120), plate sets (₹18)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Dynamic room-multiplier lighting & balloon decoration</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Dedicated mocktail artisan & handcrafted drink corner</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link
                to="/plan-event"
                className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <span>Explore House Event Rentals</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 3. VISUAL 3-STEP "HOW PLATE & PARTY WORKS" */}
      <section className="bg-slate-900 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-400 bg-orange-950/80 px-3 py-1 rounded-full border border-orange-800">
              Effortless On-Demand Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 tracking-tight">
              How Plate & Party Works in 3 Simple Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              From choosing your meal to having hot wholesome food on your table in under 45 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 relative space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                1
              </div>
              <h3 className="text-lg font-bold text-white">Select Meal & Sourcing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Choose Breakfast, Lunch, or Dinner. Decide whether you want to supply groceries from your kitchen (pay cooking labor only) or have the chef bring farm-fresh produce and tools.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 relative space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xl shadow-md">
                2
              </div>
              <h3 className="text-lg font-bold text-white">Build Menu & Add Party Facilities</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Check off dishes across Veg, Non-Veg, and Continental cuisines with dynamic live pricing. Add extra chairs, buffet tables, themed room decor, or a mocktail maker as needed.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 relative space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-xl shadow-md">
                3
              </div>
              <h3 className="text-lg font-bold text-white">Rapid Dispatch & Hot Home Food</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                A verified professional chef arrives at your door in 30-45 minutes. They cook in your kitchen, serve piping hot food, clean up the stove counter, and depart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED TOP-RATED CHEFS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
              Verified Domestic Culinary Experts
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-1">
              Top-Rated Chefs on Rapid Standby
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Every chef is background checked, police verified, and certified in kitchen hygiene.
            </p>
          </div>
          <Link
            to="/book-chef"
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 group self-start sm:self-auto"
          >
            <span>View All Profiles in Booking Flow</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AVAILABLE_CHEFS.map((chef) => (
            <div
              key={chef.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between p-5"
            >
              <div>
                <div className="relative mb-3">
                  <img
                    src={chef.avatar}
                    alt={chef.name}
                    className="w-full h-44 object-cover rounded-2xl"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-slate-900/80 backdrop-blur-md text-amber-400 text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{chef.rating}</span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5 mb-1">
                  <h4 className="font-extrabold text-slate-900 text-base">{chef.name}</h4>
                </div>
                <span className="text-[10px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md inline-block mb-2">
                  {chef.badge}
                </span>

                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                  {chef.bio}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {chef.specialties.slice(0, 2).map((s, idx) => (
                    <span key={idx} className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Base Fee</span>
                  <p className="text-base font-black text-slate-900">₹{chef.baseFee}</p>
                </div>
                <Link
                  to="/book-chef"
                  className="px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors"
                >
                  Book Chef
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. QUICK WHY-US PROMO BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 text-white p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-xs font-extrabold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
              Why Plate & Party?
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Up to 45% Cheaper Than Restaurant Food Delivery
            </h2>
            <p className="text-sm text-orange-100 leading-relaxed">
              When you supply your own ingredients, you pay only for chef cooking labor. Zero recycled palm oil, zero single-use plastic waste, and zero monthly maid lock-ins.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <Link
              to="/why-us"
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-orange-50 text-slate-900 font-bold text-xs sm:text-sm text-center shadow-md transition-all"
            >
              See Comparison Matrix
            </Link>
            <Link
              to="/book-chef"
              className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm text-center shadow-md transition-all"
            >
              Book a Chef Now
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
