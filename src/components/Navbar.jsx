import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  UtensilsCrossed, 
  PartyPopper, 
  ShoppingBag, 
  Menu, 
  X, 
  Sparkles, 
  BookOpenCheck,
  ShieldCheck,
  PhoneCall,
  Check
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCartCount, grandTotal, setIsCartDrawerOpen } = useBooking();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Book a Chef', path: '/book-chef', icon: UtensilsCrossed, accent: 'text-orange-500' },
    { name: 'Plan an Event', path: '/plan-event', icon: PartyPopper, accent: 'text-amber-500' },
    { name: 'Why Us', path: '/why-us' },
    { name: 'Project Docs', path: '/project-docs', badge: 'SE 2026' },
  ];

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-xs transition-all">
      {/* Top announcement bar */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 text-white text-xs py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase">SE Project</span>
            <span className="hidden sm:inline">On-Demand Domestic Culinary & Budget House Party Services</span>
            <span className="sm:hidden">On-Demand Domestic Chefs</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <Link 
              to="/project-docs"
              className="underline hover:text-orange-200 transition-colors flex items-center gap-1 font-semibold"
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              SRS & Team Specs
            </Link>
            <span className="hidden md:inline text-orange-200">•</span>
            <span className="hidden md:flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Police Verified & Hygienic
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link 
            to="/" 
            onClick={closeMobile}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors">
                  Plate <span className="text-orange-600">&</span> Party
                </span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded-full">
                  Fast
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Domestic Chefs & Budget Event Services
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'text-orange-600 bg-orange-50/90 font-bold shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`
                  }
                >
                  {Icon && <Icon className={`w-4 h-4 ${link.accent || ''}`} />}
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md border border-slate-200">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Action CTAs: Dynamic Cart & Checkout Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition-all duration-200 active:scale-95 group"
              aria-label="View Cart and Order Summary"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900 animate-bounce">
                    {totalCartCount}
                  </span>
                )}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[10px] uppercase font-semibold text-slate-400 leading-tight">Order Total</p>
                <p className="text-sm font-bold text-orange-400 leading-tight">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </p>
              </div>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-slate-700 hover:bg-orange-50 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-orange-100 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  {Icon && <Icon className={`w-4 h-4 ${link.accent || 'text-slate-500'}`} />}
                  <span>{link.name}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                closeMobile();
                setIsCartDrawerOpen(true);
              }}
              className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-900 text-white text-center flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4 text-orange-400" />
              <span>Cart ({totalCartCount}) • ₹{grandTotal}</span>
            </button>
            <Link
              to="/checkout"
              onClick={closeMobile}
              className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-orange-600 text-white text-center flex items-center justify-center gap-1"
            >
              <span>Checkout →</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
