import React from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Utensils, 
  Heart,
  TrendingDown,
  Smile
} from 'lucide-react';

export default function WhyChooseUs({ onBookChefClick }) {
  return (
    <section id="why-us" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 text-emerald-600" /> Comparison Matrix
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Plate & Party Beats Traditional Options
          </h2>
          <p className="mt-2 text-base text-slate-600">
            See how on-demand domestic chefs and integrated house party rentals outperform expensive takeaways and rigid maid agencies.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">100% Home Cooked Freshness</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Prepared directly inside your kitchen using your cookware or sanitized chef tools. You see every ingredient that enters your food. Zero recycled restaurant oil.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-orange-600">
              Low-Oil & Wholesome
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Up to 45% Cheaper Than Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                When you supply your own groceries, our domestic chef cooks a complete meal for 4 people for just ₹349 base fee. No restaurant markups, surge fees, or container charges.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-emerald-600">
              Honest transparent rates
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">All-in-One House Party Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Need 10 chairs, 2 buffet tables, warm fairy light decor, and a virgin mojito mocktail maker? We deliver the complete setup on one single booking invoice.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-purple-600">
              Zero vendor coordination stress
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 sm:p-5 font-bold">Feature / Experience</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-300">Food Delivery Apps</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-300">Monthly Maid Agency</th>
                  <th className="p-4 sm:p-5 font-extrabold text-orange-400 bg-slate-800">Plate & Party (Ours)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Single Meal Booking</td>
                  <td className="p-4 sm:p-5 text-slate-500">Yes (Prepared at restaurant)</td>
                  <td className="p-4 sm:p-5 text-rose-500 font-bold">No (Monthly lock-in only)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">Yes (Cooked live at home)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Health & Diet Customization</td>
                  <td className="p-4 sm:p-5 text-rose-500">Poor (Standard commercial oily gravies)</td>
                  <td className="p-4 sm:p-5 text-slate-500">Medium (Limited culinary range)</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">High (Tailor spice, salt, keto/vegan)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Ingredient Flexibility</td>
                  <td className="p-4 sm:p-5 text-rose-500">Zero (No grocery options)</td>
                  <td className="p-4 sm:p-5 text-slate-500">Must supply everything</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">Flexible (Supply own or Chef brings)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Small House Event Equipment</td>
                  <td className="p-4 sm:p-5 text-rose-500">None</td>
                  <td className="p-4 sm:p-5 text-rose-500">None</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">Chairs, Tables, Cutlery & Bartender</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Police & Background Verification</td>
                  <td className="p-4 sm:p-5 text-slate-500">Delivery only</td>
                  <td className="p-4 sm:p-5 text-rose-500">Often unverified</td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-700 bg-orange-50/50">100% Police Verified & Screened</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick CTA footer */}
        <div className="mt-12 text-center">
          <button
            onClick={onBookChefClick}
            className="px-8 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all inline-flex items-center gap-2"
          >
            <span>Experience Plate & Party Today</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
