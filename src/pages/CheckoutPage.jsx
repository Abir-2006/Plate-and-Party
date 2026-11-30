import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  ShoppingBag, 
  Trash2, 
  CheckCircle2, 
  UtensilsCrossed, 
  PartyPopper, 
  Tag, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Armchair, 
  GlassWater, 
  ChefHat, 
  Printer, 
  PhoneCall, 
  MessageSquare, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  CreditCard, 
  Check, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { 
  MEAL_TYPES, 
  EVENT_RENTAL_ITEMS, 
  getDishPrice 
} from '../data/mockData';
import { useBooking } from '../context/BookingContext';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    chefBooking,
    eventPlan,
    customerInfo,
    setCustomerInfo,
    currentSourcingMode,
    hasSelectedChef,
    chefBaseFee,
    dishesCost,
    hasChefBooking,
    chefFlowTotal,
    chairsCount,
    tablesCount,
    cutleryCount,
    chairsCost,
    tablesCost,
    cutleryCost,
    rentalsCost,
    hasRentals,
    decorTheme,
    decorRooms,
    decorCost,
    hasDecor,
    hasBartender,
    bartenderFee,
    selectedDrinks,
    drinksCost,
    hasDrinks,
    eventFlowTotal,
    rawSubtotal,
    discountAmount,
    discountedSubtotal,
    platformFee,
    gstTax,
    grandTotal,
    totalCartCount,
    removeDish,
    removeChef,
    removeRental,
    removeDecoration,
    removeBartender,
    removeDrink,
    handleApplyPromo,
    removePromo,
    discountApplied,
    promoError,
    promoCode,
    setPromoCode,
    clearAllCart
  } = useBooking();

  const [inputCoupon, setInputCoupon] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [confirmedBookingData, setConfirmedBookingData] = useState(null);
  const [errors, setErrors] = useState({});

  const mealInfo = MEAL_TYPES.find(m => m.id === chefBooking.mealType) || MEAL_TYPES[2];

  // Handle input changes
  const handleInputChange = (field, value) => {
    setCustomerInfo(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Validate and submit booking
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (totalCartCount === 0) return;

    const newErrors = {};
    if (!customerInfo.fullName.trim()) newErrors.fullName = 'Please enter your full name';
    if (!customerInfo.phone.trim() || customerInfo.phone.length < 10) newErrors.phone = 'Please enter a valid 10-digit phone number';
    if (!customerInfo.address.trim()) newErrors.address = 'Please enter your delivery street address';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    const bookingId = `PNP-${Math.floor(100000 + Math.random() * 900000)}`;
    const bookingSummary = {
      bookingId,
      timestamp: new Date().toLocaleString('en-IN'),
      customer: { ...customerInfo },
      chefBooking: { ...chefBooking },
      eventPlan: { ...eventPlan },
      totals: {
        rawSubtotal,
        discountAmount,
        platformFee,
        gstTax,
        grandTotal
      }
    };

    setConfirmedBookingData(bookingSummary);
    setFormSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Confetti celebration
    confetti({
      particleCount: 110,
      spread: 80,
      origin: { y: 0.55 }
    });
  };

  // ================= VIEW A: CONFIRMED BOOKING RECEIPT =================
  if (formSubmitted && confirmedBookingData) {
    return (
      <div className="py-12 sm:py-16 bg-slate-50 min-h-screen animate-in zoom-in-95 duration-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Confirmed Banner */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl relative overflow-hidden">
            <div className="w-16 h-16 rounded-full bg-white text-orange-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-2">
              Booking Confirmed & Dispatched!
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Plate & Party Service Reserved</h1>
            <p className="text-sm text-orange-100 mt-1 font-medium">
              Booking ID: <span className="font-mono font-bold bg-white/20 px-2.5 py-0.5 rounded text-white">{confirmedBookingData.bookingId}</span>
            </p>
          </div>

          {/* Dispatch Status */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estimated Arrival</span>
                <p className="text-base font-black text-slate-900">
                  {confirmedBookingData.chefBooking.timeSlot || 'Instant Dispatch'} ({confirmedBookingData.chefBooking.date || 'Today'})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold">Crew En Route to Destination</span>
            </div>
          </div>

          {/* Customer & Address Details Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-100 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-600" />
              Service & Delivery Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-semibold text-slate-400">Host Contact:</span>
                <p className="font-bold text-slate-900 text-sm">{confirmedBookingData.customer.fullName}</p>
                <p className="text-slate-600">{confirmedBookingData.customer.phone} • {confirmedBookingData.customer.email || 'No email provided'}</p>
              </div>
              <div>
                <span className="font-semibold text-slate-400">Doorstep Location:</span>
                <p className="font-bold text-slate-900">{confirmedBookingData.customer.address}</p>
                <p className="text-slate-600">{confirmedBookingData.customer.city} {confirmedBookingData.customer.postalCode ? `- ${confirmedBookingData.customer.postalCode}` : ''}</p>
              </div>
            </div>
            {confirmedBookingData.customer.specialInstructions && (
              <div className="mt-2 pt-2 border-t border-slate-100 text-xs">
                <span className="font-semibold text-slate-400">Entry / Spice Instructions: </span>
                <span className="text-slate-700 italic">"{confirmedBookingData.customer.specialInstructions}"</span>
              </div>
            )}
          </div>

          {/* Assigned Chef Card */}
          {hasChefBooking && (
            <div className="bg-white rounded-3xl border border-orange-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-orange-100">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-800">
                  Assigned Domestic Chef
                </span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {confirmedBookingData.chefBooking.sourcingMode === 'chef_provided' 
                    ? '✓ Chef Brings Everything' 
                    : '✓ Customer Supplies Groceries'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={confirmedBookingData.chefBooking.selectedChef?.avatar || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80'}
                    alt="Chef"
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-orange-100 shadow-sm"
                  />
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      {confirmedBookingData.chefBooking.selectedChef?.name || 'Assigned Domestic Chef'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Rating: ★ {confirmedBookingData.chefBooking.selectedChef?.rating || '4.9'} • Police-Verified Domestic Cook
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => alert(`Simulating live call with ${confirmedBookingData.chefBooking.selectedChef?.name || 'Chef'}: +91 98765 43210`)}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-orange-50 transition-colors shadow-2xs"
                    title="Call Chef"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-600" />
                  </button>
                  <button 
                    onClick={() => alert(`Simulating in-app chat with ${confirmedBookingData.chefBooking.selectedChef?.name || 'Chef'}`)}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-orange-50 transition-colors shadow-2xs"
                    title="Chat with Chef"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
              </div>

              {/* Selected Dishes */}
              {confirmedBookingData.chefBooking.selectedDishes?.length > 0 && (
                <div className="pt-2 border-t border-slate-100 text-xs">
                  <span className="font-bold text-slate-700 block mb-1">Dishes Scheduled for Preparation:</span>
                  <div className="space-y-1">
                    {confirmedBookingData.chefBooking.selectedDishes.map((dish, i) => (
                      <div key={i} className="flex justify-between text-slate-600">
                        <span>• {dish.name}</span>
                        <span className="font-semibold text-slate-900">
                          {confirmedBookingData.chefBooking.guestCount} portions
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tax Invoice & Summary Table */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3 text-xs">
            <h3 className="font-bold text-slate-900 uppercase text-xs pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Official Tax Receipt & Payment Summary</span>
              <span className="text-emerald-700 font-semibold lowercase text-[11px]">Payable on arrival</span>
            </h3>

            <div className="space-y-2 text-slate-600">
              <div className="flex justify-between">
                <span>Chef Culinary Services & Menu:</span>
                <span className="font-semibold text-slate-900">₹{confirmedBookingData.totals.rawSubtotal.toLocaleString('en-IN')}</span>
              </div>
              {confirmedBookingData.totals.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Promo Discount Applied:</span>
                  <span>-₹{confirmedBookingData.totals.discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Platform Convenience & Hygiene Fee:</span>
                <span className="font-semibold text-slate-900">₹{confirmedBookingData.totals.platformFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & GST (5%):</span>
                <span className="font-semibold text-slate-900">₹{confirmedBookingData.totals.gstTax}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline text-sm">
              <span className="font-black text-slate-900">Expected Total Paid / Payable:</span>
              <span className="text-2xl font-black text-orange-600">
                ₹{confirmedBookingData.totals.grandTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Print & Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => window.print()}
              className="flex-1 py-3.5 rounded-2xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Print Invoice / Download PDF</span>
            </button>

            <button
              onClick={() => {
                clearAllCart();
                setFormSubmitted(false);
                setConfirmedBookingData(null);
                navigate('/');
              }}
              className="flex-1 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <span>Back to Home</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // ================= VIEW B: CHECKOUT PAGE (FORM + ITEMIZED CART) =================
  return (
    <div className="py-10 sm:py-14 bg-slate-50/60 min-h-screen animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
            <CreditCard className="w-3.5 h-3.5 text-orange-600" />
            <span>Secure Order Checkout</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Review Your Order & Confirm Booking
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Provide your doorstep address and review itemized services before confirming.
          </p>
        </div>

        {/* Empty Cart Gate */}
        {totalCartCount === 0 ? (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-orange-50 border border-orange-200 text-orange-500 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Your cart is currently empty</h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Add personal domestic chef services or house party facilities before proceeding to checkout.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
              <Link
                to="/book-chef"
                className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
              >
                <UtensilsCrossed className="w-4 h-4" /> Book a Chef
              </Link>
              <Link
                to="/plan-event"
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
              >
                <PartyPopper className="w-4 h-4 text-amber-400" /> Plan an Event
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Customer & Delivery Details Form (7 cols) */}
            <form onSubmit={handleBookingSubmit} className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-orange-600" />
                  Contact & Doorstep Location
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Our chef and logistics crew will arrive at this address at the designated time slot.
                </p>
              </div>

              {/* Form Inputs */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Mukherjee"
                      value={customerInfo.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full p-3 bg-slate-50 border rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none ${errors.fullName ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'}`}
                    />
                    {errors.fullName && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 98765 43210"
                      value={customerInfo.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`w-full p-3 bg-slate-50 border rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none ${errors.phone ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'}`}
                    />
                    {errors.phone && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. rahul@example.com"
                      value={customerInfo.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      value={customerInfo.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Street Address / Flat / Building No. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Flat 4B, Greenwood Heights, Salt Lake Sector 5"
                    value={customerInfo.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className={`w-full p-3 bg-slate-50 border rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none ${errors.address ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'}`}
                  />
                  {errors.address && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Special Doorstep or Kitchen Instructions
                  </label>
                  <textarea
                    rows="2"
                    placeholder="e.g. Ring bell twice, gate code 4012, induction stove available..."
                    value={customerInfo.specialInstructions}
                    onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Select Payment Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => handleInputChange('paymentMethod', 'arrival_cod')}
                    className={`p-3.5 rounded-2xl cursor-pointer border-2 transition-all flex items-center justify-between ${customerInfo.paymentMethod === 'arrival_cod' ? 'border-orange-500 bg-orange-50/60 ring-2 ring-orange-400/20' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                  >
                    <div>
                      <p className="font-bold text-xs text-slate-900">Pay on Arrival (COD / UPI)</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Pay chef after cooking / setup</p>
                    </div>
                    {customerInfo.paymentMethod === 'arrival_cod' && <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />}
                  </div>

                  <div
                    onClick={() => handleInputChange('paymentMethod', 'upi_online')}
                    className={`p-3.5 rounded-2xl cursor-pointer border-2 transition-all flex items-center justify-between ${customerInfo.paymentMethod === 'upi_online' ? 'border-orange-500 bg-orange-50/60 ring-2 ring-orange-400/20' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                  >
                    <div>
                      <p className="font-bold text-xs text-slate-900">Online UPI / Net Banking</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Instant simulated settlement</p>
                    </div>
                    {customerInfo.paymentMethod === 'upi_online' && <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />}
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-extrabold text-base shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 group transition-all transform active:scale-95"
                >
                  <span>Confirm Booking (₹{grandTotal.toLocaleString('en-IN')})</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Free cancellation up to 2 hours prior to scheduled arrival
                </p>
              </div>
            </form>

            {/* Right Column: Order Summary with Remove Buttons (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-orange-500" />
                    <span>Order Summary ({totalCartCount} Items)</span>
                  </h2>
                  <button
                    type="button"
                    onClick={clearAllCart}
                    className="text-xs font-semibold text-rose-500 hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                {/* 1. Chef Module Items */}
                {hasChefBooking && (
                  <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                      <span className="flex items-center gap-1.5 text-orange-700">
                        <UtensilsCrossed className="w-3.5 h-3.5" /> Chef: {mealInfo.label}
                      </span>
                      <span>₹{chefFlowTotal}</span>
                    </div>

                    {/* Selected Chef */}
                    {hasSelectedChef && (
                      <div className="flex items-center justify-between text-xs bg-white p-2 rounded-xl border border-orange-100">
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">{chefBooking.selectedChef.name}</p>
                          <p className="text-[10px] text-slate-400">Base Deployment Fee</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-bold text-slate-900">₹{chefBaseFee}</span>
                          <button
                            type="button"
                            onClick={removeChef}
                            className="p-1 rounded-md text-rose-500 hover:bg-rose-50"
                            title="Remove chef"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Selected Dishes */}
                    {(chefBooking?.selectedDishes || []).length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                          Menu ({(chefBooking?.selectedDishes || []).length} dishes for {chefBooking?.guestCount || 1} guests):
                        </span>
                        {(chefBooking?.selectedDishes || []).map((dish) => {
                          const unitPrice = getDishPrice(dish, currentSourcingMode);
                          const total = unitPrice * (chefBooking?.guestCount || 1);
                          return (
                            <div key={dish.id} className="flex items-center justify-between text-xs bg-white p-2 rounded-xl border border-orange-100 gap-2">
                              <div className="min-w-0">
                                <p className="font-bold text-slate-900 truncate">• {dish.name}</p>
                                <p className="text-[10px] text-slate-400">₹{unitPrice} × {chefBooking?.guestCount || 1}</p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="font-bold text-orange-600">₹{total}</span>
                                <button
                                  type="button"
                                  onClick={() => removeDish(dish.id)}
                                  className="p-1 rounded-md text-rose-500 hover:bg-rose-50"
                                  title={`Remove ${dish.name}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. Facility Rentals */}
                {hasRentals && (
                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px] block">
                      Facility Rentals:
                    </span>

                    {chairsCount > 0 && (
                      <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-amber-100">
                        <span>Banquet Chairs ({chairsCount} pcs)</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">₹{chairsCost}</span>
                          <button onClick={() => removeRental('chairs')} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {tablesCount > 0 && (
                      <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-amber-100">
                        <span>Dining Tables ({tablesCount} pcs)</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">₹{tablesCost}</span>
                          <button onClick={() => removeRental('tables')} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {cutleryCount > 0 && (
                      <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-amber-100">
                        <span>Plates & Cutlery ({cutleryCount} kits)</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">₹{cutleryCost}</span>
                          <button onClick={() => removeRental('cutlery')} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Decoration */}
                {hasDecor && (
                  <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200/80 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{decorTheme.name}</p>
                      <p className="text-[10px] text-slate-400">₹{decorTheme.basePricePerRoom} × {decorRooms} {decorRooms === 1 ? 'room' : 'rooms'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-purple-700">₹{decorCost}</span>
                      <button onClick={removeDecoration} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* 4. Drinks & Bartender */}
                {hasDrinks && (
                  <div className="p-3.5 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 space-y-1.5 text-xs">
                    <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px] block">
                      Drink Corner:
                    </span>
                    {hasBartender && (
                      <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-cyan-100">
                        <span>Dedicated Mocktail Bartender</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">₹{bartenderFee}</span>
                          <button onClick={removeBartender} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                    {(selectedDrinks || []).map((d) => (
                      <div key={d.id} className="flex items-center justify-between bg-white p-2 rounded-xl border border-cyan-100">
                        <span>• {d.name} ({eventPlan?.drinks?.guestCount || 1} guests)</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">₹{d.pricePerGuest * (eventPlan?.drinks?.guestCount || 1)}</span>
                          <button onClick={() => removeDrink(d.id)} className="p-1 text-rose-500 hover:bg-rose-50 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Coupon Code Section */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon (e.g. WELCOME50)"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      className="w-full p-2 bg-white border border-slate-300 rounded-xl text-xs font-bold uppercase placeholder:normal-case focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        handleApplyPromo(inputCoupon);
                        setInputCoupon('');
                      }}
                      className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shrink-0"
                    >
                      Apply
                    </button>
                  </div>

                  {promoError && (
                    <p className="text-[11px] text-rose-600 font-semibold mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {promoError}
                    </p>
                  )}

                  {discountApplied && (
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200 text-xs text-emerald-700">
                      <span className="font-bold">Coupon {discountApplied.code} Applied</span>
                      <div className="flex items-center gap-2">
                        <span className="font-black">-₹{discountApplied.amount}</span>
                        <button type="button" onClick={removePromo} className="text-[10px] text-rose-500 hover:underline">
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Price Breakdown Calculation */}
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Services Subtotal:</span>
                    <span className="font-semibold text-slate-900">₹{rawSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Promo Discount:</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Doorstep Hygiene & Platform Fee:</span>
                    <span className="font-semibold text-slate-900">₹{platformFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes & GST (5%):</span>
                    <span className="font-semibold text-slate-900">₹{gstTax.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline text-sm">
                    <span className="font-black text-slate-900">Expected Total Price:</span>
                    <span className="text-2xl font-black text-orange-600">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
