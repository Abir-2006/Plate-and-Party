export const MEAL_TYPES = [
  { id: 'breakfast', label: 'Healthy Breakfast', time: '07:00 AM - 10:30 AM', icon: 'Sunrise', desc: 'Energizing wholesome morning meals prepared fresh in your kitchen.' },
  { id: 'brunch', label: 'Weekend Brunch', time: '10:30 AM - 01:00 PM', icon: 'Coffee', desc: 'Relaxed mid-day feast combining breakfast classics & hearty bites.' },
  { id: 'lunch', label: 'Wholesome Lunch', time: '12:30 PM - 03:30 PM', icon: 'Sun', desc: 'Balanced, nutritious single-meal or family-style comfort cooking.' },
  { id: 'high-tea', label: 'High Tea & Snacks', time: '04:00 PM - 06:30 PM', icon: 'CupSoda', desc: 'Fresh gourmet snacks, finger foods, and handcrafted beverages.' },
  { id: 'dinner', label: 'Delightful Dinner', time: '07:30 PM - 10:30 PM', icon: 'Moon', desc: 'Freshly served warm gourmet dinner tailored to your diet goals.' },
  { id: 'late-night', label: 'Late Night House Gathering', time: '10:00 PM - 01:00 AM', icon: 'Sparkles', desc: 'Post-work or midnight craving party cooking on quick demand.' }
];

export const INGREDIENT_OPTIONS = {
  CUSTOMER_PROVIDES: {
    id: 'customer_provided',
    title: 'I will provide Ingredients',
    subtitle: 'Pay cooking fee only per dish',
    priceText: 'Price calculated per dish in the next step',
    tag: 'Budget Saver',
    description: 'You supply spices, veggies, oil, and cookware. Our domestic chef cooks with whatever you have in your kitchen or provides a quick checklist. You only pay the chef labor cooking fee per dish!',
    perks: ['Economical (Pay cooking labor only)', 'Use your favorite pantry ingredients', 'Chef guides you on exact proportions']
  },
  CHEF_BRINGS: {
    id: 'chef_provided',
    title: 'Chef Brings Everything',
    subtitle: 'Ingredients + Cooking fee per dish',
    priceText: 'Price calculated per dish in the next step',
    tag: '100% Hassle-Free',
    description: 'Chef brings farm-fresh washed vegetables, organic spices, specialized cookware, and sanitized tools. Dish prices in the next step include both groceries and chef cooking fees!',
    perks: ['Farm-fresh, pre-washed ingredients', 'Professional sanitized chef utensils', 'Complimentary post-cooking counter wipe-down']
  }
};

