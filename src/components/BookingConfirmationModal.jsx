import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  ChefHat, 
  PartyPopper, 
  Download, 
  PhoneCall, 
  MessageSquare, 
  X,
  FileText,
  Printer
} from 'lucide-react';
import { getDishPrice } from '../data/mockData';

export default function BookingConfirmationModal({ 
  isOpen, 
  onClose, 
  bookingDetails, 
  chefBooking, 
  eventPlan 
}) {
  useEffect(() => {
    if (isOpen) {
      // Trigger festive celebration confetti
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen]);

  if (!isOpen || !bookingDetails) return null;

  const currentSourcingMode = chefBooking.sourcingMode || chefBooking.ingredientOption || 'customer_provided';
  const bookingId = `PNP-${Math.floor(100000 + Math.random() * 900000)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Celebration Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-full bg-white text-orange-600 flex items-center justify-center mx-auto mb-3 shadow-lg">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <span className="inline-block px-3 py-0.5 rounded-full bg-white/25 text-xs font-bold uppercase tracking-wider mb-1">
            Booking Confirmed & Dispatched!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">Plate & Party Service Reserved</h2>
          <p className="text-xs sm:text-sm text-orange-100 mt-1">
            Booking ID: <span className="font-mono font-bold bg-white/20 px-2 py-0.5 rounded">{bookingId}</span>
          </p>
        </div>

        {/* Modal Scrollable Content / Invoice Receipt */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto print:max-h-none print:overflow-visible">
          
          {/* Dispatch Status & Estimated Arrival Timeline */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 uppercase">Estimated Arrival</p>
                <p className="text-sm font-black text-slate-900">
                  {chefBooking.timeSlot || 'In 35 Minutes'} ({chefBooking.date || 'Today'})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-emerald-700">Chef & Crew Dispatched</span>
            </div>
          </div>

          {/* Assigned Chef Card */}
          {bookingDetails.hasChefBooking && (
            <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-800">
                  Assigned Domestic Chef
                </span>
                <span className="text-xs font-semibold text-slate-700 bg-white/80 px-2 py-0.5 rounded border border-orange-100">
                  {currentSourcingMode === 'chef_provided' 
                    ? '✓ Chef Brings Everything (All-Inclusive)' 
                    : '✓ Customer Supplies Ingredients (Cooking Fee Only)'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={chefBooking.selectedChef?.avatar || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80'}
                    alt="Chef"
                    className="w-12 h-12 rounded-xl object-cover border border-white shadow-sm"
                  />
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">
                      {chefBooking.selectedChef?.name || 'Chef Rajesh Sharma'}
                    </h4>
                    <p className="text-xs text-slate-500">
                      Rating: ★ {chefBooking.selectedChef?.rating || '4.9'} • Police-Verified Professional
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => alert(`Connecting call with ${chefBooking.selectedChef?.name || 'Chef'}: +91 98765 43210`)}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-orange-50 transition-colors shadow-sm"
                    title="Call Chef"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-600" />
                  </button>
                  <button 
                    onClick={() => alert(`Starting live in-app chat with ${chefBooking.selectedChef?.name || 'Chef'}`)}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-orange-50 transition-colors shadow-sm"
                    title="Chat with Chef"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
              </div>

              {/* Selected Dishes */}
              {chefBooking.selectedDishes.length > 0 && (
                <div className="mt-3 pt-3 border-t border-orange-200/60 text-xs">
                  <span className="font-bold text-slate-700">Dishes to be Cooked: </span>
                  <div className="space-y-1 mt-1">
                    {chefBooking.selectedDishes.map(d => {
                      const uPrice = getDishPrice(d, currentSourcingMode);
                      return (
                        <div key={d.id} className="flex justify-between text-slate-600">
                          <span>• {d.name} ({chefBooking.guestCount} portions)</span>
                          <span className="font-semibold text-slate-800">
                            ₹{uPrice} × {chefBooking.guestCount} = ₹{uPrice * chefBooking.guestCount}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Event & Party Summary */}
          {(eventPlan.rentals.chairs > 0 || eventPlan.rentals.tables > 0 || eventPlan.drinks.enableBartender) && (
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-amber-900 block mb-1">
                Event Logistics & Decor Summary
              </span>
              <p className="text-slate-700">
                • <span className="font-semibold">Facilities:</span> {eventPlan.rentals.chairs} Chairs, {eventPlan.rentals.tables} Tables, {eventPlan.rentals.cutlery} Plate Sets.
              </p>
              <p className="text-slate-700">
                • <span className="font-semibold">Decoration:</span> Room styling for {eventPlan.decoration.rooms} {eventPlan.decoration.rooms === 1 ? 'room' : 'rooms'}.
              </p>
              <p className="text-slate-700">
                • <span className="font-semibold">Beverage:</span> {eventPlan.drinks.enableBartender ? 'Dedicated Mixologist + Bar Setup' : 'Self-serve drink bar'} for {eventPlan.drinks.guestCount} guests.
              </p>
            </div>
          )}

          {/* Itemized Payment Breakdown Table */}
          <div className="border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
            <h5 className="font-bold text-slate-900 uppercase text-[11px] pb-1 border-b border-slate-100">
              Tax Invoice & Receipt Breakdown
            </h5>

            <div className="flex justify-between text-slate-600">
              <span>Chef Base Deployment Fee:</span>
              <span className="font-semibold text-slate-900">
                ₹{bookingDetails.chefBaseFee.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Selected Dishes ({currentSourcingMode === 'chef_provided' ? 'Ingredients + Cooking' : 'Cooking Labor'}):</span>
              <span className="font-semibold text-slate-900">
                ₹{bookingDetails.dishesCost.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Event Facility Rentals:</span>
              <span className="font-semibold text-slate-900">₹{bookingDetails.rentalsCost.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Party Theme Decoration:</span>
              <span className="font-semibold text-slate-900">₹{bookingDetails.decorCost.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Mocktail Corner & Drink Maker:</span>
              <span className="font-semibold text-slate-900">₹{bookingDetails.drinksCost.toLocaleString('en-IN')}</span>
            </div>

            {bookingDetails.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Special Promo Discount:</span>
                <span>-₹{bookingDetails.discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Platform & Sanitization Fee:</span>
              <span className="font-semibold text-slate-900">₹{bookingDetails.platformFee}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>GST / Taxes (5%):</span>
              <span className="font-semibold text-slate-900">₹{bookingDetails.gstTax}</span>
            </div>

            <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline text-sm">
              <span className="font-black text-slate-900">Total Paid / Payable on Arrival:</span>
              <span className="text-xl font-black text-orange-600">
                ₹{bookingDetails.grandTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handlePrint}
              className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-slate-200"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Print Invoice / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <span>Back to Plate & Party</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
