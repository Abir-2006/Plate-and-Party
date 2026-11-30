import React, { createContext, useContext, useState } from 'react';
import { 
  MENU_ITEMS, 
  AVAILABLE_CHEFS, 
  INGREDIENT_OPTIONS, 
  EVENT_RENTAL_ITEMS, 
  DECORATION_THEMES, 
  NON_ALCOHOLIC_DRINKS, 
  BARTENDER_SERVICE_BASE_FEE,
  getDishPrice 
} from '../data/mockData';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Core Flow 1: Chef Booking State (Strictly empty on initial load)
  const [chefBooking, setChefBooking] = useState({
    mealType: 'lunch',
    date: todayStr,
    timeSlot: 'Instant (Arrives in 30-40 mins)',
    guestCount: 2,
    sourcingMode: 'customer_provided', // 'customer_provided' | 'chef_provided'
    ingredientOption: 'customer_provided',
    selectedDishes: [], // Strictly empty
    selectedChef: null, // Strictly null
    cookingNote: ''
  });

  // 2. Core Flow 2: Event & Party Management State (Strictly empty on initial load)
  const [eventPlan, setEventPlan] = useState({
    rentals: {
      chairs: 0,
      tables: 0,
      cutlery: 0
    },
    decoration: {
      themeId: null,
      rooms: 1
    },
    drinks: {
      enableBartender: false,
      selectedDrinkIds: [],
      guestCount: 2
    }
  });

  // 3. Customer & Checkout Information
  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Kolkata',
    postalCode: '',
    specialInstructions: '',
    paymentMethod: 'arrival_cod' // 'arrival_cod' | 'upi_online'
  });

  // 4. Drawer & Modal UI states
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // 5. Promo Code State
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(null);
  const [promoError, setPromoError] = useState('');

  // Sourcing mode resolution
  const currentSourcingMode = chefBooking?.sourcingMode || chefBooking?.ingredientOption || 'customer_provided';

  // Chef Fee Calculation
  const hasSelectedChef = Boolean(chefBooking?.selectedChef);
  const chefBaseFee = hasSelectedChef ? (Number(chefBooking?.selectedChef?.baseFee) || 0) : 0;

  // Dishes Cost Calculation with safe optional chaining and fallback array
  const selectedDishes = chefBooking?.selectedDishes || [];
  const guestCount = Number(chefBooking?.guestCount) || 1;
  const dishesCost = selectedDishes.reduce(
    (sum, dish) => sum + (getDishPrice(dish, currentSourcingMode) * guestCount), 
    0
  );

  const hasChefBooking = hasSelectedChef || selectedDishes.length > 0;
  const chefFlowTotal = hasChefBooking ? (chefBaseFee + dishesCost) : 0;

  // Rentals Cost Calculation with safe unit prices
  const chairsCount = Number(eventPlan?.rentals?.chairs) || 0;
  const tablesCount = Number(eventPlan?.rentals?.tables) || 0;
  const cutleryCount = Number(eventPlan?.rentals?.cutlery) || 0;
  
  const chairUnit = EVENT_RENTAL_ITEMS?.[0]?.unitPrice || 25;
  const tableUnit = EVENT_RENTAL_ITEMS?.[1]?.unitPrice || 120;
  const cutleryUnit = EVENT_RENTAL_ITEMS?.[2]?.unitPrice || 18;

  const chairsCost = chairsCount * chairUnit;
  const tablesCost = tablesCount * tableUnit;
  const cutleryCost = cutleryCount * cutleryUnit;
  const rentalsCost = chairsCost + tablesCost + cutleryCost;
  const hasRentals = chairsCount > 0 || tablesCount > 0 || cutleryCount > 0;

  // Decoration Cost Calculation
  const decorTheme = eventPlan?.decoration?.themeId 
    ? (DECORATION_THEMES || []).find(t => t.id === eventPlan?.decoration?.themeId) 
    : null;
  const decorRooms = Number(eventPlan?.decoration?.rooms) || 1;
  const decorCost = decorTheme ? ((Number(decorTheme.basePricePerRoom) || 0) * decorRooms) : 0;
  const hasDecor = Boolean(decorTheme);

  // Drink Corner Cost Calculation
  const hasBartender = Boolean(eventPlan?.drinks?.enableBartender);
  const bartenderFee = hasBartender ? (BARTENDER_SERVICE_BASE_FEE || 1499) : 0;
  const selectedDrinkIds = eventPlan?.drinks?.selectedDrinkIds || [];
  const selectedDrinks = (NON_ALCOHOLIC_DRINKS || []).filter(d => selectedDrinkIds.includes(d.id));
  const drinksPerGuest = selectedDrinks.reduce((sum, d) => sum + (Number(d.pricePerGuest) || 0), 0);
  const drinkGuests = Number(eventPlan?.drinks?.guestCount) || 1;
  const drinksCost = bartenderFee + (drinksPerGuest * drinkGuests);
  const hasDrinks = hasBartender || selectedDrinks.length > 0;

  const eventFlowTotal = rentalsCost + decorCost + drinksCost;

  // Raw Subtotal & Discounts
  const rawSubtotal = chefFlowTotal + eventFlowTotal;
  const discountAmount = discountApplied?.amount || 0;
  const discountedSubtotal = Math.max(0, rawSubtotal - discountAmount);

  // Platform & Tax calculations (Strictly 0 if cart is empty)
  const platformFee = rawSubtotal > 0 ? 29 : 0;
  const gstTax = rawSubtotal > 0 ? Math.round(discountedSubtotal * 0.05) : 0;
  const grandTotal = rawSubtotal > 0 ? (discountedSubtotal + platformFee + gstTax) : 0;

  // Total Item Count (Safe integer sum)
  const totalCartCount = 
    (hasSelectedChef ? 1 : 0) +
    selectedDishes.length +
    (chairsCount > 0 ? 1 : 0) +
    (tablesCount > 0 ? 1 : 0) +
    (cutleryCount > 0 ? 1 : 0) +
    (hasDecor ? 1 : 0) +
    (hasBartender ? 1 : 0) +
    selectedDrinks.length;

  // ================= ACTION HANDLERS =================

  // Chef booking field updater
  const updateChefBookingField = (field, value) => {
    setChefBooking(prev => {
      const updated = { ...(prev || {}), [field]: value };
      if (field === 'sourcingMode') updated.ingredientOption = value;
      if (field === 'ingredientOption') updated.sourcingMode = value;
      return updated;
    });
  };

  // Dish toggle
  const toggleDish = (dish) => {
    if (!dish) return;
    setChefBooking(prev => {
      const list = prev?.selectedDishes || [];
      const exists = list.some(d => d.id === dish.id);
      return {
        ...(prev || {}),
        selectedDishes: exists
          ? list.filter(d => d.id !== dish.id)
          : [...list, dish]
      };
    });
  };

  // Remove single dish
  const removeDish = (dishId) => {
    setChefBooking(prev => ({
      ...(prev || {}),
      selectedDishes: (prev?.selectedDishes || []).filter(d => d.id !== dishId)
    }));
  };

  // Chef select
  const selectChef = (chef) => {
    setChefBooking(prev => ({
      ...(prev || {}),
      selectedChef: prev?.selectedChef?.id === chef?.id ? null : chef
    }));
  };

  const removeChef = () => {
    setChefBooking(prev => ({
      ...(prev || {}),
      selectedChef: null
    }));
  };

  // Rentals
  const updateRental = (key, delta) => {
    setEventPlan(prev => {
      const rentals = prev?.rentals || { chairs: 0, tables: 0, cutlery: 0 };
      return {
        ...(prev || {}),
        rentals: {
          ...rentals,
          [key]: Math.max(0, (Number(rentals[key]) || 0) + delta)
        }
      };
    });
  };

  const setRentalDirect = (key, value) => {
    const parsed = parseInt(value, 10);
    setEventPlan(prev => {
      const rentals = prev?.rentals || { chairs: 0, tables: 0, cutlery: 0 };
      return {
        ...(prev || {}),
        rentals: {
          ...rentals,
          [key]: isNaN(parsed) ? 0 : Math.max(0, parsed)
        }
      };
    });
  };

  const removeRental = (key) => {
    setEventPlan(prev => {
      const rentals = prev?.rentals || { chairs: 0, tables: 0, cutlery: 0 };
      return {
        ...(prev || {}),
        rentals: {
          ...rentals,
          [key]: 0
        }
      };
    });
  };

  // Decoration
  const setDecorationTheme = (themeId) => {
    setEventPlan(prev => {
      const decoration = prev?.decoration || { themeId: null, rooms: 1 };
      return {
        ...(prev || {}),
        decoration: {
          ...decoration,
          themeId: decoration.themeId === themeId ? null : themeId
        }
      };
    });
  };

  const updateRoomCount = (delta) => {
    setEventPlan(prev => {
      const decoration = prev?.decoration || { themeId: null, rooms: 1 };
      return {
        ...(prev || {}),
        decoration: {
          ...decoration,
          rooms: Math.max(1, (Number(decoration.rooms) || 1) + delta)
        }
      };
    });
  };

  const removeDecoration = () => {
    setEventPlan(prev => ({
      ...(prev || {}),
      decoration: {
        ...(prev?.decoration || { rooms: 1 }),
        themeId: null
      }
    }));
  };

  // Drinks
  const toggleBartender = () => {
    setEventPlan(prev => {
      const drinks = prev?.drinks || { enableBartender: false, selectedDrinkIds: [], guestCount: 2 };
      return {
        ...(prev || {}),
        drinks: {
          ...drinks,
          enableBartender: !drinks.enableBartender
        }
      };
    });
  };

  const removeBartender = () => {
    setEventPlan(prev => {
      const drinks = prev?.drinks || { enableBartender: false, selectedDrinkIds: [], guestCount: 2 };
      return {
        ...(prev || {}),
        drinks: {
          ...drinks,
          enableBartender: false
        }
      };
    });
  };

  const toggleDrink = (drinkId) => {
    setEventPlan(prev => {
      const drinks = prev?.drinks || { enableBartender: false, selectedDrinkIds: [], guestCount: 2 };
      const ids = drinks.selectedDrinkIds || [];
      const exists = ids.includes(drinkId);
      return {
        ...(prev || {}),
        drinks: {
          ...drinks,
          selectedDrinkIds: exists
            ? ids.filter(id => id !== drinkId)
            : [...ids, drinkId]
        }
      };
    });
  };

  const removeDrink = (drinkId) => {
    setEventPlan(prev => {
      const drinks = prev?.drinks || { enableBartender: false, selectedDrinkIds: [], guestCount: 2 };
      return {
        ...(prev || {}),
        drinks: {
          ...drinks,
          selectedDrinkIds: (drinks.selectedDrinkIds || []).filter(id => id !== drinkId)
        }
      };
    });
  };

  const updateDrinkGuests = (delta) => {
    setEventPlan(prev => {
      const drinks = prev?.drinks || { enableBartender: false, selectedDrinkIds: [], guestCount: 2 };
      return {
        ...(prev || {}),
        drinks: {
          ...drinks,
          guestCount: Math.max(1, (Number(drinks.guestCount) || 1) + delta)
        }
      };
    });
  };

  // Promo code
  const handleApplyPromo = (code) => {
    setPromoError('');
    const trimmed = (code || promoCode).trim().toUpperCase();
    if (!trimmed) return;

    if (rawSubtotal === 0) {
      setPromoError('Add items to cart before applying coupon');
      return;
    }

    if (trimmed === 'WELCOME50') {
      const discount = Math.min(250, Math.round(rawSubtotal * 0.15));
      setDiscountApplied({ code: 'WELCOME50', amount: discount, desc: '15% Off First Booking' });
      setPromoCode('');
    } else if (trimmed === 'PLATEPARTY') {
      const discount = Math.min(300, 200);
      setDiscountApplied({ code: 'PLATEPARTY', amount: discount, desc: 'Flat ₹200 House Party Bonus' });
      setPromoCode('');
    } else {
      setPromoError('Invalid coupon. Try WELCOME50 or PLATEPARTY');
    }
  };

  const removePromo = () => {
    setDiscountApplied(null);
    setPromoCode('');
    setPromoError('');
  };

  // Clear all cart items
  const clearAllCart = () => {
    setChefBooking(prev => ({
      ...(prev || {}),
      selectedDishes: [],
      selectedChef: null
    }));
    setEventPlan(prev => ({
      ...(prev || {}),
      rentals: { chairs: 0, tables: 0, cutlery: 0 },
      decoration: { ...(prev?.decoration || {}), themeId: null, rooms: 1 },
      drinks: { ...(prev?.drinks || {}), enableBartender: false, selectedDrinkIds: [] }
    }));
    setDiscountApplied(null);
    setPromoError('');
  };

  return (
    <BookingContext.Provider
      value={{
        // State
        chefBooking,
        setChefBooking,
        eventPlan,
        setEventPlan,
        customerInfo,
        setCustomerInfo,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        confirmedBooking,
        setConfirmedBooking,
        promoCode,
        setPromoCode,
        discountApplied,
        promoError,

        // Calculated values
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
        drinksPerGuest,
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

        // Handlers
        updateChefBookingField,
        toggleDish,
        removeDish,
        selectChef,
        removeChef,
        updateRental,
        setRentalDirect,
        removeRental,
        setDecorationTheme,
        updateRoomCount,
        removeDecoration,
        toggleBartender,
        removeBartender,
        toggleDrink,
        removeDrink,
        updateDrinkGuests,
        handleApplyPromo,
        removePromo,
        clearAllCart
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