export const MENU_ITEMS = [
  // Veg
  {
    id: 'v1',
    category: 'Veg',
    name: 'Paneer Butter Masala & Garlic Naan',
    desc: 'Soft cottage cheese simmered in a silky tomato, cashew and butter gravy.',
    dietary: ['Vegetarian', 'High Protein'],
    calories: '420 kcal',
    cookingFee: 50,       // When customer provides ingredients
    ingredientCost: 150,  // Grocery & sourcing cost
    chefProvidedPrice: 200, // Combined: ₹50 cooking + ₹150 ingredients
    prepTime: '25 mins'
  },
  {
    id: 'v2',
    category: 'Veg',
    name: 'Dal Makhani & Jeera Basmati Rice',
    desc: 'Slow-cooked whole black lentils with creamy butter and tempered cumin rice.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    calories: '380 kcal',
    cookingFee: 40,
    ingredientCost: 80,
    chefProvidedPrice: 120,
    prepTime: '20 mins'
  },
  {
    id: 'v3',
    category: 'Veg',
    name: 'Kashmiri Dum Aloo & Ajwain Parathas',
    desc: 'Baby potatoes slow-simmered in aromatic spiced yogurt and fennel gravy.',
    dietary: ['Vegetarian'],
    calories: '350 kcal',
    cookingFee: 40,
    ingredientCost: 70,
    chefProvidedPrice: 110,
    prepTime: '25 mins'
  },
  {
    id: 'v4',
    category: 'Veg',
    name: 'Crispy Veggie Kebab Platter & Mint Chutney',
    desc: 'Pan-seared spiced spinach, potato, and green pea patties served with raw onion salad.',
    dietary: ['Vegan', 'Gluten-Free'],
    calories: '280 kcal',
    cookingFee: 45,
    ingredientCost: 85,
    chefProvidedPrice: 130,
    prepTime: '20 mins'
  },

  // Non-Veg
  {
    id: 'nv1',
    category: 'Non-Veg',
    name: 'Homestyle Chicken Curry & Tawa Rotis',
    desc: 'Tender chicken braised in caramelized onion, garlic, ginger, and home-ground garam masala.',
    dietary: ['Non-Veg', 'High Protein'],
    calories: '490 kcal',
    cookingFee: 65,
    ingredientCost: 135,
    chefProvidedPrice: 200,
    prepTime: '30 mins'
  },
  {
    id: 'nv2',
    category: 'Non-Veg',
    name: 'Murgh Dum Biryani with Burani Raita',
    desc: 'Fragrant saffron basmati rice layered with marinated spiced chicken cooked on slow steam.',
    dietary: ['Non-Veg', 'Chef Special'],
    calories: '550 kcal',
    cookingFee: 80,
    ingredientCost: 160,
    chefProvidedPrice: 240,
    prepTime: '35 mins'
  },
  {
    id: 'nv3',
    category: 'Non-Veg',
    name: 'Amritsari Fish Fry with Tartar Dip',
    desc: 'Crispy carom-seed and gram-flour battered fresh river fish fillets.',
    dietary: ['Non-Veg', 'Pescatarian'],
    calories: '340 kcal',
    cookingFee: 75,
    ingredientCost: 185,
    chefProvidedPrice: 260,
    prepTime: '20 mins'
  },
  {
    id: 'nv4',
    category: 'Non-Veg',
    name: 'Egg Masala Roast & Malabar Parotta',
    desc: 'Boiled eggs pan-roasted in dense shallot, curry leaf, and crushed pepper masala.',
    dietary: ['Non-Veg', 'Keto Friendly'],
    calories: '360 kcal',
    cookingFee: 45,
    ingredientCost: 95,
    chefProvidedPrice: 140,
    prepTime: '20 mins'
  },

  // Continental
  {
    id: 'c1',
    category: 'Continental',
    name: 'Creamy Tuscan Penne with Herb Garlic Bread',
    desc: 'Al dente penne pasta in sun-dried tomato, basil, and garlic infused parmesan cream sauce.',
    dietary: ['Continental', 'Vegetarian'],
    calories: '450 kcal',
    cookingFee: 55,
    ingredientCost: 125,
    chefProvidedPrice: 180,
    prepTime: '25 mins'
  },
  {
    id: 'c2',
    category: 'Continental',
    name: 'Herb Grilled Chicken Breast with Sautéed Veggies',
    desc: 'Tender chicken breast marinated in rosemary, thyme, lemon zest, served with olive oil tossed veggies.',
    dietary: ['Continental', 'Keto Friendly', 'Low Carb'],
    calories: '390 kcal',
    cookingFee: 80,
    ingredientCost: 170,
    chefProvidedPrice: 250,
    prepTime: '25 mins'
  },
  {
    id: 'c3',
    category: 'Continental',
    name: 'Smoked Mushroom & Spinach Risotto',
    desc: 'Arborio rice gently simmered with wild button mushrooms, parmesan, and fresh oregano broth.',
    dietary: ['Continental', 'Gluten-Free'],
    calories: '410 kcal',
    cookingFee: 65,
    ingredientCost: 145,
    chefProvidedPrice: 210,
    prepTime: '30 mins'
  },
  {
    id: 'c4',
    category: 'Continental',
    name: 'Avocado Caesar Salad Bowl & Crunchy Croutons',
    desc: 'Crisp iceberg lettuce, cherry tomatoes, shaved parmesan, hass avocado, and creamy house dressing.',
    dietary: ['Continental', 'Healthy Choice'],
    calories: '260 kcal',
    cookingFee: 45,
    ingredientCost: 115,
    chefProvidedPrice: 160,
    prepTime: '15 mins'
  }
];

