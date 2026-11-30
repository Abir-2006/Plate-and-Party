import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  X, 
  Trash2, 
  CheckCircle2, 
  UtensilsCrossed, 
  PartyPopper, 
  Tag, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  AlertCircle,
  Armchair,
  GlassWater,
  ChefHat
} from 'lucide-react';
import { 
  MEAL_TYPES, 
  EVENT_RENTAL_ITEMS, 
  getDishPrice 
} from '../data/mockData';
import { useBooking } from '../context/BookingContext';

export default function CartSummary() {
  const navigate = useNavigate();
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    chefBooking,
    eventPlan,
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
    clearAllCart
  } = useBooking();

  const totalItemsCount = totalCartCount || 0;
  const [inputCoupon, setInputCoupon] = useState('');
  const mealInfo = (MEAL_TYPES || []).find(m => m.id === chefBooking?.mealType) || MEAL_TYPES?.[2] || { label: 'Custom Meal' };

  const onClose = () => setIsCartDrawerOpen(false);

  const handleProceedToCheckout = () => {
    if (totalCartCount === 0) return;
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop overlay for drawer */}
      {isCartDrawerOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs transition-opacity" 
        />
      )}

      {/* Cart Drawer Panel */}
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
        isCartDrawerOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Top Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight">Order & Booking Drawer</h3>
              <p className="text-xs text-slate-300">
                {totalCartCount} {totalCartCount === 1 ? 'Item' : 'Items'} Selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={clearAllCart}
                className="text-xs font-semibold text-rose-300 hover:text-rose-100 hover:underline px-2 py-1 transition-colors"
                title="Clear all items in cart"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close cart summary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Summary Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* EMPTY CART STATE */}
          {totalCartCount === 0 && (
            <div className="py-12 px-4 text-center space-y-4">
              <div className="w-20 h-20 rounded-3xl bg-orange-50 border-2 border-dashed border-orange-200 text-orange-400 flex items-center justify-center mx-auto shadow-inner">
                <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Your cart is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-relaxed">
                  Start by booking a verified domestic chef for your meal or renting facilities for your next home party!
                </p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center max-w-xs mx-auto">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/book-chef');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  <span>Book a Chef</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/plan-event');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <PartyPopper className="w-3.5 h-3.5 text-amber-400" />
                  <span>Plan an Event</span>
                </button>
              </div>
            </div>
          )}

          {/* 1. CHEF BOOKING MODULE SUMMARY */}
          {hasChefBooking && (
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-3">
              <div className="flex items-center justify-between border-b border-orange-200/60 pb-2">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-orange-600" />
                  <h4 className="font-bold text-sm text-slate-900">
                    Domestic Chef Booking: {mealInfo?.label || 'Custom Meal'}
                  </h4>
                </div>
                <span className="text-xs font-black text-orange-700">₹{chefFlowTotal}</span>
              </div>

              {/* Timing & Guests */}
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-white/50 p-2 rounded-xl">
                <div>
                  <span className="font-medium text-slate-400">Date & Slot:</span>
                  <p className="font-semibold text-slate-800">{chefBooking?.date || 'Today'} • {chefBooking?.timeSlot || 'Instant'}</p>
                </div>
                <div>
                  <span className="font-medium text-slate-400">Serving For:</span>
                  <p className="font-semibold text-slate-800">{chefBooking?.guestCount || 1} People</p>
                </div>
              </div>

              {/* Sourcing Option */}
              <div className="flex items-center justify-between text-xs px-1">
                <div>
                  <span className="text-slate-500 font-medium">Sourcing Mode:</span>
                  <p className="font-bold text-slate-800">
                    {currentSourcingMode === 'chef_provided' 
                      ? 'Chef Brings Ingredients & Utensils' 
                      : 'Customer Supplies Groceries (Cooking Fee Only)'}
                  </p>
                </div>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px]">
                  Dynamic Rates
                </span>
              </div>

              {/* Assigned Chef with REMOVE BUTTON */}
              {hasSelectedChef && chefBooking?.selectedChef ? (
                <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-orange-100 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={chefBooking.selectedChef?.avatar}
                      alt={chefBooking.selectedChef?.name || 'Chef'}
                      className="w-8 h-8 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-slate-400">Selected Chef</span>
                      <p className="font-bold text-slate-900 truncate">
                        {chefBooking.selectedChef?.name}
                      </p>
                      <p className="text-[10px] text-amber-600 font-semibold">
                        ★ {chefBooking.selectedChef?.rating} ({chefBooking.selectedChef?.experience})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900">₹{chefBaseFee}</span>
                    <button
                      type="button"
                      onClick={removeChef}
                      className="p-1 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                      title="Remove selected chef"
                      aria-label="Remove chef"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-amber-50/70 p-2 rounded-xl border border-amber-200 text-xs flex items-center justify-between text-amber-900">
                  <span>No chef chosen yet</span>
                  <Link
                    to="/book-chef"
                    onClick={onClose}
                    className="font-bold text-orange-600 hover:underline text-[11px]"
                  >
                    Select in Step 4 →
                  </Link>
                </div>
              )}

              {/* SELECTED MENU with INDIVIDUAL DISH REMOVE BUTTONS */}
              {(chefBooking?.selectedDishes || []).length > 0 && (
                <div className="pt-2 border-t border-orange-200/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                      Selected Menu ({(chefBooking?.selectedDishes || []).length} Items):
                    </span>
                    <span className="text-xs font-black text-orange-600">₹{dishesCost}</span>
                  </div>

                  <div className="space-y-1.5">
                    {(chefBooking?.selectedDishes || []).map(dish => {
                      const unitPrice = getDishPrice(dish, currentSourcingMode);
                      const dishTotal = unitPrice * (chefBooking?.guestCount || 1);
                      return (
                        <div 
                          key={dish.id} 
                          className="flex items-center justify-between text-xs text-slate-700 bg-white p-2 rounded-xl border border-orange-100 shadow-2xs gap-2 group"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-slate-900 truncate">• {dish.name}</p>
                            <p className="text-[10px] text-slate-500">
                              ₹{unitPrice} × {chefBooking.guestCount} {chefBooking.guestCount === 1 ? 'person' : 'people'}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-orange-600 shrink-0">
                              ₹{dishTotal}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeDish(dish.id)}
                              className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors shrink-0"
                              title={`Remove ${dish.name}`}
                              aria-label={`Remove ${dish.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. EVENT & PARTY MANAGEMENT SUMMARY */}
          {(hasRentals || hasDecor || hasDrinks) && (
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-4">
              <div className="flex items-center justify-between border-b border-amber-200/60 pb-2">
                <div className="flex items-center gap-2">
                  <PartyPopper className="w-4 h-4 text-amber-600" />
                  <h4 className="font-bold text-sm text-slate-900">Event Facilities & Add-ons</h4>
                </div>
                <span className="text-xs font-black text-amber-800">₹{eventFlowTotal}</span>
              </div>

              {/* FACILITY RENTALS with REMOVE BUTTONS */}
              {hasRentals && (
                <div className="space-y-1.5 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Facility Rentals:
                  </span>

                  {chairsCount > 0 && (
                    <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-amber-100 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Armchair className="w-4 h-4 text-amber-600 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">Banquet Chairs</p>
                          <p className="text-[10px] text-slate-500">
                            {chairsCount} pcs @ ₹{EVENT_RENTAL_ITEMS[0].unitPrice}/chair
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">₹{chairsCost}</span>
                        <button
                          type="button"
                          onClick={() => removeRental('chairs')}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors"
                          title="Remove chairs rental"
                          aria-label="Remove chairs"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {tablesCount > 0 && (
                    <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-amber-100 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-4 h-4 rounded bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-[10px] shrink-0">
                          T
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">Buffet & Dining Tables</p>
                          <p className="text-[10px] text-slate-500">
                            {tablesCount} pcs @ ₹{EVENT_RENTAL_ITEMS[1].unitPrice}/table
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">₹{tablesCost}</span>
                        <button
                          type="button"
                          onClick={() => removeRental('tables')}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors"
                          title="Remove tables rental"
                          aria-label="Remove tables"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {cutleryCount > 0 && (
                    <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-amber-100 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-4 h-4 rounded bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-[10px] shrink-0">
                          🍴
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">Plates, Cutlery & Glasses Kit</p>
                          <p className="text-[10px] text-slate-500">
                            {cutleryCount} kits @ ₹{EVENT_RENTAL_ITEMS[2].unitPrice}/kit
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">₹{cutleryCost}</span>
                        <button
                          type="button"
                          onClick={() => removeRental('cutlery')}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors"
                          title="Remove cutlery rental"
                          aria-label="Remove cutlery"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* THEME DECORATION with REMOVE BUTTON */}
              {hasDecor && (
                <div className="pt-2 border-t border-amber-200/50 space-y-1.5 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Theme Decoration:
                  </span>

                  <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-purple-100 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-2.5 h-2.5 rounded-full bg-purple-600 shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate">{decorTheme?.name || 'Custom Theme'}</p>
                        <p className="text-[10px] text-slate-500">
                          Base ₹{decorTheme?.basePricePerRoom || 0} × {decorRooms} {decorRooms === 1 ? 'room' : 'rooms'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-purple-700">₹{decorCost}</span>
                      <button
                        type="button"
                        onClick={removeDecoration}
                        className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors"
                        title="Remove theme decoration"
                        aria-label="Remove decoration"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* NON-ALCOHOLIC DRINK CORNER with REMOVE BUTTONS */}
              {hasDrinks && (
                <div className="pt-2 border-t border-amber-200/50 space-y-1.5 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Drink Corner:
                  </span>

                  {hasBartender && (
                    <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-cyan-100 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <GlassWater className="w-4 h-4 text-cyan-600 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">Dedicated Mocktail Artisan</p>
                          <p className="text-[10px] text-slate-500">3-Hour Bar Service</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-cyan-800">₹{bartenderFee}</span>
                        <button
                          type="button"
                          onClick={removeBartender}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors"
                          title="Remove drink maker/bartender"
                          aria-label="Remove bartender"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {(selectedDrinks || []).map(drink => (
                    <div key={drink.id} className="flex items-center justify-between bg-white p-2 rounded-xl border border-cyan-100 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">• {drink.name}</p>
                          <p className="text-[10px] text-slate-500">
                            ₹{drink.pricePerGuest} × {eventPlan?.drinks?.guestCount || 1} guests
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-cyan-800">
                          ₹{drink.pricePerGuest * (eventPlan?.drinks?.guestCount || 1)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeDrink(drink.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-white hover:bg-rose-600 transition-colors"
                          title={`Remove ${drink.name}`}
                          aria-label={`Remove ${drink.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Promo Code Input Box (Only when items exist) */}
          {totalCartCount > 0 && (
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleApplyPromo(inputCoupon);
                  setInputCoupon('');
                }} 
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Coupon (e.g. WELCOME50, PLATEPARTY)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    className="w-full pl-8 pr-2 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold uppercase placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
                >
                  Apply
                </button>
              </form>

              {promoError && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {promoError}
                </p>
              )}

              {discountApplied && (
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200 text-xs text-emerald-700">
                  <span className="font-bold">Coupon {discountApplied.code} applied!</span>
                  <div className="flex items-center gap-2">
                    <span className="font-black">-₹{discountApplied.amount}</span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-[10px] text-rose-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Real-time Calculation Breakdown Table */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Chef Culinary & Menu Subtotal:</span>
              <span className="font-semibold text-slate-900">₹{chefFlowTotal.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Event Facilities & Add-ons:</span>
              <span className="font-semibold text-slate-900">₹{eventFlowTotal.toLocaleString('en-IN')}</span>
            </div>

            {discountApplied && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Discount Promo ({discountApplied.code}):</span>
                <span>-₹{discountApplied.amount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Platform & Sanitization Fee:</span>
              <span className="font-semibold text-slate-900">₹{platformFee}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Taxes & GST (5%):</span>
              <span className="font-semibold text-slate-900">₹{gstTax.toLocaleString('en-IN')}</span>
            </div>

            <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
              <div>
                <span className="text-sm font-black text-slate-900">Expected Total Price:</span>
                <p className="text-[10px] text-slate-400">All doorstep fees & taxes included</p>
              </div>
              <span className="text-2xl font-black text-orange-600">
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Secure Booking
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-orange-600" /> Free Cancellation up to 2 hrs
            </span>
          </div>

        </div>

        {/* Bottom Sticky Checkout Action */}
        <div className="p-5 border-t border-slate-200 bg-white">
          <button
            disabled={totalCartCount === 0}
            onClick={handleProceedToCheckout}
            className={`w-full py-4 rounded-2xl font-extrabold text-base flex items-center justify-center gap-2 transition-all transform ${
              totalCartCount > 0
                ? 'bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white shadow-xl shadow-orange-500/25 active:scale-95'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            {totalCartCount > 0 ? (
              <>
                <span>Review & Checkout (₹{grandTotal.toLocaleString('en-IN')})</span>
                <ArrowRight className="w-5 h-5 transition-transform" />
              </>
            ) : (
              <span>Cart is Empty — Add Items to Book</span>
            )}
          </button>
        </div>

      </div>
    </>
  );
}
