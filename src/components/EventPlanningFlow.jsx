import React from 'react';
import { 
  PartyPopper, 
  Armchair, 
  Table2, 
  Utensils, 
  Sparkles, 
  GlassWater, 
  Plus, 
  Minus, 
  Check, 
  Sparkle, 
  BadgePercent,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { 
  EVENT_RENTAL_ITEMS, 
  DECORATION_THEMES, 
  NON_ALCOHOLIC_DRINKS, 
  BARTENDER_SERVICE_BASE_FEE 
} from '../data/mockData';

export default function EventPlanningFlow({ eventPlan, setEventPlan, onGoToCart }) {
  
  // Counter helper for rentals
  const updateRentalQuantity = (key, delta) => {
    setEventPlan(prev => ({
      ...prev,
      rentals: {
        ...prev.rentals,
        [key]: Math.max(0, (prev.rentals[key] || 0) + delta)
      }
    }));
  };

  const setRentalDirect = (key, value) => {
    const parsed = parseInt(value, 10);
    setEventPlan(prev => ({
      ...prev,
      rentals: {
        ...prev.rentals,
        [key]: isNaN(parsed) ? 0 : Math.max(0, parsed)
      }
    }));
  };

  // Decoration theme handler (supports toggle)
  const setDecorationTheme = (themeId) => {
    setEventPlan(prev => ({
      ...prev,
      decoration: {
        ...prev.decoration,
        themeId: prev.decoration.themeId === themeId ? null : themeId
      }
    }));
  };

  // Decoration rooms counter
  const updateRoomCount = (delta) => {
    setEventPlan(prev => ({
      ...prev,
      decoration: {
        ...prev.decoration,
        rooms: Math.max(1, prev.decoration.rooms + delta)
      }
    }));
  };

  // Drink Corner: Toggle bartender
  const toggleBartender = () => {
    setEventPlan(prev => ({
      ...prev,
      drinks: {
        ...prev.drinks,
        enableBartender: !prev.drinks.enableBartender
      }
    }));
  };

  // Drink Corner: Multi-select drink types
  const toggleDrinkType = (drinkId) => {
    setEventPlan(prev => {
      const exists = prev.drinks.selectedDrinkIds.includes(drinkId);
      let updated;
      if (exists) {
        updated = prev.drinks.selectedDrinkIds.filter(id => id !== drinkId);
      } else {
        updated = [...prev.drinks.selectedDrinkIds, drinkId];
      }
      return {
        ...prev,
        drinks: {
          ...prev.drinks,
          selectedDrinkIds: updated
        }
      };
    });
  };

  // Drink Corner: Guest counter
  const updateDrinkGuests = (delta) => {
    setEventPlan(prev => ({
      ...prev,
      drinks: {
        ...prev.drinks,
        guestCount: Math.max(1, prev.drinks.guestCount + delta)
      }
    }));
  };

  // Computations
  const chairsCost = (eventPlan.rentals.chairs || 0) * EVENT_RENTAL_ITEMS[0].unitPrice;
  const tablesCost = (eventPlan.rentals.tables || 0) * EVENT_RENTAL_ITEMS[1].unitPrice;
  const cutleryCost = (eventPlan.rentals.cutlery || 0) * EVENT_RENTAL_ITEMS[2].unitPrice;
  const rentalsTotal = chairsCost + tablesCost + cutleryCost;

  const selectedTheme = eventPlan.decoration.themeId 
    ? DECORATION_THEMES.find(t => t.id === eventPlan.decoration.themeId) 
    : null;
  const decorationTotal = selectedTheme ? selectedTheme.basePricePerRoom * (eventPlan.decoration.rooms || 1) : 0;

  const bartenderCost = eventPlan.drinks.enableBartender ? BARTENDER_SERVICE_BASE_FEE : 0;
  const selectedDrinks = NON_ALCOHOLIC_DRINKS.filter(d => eventPlan.drinks.selectedDrinkIds.includes(d.id));
  const drinksPerGuestCost = selectedDrinks.reduce((sum, d) => sum + d.pricePerGuest, 0);
  const drinksTotal = bartenderCost + (drinksPerGuestCost * (eventPlan.drinks.guestCount || 1));

  const grandEventTotal = rentalsTotal + decorationTotal + drinksTotal;

  return (
    <section id="plan-party" className="py-12 lg:py-16 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <PartyPopper className="w-3.5 h-3.5 text-amber-600" /> Core Flow 2 • Event & Party Add-ons
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Event & House Party Management
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Rent facilities, choose room decoration themes multiplied by your room count, and set up a non-alcoholic craft beverage corner with a dedicated mixologist.
          </p>
        </div>

        <div className="space-y-10">
          
          {/* ================= 1. RENTAL FACILITIES ================= */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-2">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Armchair className="w-5 h-5 text-amber-500" />
                  Rent Event Facilities
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Banquet seating, buffet tables, and sanitized ceramic plate sets delivered to your home.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 font-semibold uppercase">Rentals Subtotal:</span>
                <p className="text-xl font-black text-slate-900">₹{rentalsTotal.toLocaleString('en-IN')}</p>
              </div>
            </div>

            {/* 3 Rental Item Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              
              {/* Chairs input */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      Seating
                    </span>
                    <span className="text-sm font-bold text-slate-900">₹{EVENT_RENTAL_ITEMS[0].unitPrice} / chair</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{EVENT_RENTAL_ITEMS[0].name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{EVENT_RENTAL_ITEMS[0].desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Quantity:</span>
                  <div className="flex items-center bg-white border border-slate-300 rounded-xl p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => updateRentalQuantity('chairs', -1)}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition-colors"
                      aria-label="Decrease chairs"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={eventPlan.rentals.chairs}
                      onChange={(e) => setRentalDirect('chairs', e.target.value)}
                      className="w-14 text-center font-bold text-slate-900 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateRentalQuantity('chairs', 1)}
                      className="w-8 h-8 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold flex items-center justify-center transition-colors"
                      aria-label="Increase chairs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tables input */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      Tables
                    </span>
                    <span className="text-sm font-bold text-slate-900">₹{EVENT_RENTAL_ITEMS[1].unitPrice} / table</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{EVENT_RENTAL_ITEMS[1].name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{EVENT_RENTAL_ITEMS[1].desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Quantity:</span>
                  <div className="flex items-center bg-white border border-slate-300 rounded-xl p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => updateRentalQuantity('tables', -1)}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition-colors"
                      aria-label="Decrease tables"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={eventPlan.rentals.tables}
                      onChange={(e) => setRentalDirect('tables', e.target.value)}
                      className="w-14 text-center font-bold text-slate-900 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateRentalQuantity('tables', 1)}
                      className="w-8 h-8 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold flex items-center justify-center transition-colors"
                      aria-label="Increase tables"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Plates/Cutlery input */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      Tableware
                    </span>
                    <span className="text-sm font-bold text-slate-900">₹{EVENT_RENTAL_ITEMS[2].unitPrice} / kit</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{EVENT_RENTAL_ITEMS[2].name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{EVENT_RENTAL_ITEMS[2].desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Quantity:</span>
                  <div className="flex items-center bg-white border border-slate-300 rounded-xl p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => updateRentalQuantity('cutlery', -1)}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition-colors"
                      aria-label="Decrease cutlery"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={eventPlan.rentals.cutlery}
                      onChange={(e) => setRentalDirect('cutlery', e.target.value)}
                      className="w-14 text-center font-bold text-slate-900 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateRentalQuantity('cutlery', 1)}
                      className="w-8 h-8 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold flex items-center justify-center transition-colors"
                      aria-label="Increase cutlery"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ================= 2. DECORATION MODULE (STYLE DROPDOWN + ROOMS MULTIPLIER) ================= */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-2">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  House Party Decoration Module
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pick a curated style. Price multiplies automatically based on the number of rooms you decorate.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 font-semibold uppercase">Decoration Total:</span>
                <p className="text-xl font-black text-purple-700">₹{decorationTotal.toLocaleString('en-IN')}</p>
                <p className="text-[10px] text-slate-500">
                  {selectedTheme 
                    ? `(₹${selectedTheme.basePricePerRoom} × ${eventPlan.decoration.rooms} ${eventPlan.decoration.rooms === 1 ? 'Room' : 'Rooms'})`
                    : '(No theme selected)'}
                </p>
              </div>
            </div>

            <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Style Dropdown & Room Counter */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Decoration Style / Theme
                  </label>
                  <select
                    value={eventPlan.decoration.themeId || ''}
                    onChange={(e) => setDecorationTheme(e.target.value || null)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option value="">-- No Decoration Selected (Optional) --</option>
                    {DECORATION_THEMES.map(theme => (
                      <option key={theme.id} value={theme.id}>
                        {theme.name} — ₹{theme.basePricePerRoom} / room ({theme.tag})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Room Counter (Multiplier!) */}
                <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="block text-xs font-bold text-purple-950 uppercase tracking-wider">
                        Number of Rooms
                      </label>
                      <p className="text-xs text-purple-700">Multiplies the base decoration package price</p>
                    </div>

                    <div className="flex items-center bg-white border border-purple-300 rounded-xl p-1 shadow-sm">
                      <button
                        type="button"
                        onClick={() => updateRoomCount(-1)}
                        className="w-9 h-9 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold flex items-center justify-center transition-colors"
                        aria-label="Decrease rooms"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-12 text-center font-black text-purple-950 text-base">
                        {eventPlan.decoration.rooms}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateRoomCount(1)}
                        className="w-9 h-9 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold flex items-center justify-center transition-colors"
                        aria-label="Increase rooms"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Selected Theme Details Card */}
                {selectedTheme ? (
                  <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-900">{selectedTheme.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-purple-700">₹{selectedTheme.basePricePerRoom} base</span>
                        <button
                          type="button"
                          onClick={() => setDecorationTheme(null)}
                          className="text-[11px] font-bold text-rose-600 hover:text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-2">
                      {selectedTheme.desc}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      <span className="font-bold text-slate-700">Best for:</span> {selectedTheme.idealFor}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center">
                    <Sparkles className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-xs font-bold text-slate-700">No Decoration Theme Selected</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Click any theme card on the right to add room styling.</p>
                  </div>
                )}
              </div>

              {/* Theme Showcase Visual Cards */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-3">
                {DECORATION_THEMES.map(theme => {
                  const isSelected = eventPlan.decoration.themeId === theme.id;
                  return (
                    <div
                      key={theme.id}
                      onClick={() => setDecorationTheme(theme.id)}
                      className={`relative rounded-2xl overflow-hidden cursor-pointer border-2 transition-all group ${
                        isSelected
                          ? 'border-purple-600 ring-2 ring-purple-500/20 shadow-md'
                          : 'border-slate-200 hover:border-purple-300 opacity-90 hover:opacity-100'
                      }`}
                    >
                      <div className="h-28 sm:h-32 overflow-hidden bg-slate-100">
                        <img 
                          src={theme.image} 
                          alt={theme.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                      </div>
                      <div className="p-3 bg-white">
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-xs text-slate-900 truncate">{theme.name}</p>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />}
                        </div>
                        <p className="text-[11px] font-semibold text-purple-700 mt-0.5">
                          ₹{theme.basePricePerRoom} <span className="text-[10px] text-slate-400 font-normal">/room</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* ================= 3. NON-ALCOHOLIC DRINK CORNER ================= */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-2">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <GlassWater className="w-5 h-5 text-cyan-600" />
                  Non-Alcoholic Drink Corner & Mixologist
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Handcrafted mocktails, spritzers, and refreshing tonics with an optional dedicated drink maker.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 font-semibold uppercase">Drink Corner Total:</span>
                <p className="text-xl font-black text-cyan-800">₹{drinksTotal.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <div className="pt-6 space-y-6">
              
              {/* Bartender Toggle Banner */}
              <div className={`p-4 sm:p-5 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                eventPlan.drinks.enableBartender 
                  ? 'bg-cyan-50/80 border-cyan-500 shadow-sm' 
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    eventPlan.drinks.enableBartender ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    <Sparkle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      Add Dedicated Mocktail Artisan / Drink Maker
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5 max-w-xl">
                      A uniformed beverage specialist will manage the drink bar for 3 hours, mix drinks live, serve guests, and maintain clean glassware.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="text-right">
                    <span className="text-base font-black text-slate-900">+₹{BARTENDER_SERVICE_BASE_FEE}</span>
                    <p className="text-[10px] text-slate-400">Fixed service fee</p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleBartender}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      eventPlan.drinks.enableBartender
                        ? 'bg-cyan-600 text-white shadow'
                        : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {eventPlan.drinks.enableBartender ? '✓ Added to Event' : '+ Add Drink Maker'}
                  </button>
                </div>
              </div>

              {/* Number of Guests counter for beverage kits */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200 gap-3">
                <div>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Number of Beverage Guests
                  </span>
                  <p className="text-xs text-slate-500">Calculates fresh syrups, citrus garnishes, and ice supplies</p>
                </div>

                <div className="flex items-center bg-white border border-slate-300 rounded-xl p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => updateDrinkGuests(-1)}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-16 text-center font-bold text-slate-900 text-sm">
                    {eventPlan.drinks.guestCount} {eventPlan.drinks.guestCount === 1 ? 'Guest' : 'Guests'}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateDrinkGuests(1)}
                    className="w-8 h-8 rounded-lg bg-cyan-100 hover:bg-cyan-200 text-cyan-800 font-bold flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Multi-select drink types */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Multi-Select Signature Mocktail Menu ({eventPlan.drinks.selectedDrinkIds.length} Selected)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {NON_ALCOHOLIC_DRINKS.map(drink => {
                    const isSelected = eventPlan.drinks.selectedDrinkIds.includes(drink.id);
                    return (
                      <div
                        key={drink.id}
                        onClick={() => toggleDrinkType(drink.id)}
                        className={`p-3.5 rounded-2xl cursor-pointer border-2 transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-cyan-50/60 border-cyan-500 ring-1 ring-cyan-500/20'
                            : 'bg-white border-slate-200 hover:border-cyan-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-cyan-600 text-white' : 'border-2 border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h5 className="font-bold text-xs text-slate-900 truncate">{drink.name}</h5>
                            <span className="text-xs font-bold text-cyan-700 shrink-0">
                              +₹{drink.pricePerGuest} <span className="text-[10px] text-slate-400">/guest</span>
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{drink.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

          {/* Flow 2 Bottom Action Bar */}
          <div className="bg-slate-900 text-white p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Event & Party Management Total</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-amber-400">₹{grandEventTotal.toLocaleString('en-IN')}</span>
                <span className="text-xs text-slate-400">
                  (Rentals: ₹{rentalsTotal} + Decor: ₹{decorationTotal} + Drinks: ₹{drinksTotal})
                </span>
              </div>
            </div>

            <button
              onClick={onGoToCart}
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 transition-all"
            >
              <span>Review Order & Checkout</span>
              <PartyPopper className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
