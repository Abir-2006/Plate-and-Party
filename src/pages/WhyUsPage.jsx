import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Utensils, 
  TrendingDown, 
  Sparkles, 
  ChevronDown, 
  Zap, 
  HeartHandshake, 
  Check, 
  X,
  FileCheck2,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function WhyUsPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'How does the on-demand domestic chef model differ from Zomato or Swiggy?',
      a: 'Food delivery apps deliver pre-cooked meals from commercial dark kitchens that often use recycled palm oil, sodium preservatives, and reheated gravies in plastic containers. Plate & Party dispatches a vetted domestic cook directly to your home in 30-45 minutes. Your meal is cooked live in your cookware with pure ghee/oil, custom salt, zero preservatives, and served fresh off the stove.'
    },
    {
      q: 'How does the flexible ingredient sourcing (Option A vs Option B) work?',
      a: 'If you choose Option A (Customer supplies ingredients), you pay only the chef’s culinary preparation labor fee per dish (e.g. ₹40–₹80/person). The chef uses whatever spices, grains, and vegetables you have at home. If you choose Option B (Chef brings everything), the chef arrives with pre-washed farm-fresh vegetables, organic spices, and specialized sanitized tools. Dish prices in the menu automatically adjust to all-inclusive rates.'
    },
    {
      q: 'Are your domestic chefs police verified and medically screened?',
      a: 'Yes, 100%. Every culinary partner on our platform passes a strict three-tier verification process: (1) Aadhaar & local police background clearance, (2) Medical fitness & infectious disease screening, and (3) Practical skill and hygiene evaluation in accordance with FSSAI kitchen sanitation guidelines.'
    },
    {
      q: 'Can I rent house party facilities without booking a chef?',
      a: 'Absolutely! Our platform is modular. You can book only chairs (₹25), buffet tables (₹120), plate & cutlery sets (₹18), theme decorations, or mocktail artisans without requiring a chef booking, or combine them all on one single checkout invoice.'
    },
    {
      q: 'What is your cancellation and refund policy?',
      a: 'You can cancel or reschedule any booking free of charge up to 2 hours prior to the selected arrival time slot. In case of unexpected chef delays exceeding 20 minutes past the arrival window, you are eligible for an immediate 100% refund or service credit.'
    }
  ];

  return (
    <div className="py-12 sm:py-16 bg-slate-50/50 min-h-screen animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>The Plate & Party Advantage</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Why Plate & Party Beats Traditional Options
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            Discover why on-demand domestic cooks and integrated house event rentals are healthier, cheaper, and vastly more flexible than delivery apps or rigid maid agencies.
          </p>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-5">
                <Utensils className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">100% Wholesome & Low-Oil</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Prepared directly inside your kitchen using your cookware or sanitized chef tools. You see every single ingredient that goes into your food. Zero recycled restaurant grease.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-orange-600 flex items-center gap-1.5">
              <span>Tailored for health & wellness</span>
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <TrendingDown className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Up to 45% Cheaper Than Takeout</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                When you supply your own groceries, our domestic chef cooks a complete meal for 4 people for just labor fees. No restaurant surge fees, container charges, or platform markups.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-emerald-600 flex items-center gap-1.5">
              <span>Transparent itemized rates</span>
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-5">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">All-in-One House Party Rentals</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Need 12 chairs, 2 buffet tables, warm fairy light decor, and a virgin mojito mocktail maker? We deliver the complete setup on one single booking invoice.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-purple-600 flex items-center gap-1.5">
              <span>Zero vendor coordination chaos</span>
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 bg-slate-900 text-white">
            <h3 className="text-lg font-bold">Feature-by-Feature Comparison Matrix</h3>
            <p className="text-xs text-slate-400 mt-1">See how Plate & Party solves the gaps of commercial food delivery and full-time maids.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-800 text-white border-t border-slate-700">
                <tr>
                  <th className="p-4 sm:p-5 font-bold">Feature / Dimension</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-300">Food Delivery Apps</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-300">Monthly Maid Agency</th>
                  <th className="p-4 sm:p-5 font-extrabold text-orange-400 bg-slate-850">Plate & Party</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Single Meal Booking</td>
                  <td className="p-4 sm:p-5 text-slate-500">Yes (Prepared at dark kitchen)</td>
                  <td className="p-4 sm:p-5 text-rose-500 font-bold">No (Monthly lock-in only)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">Yes (Cooked live at home)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Health & Diet Customization</td>
                  <td className="p-4 sm:p-5 text-rose-500">Poor (Standard commercial oily gravies)</td>
                  <td className="p-4 sm:p-5 text-slate-500">Medium (Limited culinary versatility)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">High (Tailor spice, salt, low-oil, keto)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Ingredient Flexibility</td>
                  <td className="p-4 sm:p-5 text-rose-500">Zero (No grocery options)</td>
                  <td className="p-4 sm:p-5 text-slate-500">Must supply everything yourself</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">Flexible (Supply own or Chef brings)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Small House Event Equipment</td>
                  <td className="p-4 sm:p-5 text-rose-500">None</td>
                  <td className="p-4 sm:p-5 text-rose-500">None</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">Chairs, Tables, Cutlery & Bartender</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Police & Background Check</td>
                  <td className="p-4 sm:p-5 text-slate-500">Delivery only</td>
                  <td className="p-4 sm:p-5 text-rose-500">Often unverified</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">100% Police Verified & Screened</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Got Questions?</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-orange-600 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-orange-600' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-150">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Card */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900 text-white p-8 sm:p-12 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black">Ready to Taste the Difference?</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Book your first personalized domestic chef meal today or plan your house party with full equipment rentals.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/book-chef"
              className="px-6 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Book a Chef</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/plan-event"
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm shadow-md transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Plan an Event</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