// Helper to determine the unit price of a dish based on sourcingMode
export const getDishPrice = (dish, sourcingMode) => {
  if (!dish) return 0;
  return sourcingMode === 'customer_provided' ? dish.cookingFee : dish.chefProvidedPrice;
};

export const AVAILABLE_CHEFS = [
  {
    id: 'chef-1',
    name: 'Chef Rajesh Sharma',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80',
    specialties: ['North Indian', 'Healthy Diabetic Friendly', 'Dum Biryani'],
    rating: 4.9,
    reviewsCount: 318,
    experience: '8+ Years Exp',
    badge: 'Super Chef',
    eta: '25 mins away',
    baseFee: 399,
    bio: 'Former sous-chef at Oberoi Grand. Passionate about low-oil home-style healthy gravies, whole-spice temperings, and speedy 30-minute kitchen deployment.',
    socials: {
      instagram: 'https://instagram.com/chef_rajesh_sharma',
      instagramHandle: '@chef_rajesh_culinary',
      youtube: 'https://youtube.com/@rajesh_home_kitchen',
      youtubeHandle: 'Rajesh Sharma Home Kitchen (140k Subs)',
      portfolio: 'https://rajeshsharmachef.com'
    },
    achievements: [
      'Gold Medal Winner — North India Culinary Masters Guild 2023',
      'Certified Master in Ayurvedic & Low-Glycemic Cooking (IHM Pusa)',
      'FSSAI Level 3 Certified Food Safety Supervisor',
      'Author of "Wholesome Tawa & Kadai" published 2022'
    ],
    speechesAndEvents: [
      'Keynote Speaker at Delhi Culinary Conclave 2024: "Reviving Ancient Slow-Cooked Spices for Modern Urban Lifestyles"',
      'Head Chef for VIP Dining Pavilion at G20 International Cultural Dialogue',
      'Conducted 18+ Corporate Culinary Masterclasses for Google, Microsoft, and McKinsey food clubs',
      'Exclusive private dinner chef for visiting foreign state ambassadors'
    ]
  },
  {
    id: 'chef-2',
    name: 'Chef Priya Sen',
    avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&auto=format&fit=crop&q=80',
    specialties: ['Continental', 'Italian Pastas', 'Gourmet Salads & Keto'],
    rating: 4.8,
    reviewsCount: 242,
    experience: '6 Years Exp',
    badge: 'Diet & Keto Expert',
    eta: '30 mins away',
    baseFee: 449,
    bio: 'Specialist in European home dining, handmade pasta sauces, slow-roasted herbs, and nutrient-dense fitness meal prep for busy professionals.',
    socials: {
      instagram: 'https://instagram.com/priyasen_gastronomy',
      instagramHandle: '@priyasen_gastronomy',
      youtube: 'https://youtube.com/@priyasen_cooks',
      youtubeHandle: 'Priya Sen Kitchen & Nutrition (92k Subs)',
      portfolio: 'https://priyasen.craft.me'
    },
    achievements: [
      'Diploma in European Fine Dining — Culinary Arts Academy Switzerland (Florence Chapter)',
      'Certified Clinical Nutritionist & Keto Culinary Consultant',
      'Featured in "Top 30 Young Innovators in Culinary Health" 2024',
      'Winner of Best Continental Plate Presentation — Mumbai Food Gala'
    ],
    speechesAndEvents: [
      'Guest Speaker at World Food Forum (Milan Digital Track): "Balancing Micronutrients in Rapid Domestic Cooking"',
      'Private Chef for Olympic Athletes & Bollywood Wellness Retreat in Goa',
      'Led 12+ Hands-on Masterclasses on "Handmade Sourdough Pastas and Low-Carb Risottos"',
      'Curated VIP Dinner for Indo-Italian Chamber of Commerce Annual Gala'
    ]
  },
  {
    id: 'chef-3',
    name: 'Chef Mohammed Tariq',
    avatar: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&auto=format&fit=crop&q=80',
    specialties: ['Awadhi Mughlai', 'Tandoori Starters', 'House Party Platters'],
    rating: 5.0,
    reviewsCount: 450,
    experience: '11 Years Exp',
    badge: 'Party Maestro',
    eta: '18 mins away',
    baseFee: 499,
    bio: 'Known across the city for royal aromas, charcoal smokiness, melt-in-mouth skewers, and effortless multi-guest house party banquets.',
    socials: {
      instagram: 'https://instagram.com/tariq_royal_zaika',
      instagramHandle: '@tariq_royal_zaika',
      youtube: 'https://youtube.com/@tariq_mughlai_heritage',
      youtubeHandle: 'Tariq Royal Kitchens (310k Subs)',
      portfolio: 'https://cheftariq.in'
    },
    achievements: [
      'Royal Dastarkhwan Heritage Award 2022 (Lucknow Culinary Society)',
      '11+ Years as Senior Sous-Chef across ITC Maurya & Taj Mansingh',
      'Certified Master of Charcoal Grilling & Saffron Infusion',
      'National Record for 5.0 Star Rating across 450+ Domestic Party Bookings'
    ],
    speechesAndEvents: [
      'Invited Lecturer at National Institute of Hotel Management on "The Physics and Chemistry of Dum Steam Trapping"',
      'Featured Masterclass Episode on TravelXP: "Secrets of Traditional Lucknowi Awadh Kitchens"',
      'Chief Caterer for Royal Palace Destination Weddings & Diplomatic Envoys (Udaipur & Jaipur)',
      'Conducted live tandoor and skewer workshops for India Hospitality Expo'
    ]
  },
  {
    id: 'chef-4',
    name: 'Chef Ananya Deshmukh',
    avatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400&auto=format&fit=crop&q=80',
    specialties: ['Quick Single Meals', 'Coastal Seafood', 'Comfort Thalis'],
    rating: 4.7,
    reviewsCount: 184,
    experience: '5 Years Exp',
    badge: 'Quick Single-Meal Pro',
    eta: '22 mins away',
    baseFee: 349,
    bio: 'Specializes in speedy 30-minute domestic cooking for bachelors, couples, and elderly residents needing pure, low-oil, comforting homestyle food.',
    socials: {
      instagram: 'https://instagram.com/ananya_quickbites',
      instagramHandle: '@ananya_quickbites',
      youtube: 'https://youtube.com/@ananya_30min_meals',
      youtubeHandle: '30-Min Real Home Cooking (85k Subs)',
      portfolio: 'https://ananyadeshmukh.com'
    },
    achievements: [
      'Winner of "Speed & Hygiene Excellence" — Western India Home Chef Guild 2024',
      'Advanced Diploma in Coastal Indian Gastronomy (Goa & Malabar Regional Cuisine)',
      'FSSAI Certified in Home Kitchen Sanitation & Cross-Contamination Prevention',
      'Pioneer of "1-Pot Wholesome Bachelor Meal Preps"'
    ],
    speechesAndEvents: [
      'TEDx Youth Speaker: "Democratizing Wholesome Cooking in High-Stress Tech Hubs"',
      'Catered Private House Parties for prominent Startup Founders & Venture Capital Retreats',
      'Conducted 20+ University Workshops for hostel students on "Healthy Cooking in 20 Minutes"',
      'Featured Guest Chef at Konkan Coastal Harvest Food Festival'
    ]
  }
];

