import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  UtensilsCrossed, 
  Clock, 
  Calendar, 
  Users, 
  ShoppingBag, 
  Sparkles, 
  Check, 
  Star, 
  ArrowRight, 
  ArrowLeft,
  Search,
  BadgeCheck,
  CheckCircle2,
  ChefHat,
  Award,
  ExternalLink,
  PartyPopper
} from 'lucide-react';
import { 
  MEAL_TYPES, 
  INGREDIENT_OPTIONS, 
  MENU_ITEMS, 
  AVAILABLE_CHEFS, 
  getDishPrice 
} from '../data/mockData';
import { useBooking } from '../context/BookingContext';
import ChefProfileModal from '../components/ChefProfileModal';

export default function BookChefPage() {
  const navigate = useNavigate();
  const {
    chefBooking,
    updateChefBookingField,
    toggleDish,
    selectChef,
    currentSourcingMode,
    dishesCost,
    chefBaseFee,
    chefFlowTotal,
    setIsCartDrawerOpen
  } = useBooking();

  const [currentStep, setCurrentStep] = useState(1);
  const [menuSearch, setMenuSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeModalChef, setActiveModalChef] = useState(null);

  // Filtered menu items
  const filteredDishes = MENU_ITEMS.filter(dish => {
    const matchesCategory = activeCategory === 'All' || dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
                          dish.desc.toLowerCase().includes(menuSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-10 sm:py-14 bg-slate-50/60 min-h-screen animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Breadcrumb */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <UtensilsCrossed className="w-3.5 h-3.5 text-orange-600" />
            <span>Dedicated Service • On-Demand Domestic Chef</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Book a Personal Domestic Chef
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Select your meal time, choose who supplies the ingredients, build your customized home menu, and pick your favorite top-rated chef.
          </p>
        </div>

        {/* Stepper Progress Bar */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            {[
              { num: 1, title: 'Time & Meal' },
              { num: 2, title: 'Ingredients' },
              { num: 3, title: 'Menu Builder' },
              { num: 4, title: 'Select Chef' }
            ].map(step => {
              const isActive = currentStep === step.num;
              const isPast = currentStep > step.num;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setCurrentStep(step.num)}
                  className={`p-3 rounded-2xl transition-all text-left sm:text-center border ${
                    isActive 
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20' 
                      : isPast
                        ? 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between sm:justify-center gap-1.5 mb-1">
                    <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                      isActive ? 'bg-white text-orange-600' : isPast ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {isPast ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.num}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider hidden sm:inline">Step {step.num}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold truncate">{step.title}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Wizard Form Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
          
          {/* ================= STEP 1: TIME & MEAL SELECTION ================= */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Step 1 of 4</span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">Select Meal Type & Time Slot</h2>
                <p className="text-sm text-slate-600">Choose when you want the domestic chef to cook at your kitchen.</p>
              </div>

              {/* Meal Type Dropdown & Cards */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-slate-800">
                  Select Meal Type <span className="text-orange-500">*</span>
                </label>
                
                <select
                  value={chefBooking.mealType}
                  onChange={(e) => updateChefBookingField('mealType', e.target.value)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                >
                  {MEAL_TYPES.map(meal => (
                    <option key={meal.id} value={meal.id}>
                      {meal.label} ({meal.time})
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {MEAL_TYPES.map(meal => {
                    const isSelected = chefBooking.mealType === meal.id;
                    return (
                      <div
                        key={meal.id}
                        onClick={() => updateChefBookingField('mealType', meal.id)}
                        className={`p-3.5 rounded-xl cursor-pointer border transition-all ${
                          isSelected
                            ? 'bg-orange-50 border-orange-500 ring-2 ring-orange-500/30'
                            : 'bg-white border-slate-200 hover:border-orange-300 hover:bg-orange-50/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className={`font-bold text-sm ${isSelected ? 'text-orange-700' : 'text-slate-900'}`}>
                            {meal.label}
                          </p>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-orange-600" />}
                        </div>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3 text-slate-400" /> {meal.time}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Date, Time & Number of Guests Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Date of Booking
                  </label>
                  <input
                    type="date"
                    value={chefBooking.date}
                    onChange={(e) => updateChefBookingField('date', e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Chef Arrival Slot
                  </label>
                  <select
                    value={chefBooking.timeSlot}
                    onChange={(e) => updateChefBookingField('timeSlot', e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  >
                    <option value="Instant (Arrives in 30-40 mins)">Instant (Arrives in 30-40 mins)</option>
                    <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                    <option value="01:00 PM - 02:00 PM">01:00 PM - 02:00 PM</option>
                    <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM</option>
                    <option value="08:00 PM - 09:00 PM">08:00 PM - 09:00 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Number of People / Diners
                  </label>
                  <div className="flex items-center bg-slate-50 border border-slate-300 rounded-xl p-1 shadow-xs">
                    <button
                      type="button"
                      onClick={() => updateChefBookingField('guestCount', Math.max(1, chefBooking.guestCount - 1))}
                      className="w-10 h-10 rounded-lg bg-white hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition-colors border border-slate-200"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-bold text-slate-900 text-base">
                      {chefBooking.guestCount} {chefBooking.guestCount === 1 ? 'Person' : 'People'}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateChefBookingField('guestCount', chefBooking.guestCount + 1)}
                      className="w-10 h-10 rounded-lg bg-orange-100 hover:bg-orange-200 text-orange-800 font-bold flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 1 Actions */}
              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  <span>Next: Ingredient Sourcing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 2: INGREDIENT SOURCING OPTION ================= */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Step 2 of 4</span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">Ingredient Sourcing Option</h2>
                <p className="text-sm text-slate-600">
                  Choose how ingredients are sourced. In the next step, dishes will display customized prices based on your selection.
                </p>
              </div>

              {/* Cards for Option A & Option B */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Option A: Customer provides ingredients */}
                <div
                  onClick={() => updateChefBookingField('sourcingMode', 'customer_provided')}
                  className={`relative p-5 rounded-2xl cursor-pointer border-2 transition-all flex flex-col justify-between ${
                    currentSourcingMode === 'customer_provided'
                      ? 'bg-white border-orange-500 shadow-md ring-2 ring-orange-400/20'
                      : 'bg-white border-slate-200 hover:border-orange-300'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 mb-2">
                          {INGREDIENT_OPTIONS.CUSTOMER_PROVIDES.tag}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900">
                          {INGREDIENT_OPTIONS.CUSTOMER_PROVIDES.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                          {INGREDIENT_OPTIONS.CUSTOMER_PROVIDES.subtitle}
                        </p>
                      </div>
                      
                      {/* Price notification text as required */}
                      <div className="text-right">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200">
                          Price calculated per dish in the next step
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {INGREDIENT_OPTIONS.CUSTOMER_PROVIDES.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                      {INGREDIENT_OPTIONS.CUSTOMER_PROVIDES.perks.map((perk, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Selection Status:</span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                      currentSourcingMode === 'customer_provided'
                        ? 'bg-orange-500 text-white shadow'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {currentSourcingMode === 'customer_provided' ? '✓ Selected' : 'Click to Select'}
                    </span>
                  </div>
                </div>

                {/* Option B: Chef brings all ingredients and utensils */}
                <div
                  onClick={() => updateChefBookingField('sourcingMode', 'chef_provided')}
                  className={`relative p-5 rounded-2xl cursor-pointer border-2 transition-all flex flex-col justify-between ${
                    currentSourcingMode === 'chef_provided'
                      ? 'bg-white border-orange-500 shadow-md ring-2 ring-orange-400/20'
                      : 'bg-white border-slate-200 hover:border-orange-300'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 mb-2">
                          {INGREDIENT_OPTIONS.CHEF_BRINGS.tag}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900">
                          {INGREDIENT_OPTIONS.CHEF_BRINGS.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                          {INGREDIENT_OPTIONS.CHEF_BRINGS.subtitle}
                        </p>
                      </div>

                      {/* Price notification text as required */}
                      <div className="text-right">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-orange-50 text-orange-800 text-[11px] font-bold border border-orange-200">
                          Price calculated per dish in the next step
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {INGREDIENT_OPTIONS.CHEF_BRINGS.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                      {INGREDIENT_OPTIONS.CHEF_BRINGS.perks.map((perk, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Selection Status:</span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                      currentSourcingMode === 'chef_provided'
                        ? 'bg-orange-500 text-white shadow'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {currentSourcingMode === 'chef_provided' ? '✓ Selected' : 'Click to Select'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Navigation Actions */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-white flex items-center gap-2 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  <span>Next: Build Menu (Dynamic Pricing)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 3: MENU BUILDER (DYNAMIC PRICING) ================= */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Step 3 of 4</span>
                    <h2 className="text-2xl font-bold text-slate-900 mt-1">Custom Menu Builder</h2>
                    <p className="text-sm text-slate-600">
                      Dishes are actively priced based on your chosen ingredient sourcing mode.
                    </p>
                  </div>
                  <div className="bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl text-xs font-bold self-start sm:self-auto">
                    {(chefBooking?.selectedDishes || []).length} Dish(es) Chosen • For {chefBooking?.guestCount || 1} {(chefBooking?.guestCount || 1) === 1 ? 'person' : 'people'}
                  </div>
                </div>
              </div>

              {/* Active Pricing Mode Banner & Quick Toggle */}
              <div className={`p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                currentSourcingMode === 'customer_provided'
                  ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50/70 border-amber-300 text-amber-950'
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    currentSourcingMode === 'customer_provided' ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                  }`}>
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs uppercase tracking-wider">Active Pricing Mode:</span>
                      <span className="font-bold text-xs px-2 py-0.5 rounded-full bg-white border border-current">
                        {currentSourcingMode === 'customer_provided' ? 'Customer Provides Ingredients' : 'Chef Brings Everything'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {currentSourcingMode === 'customer_provided' ? (
                        <span>
                          Displaying <strong>Chef's Cooking Fee only</strong> per dish (e.g. ₹40–₹80/person). You supply groceries.
                        </span>
                      ) : (
                        <span>
                          Displaying <strong>Combined All-Inclusive Price</strong> per dish (Fresh ingredients + Chef cooking fee).
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Instant switch buttons */}
                <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => updateChefBookingField('sourcingMode', 'customer_provided')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentSourcingMode === 'customer_provided'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    I supply groceries
                  </button>
                  <button
                    type="button"
                    onClick={() => updateChefBookingField('sourcingMode', 'chef_provided')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentSourcingMode === 'chef_provided'
                        ? 'bg-orange-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Chef brings all
                  </button>
                </div>
              </div>

              {/* Filters & Search Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {['All', 'Veg', 'Non-Veg', 'Continental'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                        activeCategory === cat
                          ? 'bg-slate-900 text-white shadow'
                          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {cat === 'Veg' && '🥦 '}
                      {cat === 'Non-Veg' && '🍗 '}
                      {cat === 'Continental' && '🍝 '}
                      {cat} Dishes
                    </button>
                  ))}
                </div>

                <div className="relative sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search dishes..."
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Dishes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
                {filteredDishes.map(dish => {
                  const isChecked = chefBooking.selectedDishes.some(d => d.id === dish.id);
                  const activePrice = getDishPrice(dish, currentSourcingMode);
                  const dishSubtotalForGuests = activePrice * chefBooking.guestCount;

                  return (
                    <div
                      key={dish.id}
                      onClick={() => toggleDish(dish)}
                      className={`p-4 rounded-2xl cursor-pointer border-2 transition-all flex items-start gap-3 ${
                        isChecked
                          ? 'bg-orange-50/70 border-orange-500 ring-1 ring-orange-500/20'
                          : 'bg-white border-slate-200 hover:border-orange-200 hover:bg-orange-50/20'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center transition-colors ${
                        isChecked ? 'bg-orange-600 text-white' : 'border-2 border-slate-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {dish.name}
                          </h4>

                          <div className="text-right shrink-0">
                            <span className="text-sm font-black text-orange-600">
                              ₹{activePrice} <span className="text-[10px] text-slate-400 font-normal">/person</span>
                            </span>
                            <p className="text-[10px] font-bold text-slate-500">
                              = ₹{dishSubtotalForGuests} for {chefBooking.guestCount}
                            </p>
                          </div>
                        </div>
                        
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                          {dish.desc}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            dish.category === 'Veg' ? 'bg-emerald-100 text-emerald-800' :
                            dish.category === 'Non-Veg' ? 'bg-rose-100 text-rose-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {dish.category}
                          </span>

                          {currentSourcingMode === 'customer_provided' ? (
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              Cooking labor only
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              All-inclusive
                            </span>
                          )}

                          <span className="text-[10px] text-slate-400">• {dish.calories}</span>
                          <span className="text-[10px] text-slate-400">• {dish.prepTime}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Special dietary or spice instructions */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Chef Cooking Instructions / Spice Preference
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mild spice, less oil, no peanuts, extra garlic naan..."
                  value={chefBooking.cookingNote || ''}
                  onChange={(e) => updateChefBookingField('cookingNote', e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              {/* Navigation Actions */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 flex items-center gap-2 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Ingredients</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all"
                >
                  <span>Next: Choose Available Chef</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 4: CHEF SELECTION ================= */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Step 4 of 4</span>
                    <h2 className="text-2xl font-bold text-slate-900 mt-1">Select Available Chef</h2>
                    <p className="text-sm text-slate-600">
                      Click any chef card to view their complete portfolio, social media, awards, speeches, and VIP catering experience.
                    </p>
                  </div>
                  {chefBooking.selectedChef && (
                    <div className="bg-emerald-100 text-emerald-900 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {chefBooking.selectedChef.name} Selected
                    </div>
                  )}
                </div>
              </div>

              {/* Chef Cards Grid with Modal Trigger */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AVAILABLE_CHEFS.map(chef => {
                  const isSelected = chefBooking.selectedChef?.id === chef.id;
                  return (
                    <div
                      key={chef.id}
                      onClick={() => setActiveModalChef(chef)}
                      className={`relative p-5 rounded-2xl cursor-pointer border-2 transition-all flex flex-col justify-between group hover:-translate-y-0.5 ${
                        isSelected
                          ? 'bg-white border-orange-500 shadow-lg ring-2 ring-orange-500/20'
                          : 'bg-white border-slate-200 hover:border-orange-300 hover:shadow-md'
                      }`}
                    >
                      <div>
                        {/* Top info */}
                        <div className="flex items-center gap-3.5 mb-3">
                          <img
                            src={chef.avatar}
                            alt={chef.name}
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-orange-100 shadow-sm group-hover:scale-105 transition-transform"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-extrabold text-base text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                                {chef.name}
                              </h3>
                              <BadgeCheck className="w-4 h-4 text-blue-500 shrink-0" />
                            </div>
                            <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 mt-0.5">
                              {chef.badge}
                            </span>
                          </div>
                        </div>

                        {/* Rating Stars (1 to 5 stars) */}
                        <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl mb-3">
                          <div className="flex items-center gap-1.5">
                            <div className="flex text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3.5 h-3.5 ${
                                    i < Math.floor(chef.rating)
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'fill-slate-200 text-slate-200'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs font-black text-slate-900">{chef.rating}</span>
                            <span className="text-[11px] text-slate-400">({chef.reviewsCount})</span>
                          </div>

                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                            {chef.eta}
                          </span>
                        </div>

                        {/* Bio summary */}
                        <p className="text-xs text-slate-600 mb-3 line-clamp-2 leading-relaxed">
                          {chef.bio}
                        </p>

                        {/* Highlights sneak peek */}
                        <div className="flex items-center gap-1.5 text-[11px] text-purple-700 font-semibold mb-3 bg-purple-50 px-2.5 py-1 rounded-lg">
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{chef.achievements[0]}</span>
                        </div>

                        {/* Specialties Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {chef.specialties.map((spec, i) => (
                            <span
                              key={i}
                              className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Pricing, View Deep Profile & Selection Button */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400">Service Base Fee</p>
                          <p className="text-lg font-black text-slate-900">₹{chef.baseFee}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveModalChef(chef);
                            }}
                            className="px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-orange-600 hover:bg-orange-50 border border-slate-200 transition-colors flex items-center gap-1"
                          >
                            <span>Profile</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              selectChef(chef);
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                              isSelected
                                ? 'bg-emerald-600 text-white shadow'
                                : 'bg-slate-900 hover:bg-orange-600 text-white'
                            }`}
                          >
                            {isSelected ? '✓ Selected' : 'Choose'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Navigation Actions */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 flex items-center gap-2 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Menu</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsCartDrawerOpen(true)}
                    className="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
                  >
                    View Summary
                  </button>
                  <Link
                    to="/plan-event"
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all"
                  >
                    <span>Also Need Party Rentals?</span>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                  </Link>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* BOTTOM CROSS-PROMO BANNER */}
        <div className="max-w-4xl mx-auto mt-10 p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <PartyPopper className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">Hosting a gathering or celebration at home?</h4>
              <p className="text-xs text-slate-600">Rent chairs, buffet tables, matching cutlery, room lighting & mocktails on the same invoice.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/plan-event"
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition-colors"
            >
              Plan Party Add-ons →
            </Link>
            <Link
              to="/checkout"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-colors"
            >
              Go to Checkout
            </Link>
          </div>
        </div>

      </div>

      {/* Deep Profile Modal */}
      <ChefProfileModal
        chef={activeModalChef}
        isOpen={Boolean(activeModalChef)}
        onClose={() => setActiveModalChef(null)}
        isSelected={chefBooking.selectedChef?.id === activeModalChef?.id}
        onSelectChef={selectChef}
      />
    </div>
  );
}
