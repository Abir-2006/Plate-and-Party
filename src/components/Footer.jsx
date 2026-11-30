import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UtensilsCrossed, 
  PartyPopper, 
  ShieldCheck, 
  Heart, 
  BookOpenCheck,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand info */}
          <div className="space-y-3.5">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <span className="text-xl font-black text-white">Plate & Party</span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-xs">
              Flexible on-demand domestic chefs for healthy single-meal cooking and budget-friendly house event services. Freshly cooked at your home in 35 mins.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Police & Hygiene Verified Cooks</span>
            </div>
          </div>

          {/* Startup navigation */}
          <div>
            <h5 className="font-bold text-white uppercase text-xs tracking-wider mb-3.5">Explore Services</h5>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span>Home Landing</span>
                </Link>
              </li>
              <li>
                <Link to="/book-chef" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-orange-500" />
                  <span>Book a Chef (Single Meals)</span>
                </Link>
              </li>
              <li>
                <Link to="/plan-event" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <PartyPopper className="w-3.5 h-3.5 text-amber-500" />
                  <span>Plan an Event & Rentals</span>
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-orange-400 transition-colors">
                  <span>Why Us & Comparison</span>
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-orange-400 transition-colors">
                  <span>Order Checkout & Status</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* SE Project Team */}
          <div>
            <h5 className="font-bold text-white uppercase text-xs tracking-wider mb-3.5">SE Project Team (Group 29)</h5>
            <ul className="space-y-2 text-slate-300">
              <li className="flex justify-between items-center bg-slate-800/60 p-1.5 px-2.5 rounded-lg border border-slate-700/50">
                <span className="font-semibold text-white">Ayan Bag</span>
                <span className="font-mono text-orange-400 text-[11px]">LIT2025004</span>
              </li>
              <li className="flex justify-between items-center bg-slate-800/60 p-1.5 px-2.5 rounded-lg border border-slate-700/50">
                <span className="font-semibold text-white">Binoy Mondal</span>
                <span className="font-mono text-orange-400 text-[11px]">LIT2025032</span>
              </li>
              <li className="flex justify-between items-center bg-slate-800/60 p-1.5 px-2.5 rounded-lg border border-slate-700/50">
                <span className="font-semibold text-white">Abir Das</span>
                <span className="font-mono text-orange-400 text-[11px]">LCS2025019</span>
              </li>
              <li className="flex justify-between items-center bg-slate-800/60 p-1.5 px-2.5 rounded-lg border border-slate-700/50">
                <span className="font-semibold text-white">Chirag Trigar</span>
                <span className="font-mono text-orange-400 text-[11px]">LIT2025054</span>
              </li>
            </ul>
          </div>

          {/* Project Documentation */}
          <div>
            <h5 className="font-bold text-white uppercase text-xs tracking-wider mb-3.5">Course Evaluation</h5>
            <p className="text-slate-400 mb-3.5 text-xs leading-relaxed">
              Software Engineering capstone project with dynamic reactive pricing, multi-page router architecture, and verified domestic service logistics.
            </p>
            <Link
              to="/project-docs"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors shadow-sm"
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>View SRS & Architecture Docs</span>
            </Link>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Plate & Party Platform. Built with React Router & Tailwind CSS.</p>
          <p className="flex items-center gap-1.5">
            Designed for healthy single-meal cooking & stress-free house gatherings
          </p>
        </div>
      </div>
    </footer>
  );
}