export const EVENT_RENTAL_ITEMS = [
  {
    id: 'rent-chair',
    name: 'Banquet & Lounge Chairs',
    category: 'Seating',
    unitPrice: 25,
    unit: 'chair / evening',
    icon: 'Armchair',
    desc: 'Clean, stackable cushioned chairs with optional linen seat cover.',
    image: 'https://images.unsplash.com/photo-1580481077195-c328a37db77a?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rent-table',
    name: 'Buffet & Dining Tables',
    category: 'Tables',
    unitPrice: 120,
    unit: 'table / evening',
    icon: 'Grid',
    desc: 'Sturdy 6-seater folding tables with water-resistant table runners.',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'rent-cutlery',
    name: 'Plates, Cutlery & Glasses Set',
    category: 'Tableware',
    unitPrice: 18,
    unit: 'set per person',
    icon: 'Utensils',
    desc: 'Full dining kit: Ceramic dinner plate, bowl, spoon, fork, and drinking tumbler.',
    image: 'https://images.unsplash.com/photo-1574936145840-28808d77a0b6?w=400&auto=format&fit=crop&q=80'
  }
];

export const DECORATION_THEMES = [
  {
    id: 'decor-minimal',
    name: 'Minimalist Warm Glow',
    basePricePerRoom: 599,
    tag: 'Cozy & Budget',
    desc: 'Warm fairy string lights, ambient tabletop candles, minimalist cloth bunting, and fresh flower vase setup.',
    idealFor: 'Intimate dinner dates, family reunion, chill game nights',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'decor-birthday',
    name: 'Celebration Confetti & Balloons',
    basePricePerRoom: 899,
    tag: 'Party Favorite',
    desc: 'Metallic chrome balloons arch, custom metallic foil letter bunting ("Happy Birthday" / "Congrats"), backdrop streamer fringe.',
    idealFor: 'Birthdays, anniversaries, promotion celebrations',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'decor-neon',
    name: 'Neon Lounge & House Rave',
    basePricePerRoom: 1199,
    tag: 'Trending',
    desc: 'Dynamic color-changing LED strip floods, neon sign board ("Good Vibes Only"), glow sticks, party disco bulb lights.',
    idealFor: 'Weekend house parties, friend reunions, karaoke nights',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'decor-traditional',
    name: 'Traditional Festive Marigold',
    basePricePerRoom: 799,
    tag: 'Festive Classic',
    desc: 'Natural yellow & orange marigold garlands, brass floating urli bowls with flower petals, traditional diyas and rangoli stencil kit.',
    idealFor: 'Puja, Diwali, Eid, Housewarming (Griha Pravesh)',
    image: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?w=500&auto=format&fit=crop&q=80'
  }
];

export const NON_ALCOHOLIC_DRINKS = [
  { id: 'drink-mojito', name: 'Fresh Mint Virgin Mojito', desc: 'Crushed garden mint, fresh lime juice, cane sugar, and sparkling soda.', pricePerGuest: 45 },
  { id: 'drink-lagoon', name: 'Electric Blue Citrus Lagoon', desc: 'Blue curacao mocktail syrup, lemon twist, and effervescent fizz.', pricePerGuest: 50 },
  { id: 'drink-berry', name: 'Wild Berry Passion Spritzer', desc: 'Muddled strawberries, cranberry splash, crushed ice, and mint leaf.', pricePerGuest: 55 },
  { id: 'drink-shikanji', name: 'Artisan Spiced Masala Shikanji', desc: 'Homestyle roasted cumin, black salt, tangy lemon, and chilled soda.', pricePerGuest: 35 },
  { id: 'drink-coldbrew', name: 'Vanilla Cold Brew Tonic', desc: 'Steeped dark roast coffee shaken with tonic water and Madagascar vanilla essence.', pricePerGuest: 60 }
];

export const BARTENDER_SERVICE_BASE_FEE = 499; // Dedicated mocktail artisan
