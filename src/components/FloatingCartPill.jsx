import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function FloatingCartPill() {
  const { totalCartCount, grandTotal, setIsCartDrawerOpen } = useBooking();
  const location = useLocation();

  // Hide the floating pill on checkout and presentation slides
  if (location.pathname === '/checkout' || location.pathname === '/presentation') return null;

  return (
    <aside aria-label="Quick order summary" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-lg">
      <div className="bg-slate-900/95 backdrop-blur-md text-white p-3.5 px-5 rounded-2xl shadow-2xl border border-slate-700 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsCartDrawerOpen(true)}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-sm shrink-0 group-hover:scale-105 transition-transform">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">
              {totalCartCount === 0 ? '0 items in Cart • Empty' : `${totalCartCount} items • Live Running Estimate`}
            </p>
            <p className="text-base font-black text-orange-400 leading-tight">
              ₹{grandTotal.toLocaleString('en-IN')}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            className="hidden sm:inline-block px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            View Drawer
          </button>
          <Link
            to="/checkout"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0"
          >
            <span>Checkout</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
