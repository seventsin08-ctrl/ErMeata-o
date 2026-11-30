/* ErMeataño Grill & Restaurant — menu data
 * Every item and price is transcribed from the printed menu.
 * img: file in assets/img (without extension). Items without a photo show a branded placeholder.
 * Edit this file to change prices or add items; the site updates automatically.
 */
window.MENU = [
  {
    id: "smoked-meats", name: "Smoked Meats", hot: true, icon: "🔥",
    blurb: "Low and slow over wood smoke — the house signature.",
    items: [
      { name: "1KG Smoked Beef Belly", price: 4489, img: "smoked-beef", tag: "Best seller" },
      { name: "Large Beef 800g", price: 3559, img: "smoked-beef", hot: true },
      { name: "Large Pork 800g", price: 1544 },
      { name: "Medium Beef 400g", price: 1759, img: "smoked-beef" },
      { name: "Medium Pork 400g", price: 772 },
      { name: "200g Beef", price: 899, img: "smoked-beef" },
      { name: "Solo Beef 80g", price: 369 },
      { name: "Solo Pork 80g", price: 154 },
      { name: "Pork Ribs", unit: "₱3.00 / gram", desc: "Priced at ₱3.00 per gram — pick your weight.",
        options: [{ label: "250g", price: 750 }, { label: "500g", price: 1500 }, { label: "1kg", price: 3000 }] },
      { name: "Smoked Beef Sisig", price: 450 },
      { name: "Smoked Pork Sisig", price: 350 }
    ]
  },
  {
    id: "starters", name: "Starters",
    items: [
      { name: "Grilled Veggies", price: 133 },
      { name: "Mashed Potato", price: 133 },
      { name: "Mojos", price: 175, hot: true },
      { name: "Crispy Kangkong", price: 133, hot: true },
      { name: "Stir Fry Kangkong", price: 133 },
      { name: "Roasted Peanuts", price: 35 },
      { name: "Smoked Meat Nachos", price: 499 },
      { name: "Ensaladang Balat ng Baboy", price: 349 }
    ]
  },
  {
    id: "lechon", name: "Lechon", hot: true, icon: "🐖",
    items: [
      { name: "Lechon Pisngi", desc: "Roasted pork cheek.", img: "lechon-roll",
        options: [{ label: "250g", price: 465 }, { label: "500g", price: 865 }, { label: "750g", price: 1146 }, { label: "1kg", price: 1647 }] },
      { name: "Sisig", price: 379, img: "sisig", hot: true, tag: "Sizzling" },
      { name: "Sisig Kapampangan", price: 324, img: "sisig" },
      { name: "Lechon Belly", desc: "Rolled, herb-stuffed and roasted until the skin crackles.", img: "lechon-belly", tag: "Must try",
        options: [{ label: "250g", price: 648 }, { label: "500g", price: 1189 }, { label: "750g", price: 1730 }, { label: "1kg", price: 2162 }] }
    ]
  },
  {
    id: "crispies", name: "Crispies", hot: true,
    items: [
      { name: "Jumbo Ulo", price: 1647, img: "crispy-ulo" },
      { name: "Super Jumbo Ulo", price: 1956, img: "crispy-ulo", tag: "For sharing" },
      { name: "Pata", price: 1081, img: "crispy-pata" },
      { name: "Chicharon Bulaklak", price: 308 },
      { name: "Smoked Crispy Bagnet",
        options: [{ label: "100g", price: 227 }, { label: "200g", price: 432 }, { label: "400g", price: 821 }, { label: "800g", price: 1578 }, { label: "1kg", price: 1853 }] },
      { name: "Sinuglaw", price: 257 }
    ]
  },
  {
    id: "house-specialties", name: "House Specialties",
    items: [
      { name: "Beef Kare-Kare", price: 359 },
      { name: "Buntot at Tuwalya Kare-Kare", price: 339 },
      { name: "Tokwa't Bagnet", price: 299 },
      { name: "Signature Fried Chicken", img: "kiddie-1",
        options: [{ label: "Half", price: 495 }, { label: "Whole", price: 975 }] },
      { name: "Tinapang Pata", price: 1279 },
      { name: "Lechon Baka", price: 1369 },
      { name: "Binakol na Manok", price: 889 },
      { name: "Honey Glazed Garlic Ribs", price: 1259 },
      { name: "Tinapang Manok Whole", price: 749 }
    ]
  },
  {
    id: "soup", name: "Soup", hot: true,
    items: [
      { name: "Smoked Beef Sinigang", options: [{ label: "Solo (100g)", price: 599 }, { label: "Family (200g)", price: 999 }] },
      { name: "Smoked Pork Sinigang", options: [{ label: "Solo (100g)", price: 308 }, { label: "Family (200g)", price: 587 }] },
      { name: "Lechon Sinigang", options: [{ label: "Solo (100g)", price: 432 }, { label: "Family (200g)", price: 757 }] },
      { name: "Beef Nilaga", options: [{ label: "Solo", price: 359 }, { label: "Family", price: 699 }] },
      { name: "Sinigang na Hipon", options: [{ label: "300g", price: 690 }, { label: "500g", price: 1029 }] },
      { name: "Smoked Tumbong", price: 205 },
      { name: "Sinigang Pampano", price: 459 }
    ]
  },
  {
    id: "veggies", name: "Veggies",
    items: [
      { name: "Lechon Ampalaya", price: 322 },
      { name: "Ampalaya Smoked Beef", price: 364 },
      { name: "Lechon Broccoli", price: 422 },
      { name: "Smoked Beef Broccoli", price: 489 },
      { name: "Pakbet Con Lechon", price: 299 },
      { name: "Smoked Beef Pakbet", price: 299 },
      { name: "Chopsuey Con Lechon", price: 379 },
      { name: "Smoked Beef Chopsuey", price: 399 }
    ]
  },
  {
    id: "grilled-fried", name: "Grilled & Deep Fry",
    items: [
      { name: "Chicken Leg Quarter", price: 339, img: "grilled-chicken", group: "Grilled" },
      { name: "Liempo", price: 401, group: "Grilled" },
      { name: "Butterfly Squid", price: 463, group: "Deep Fry" },
      { name: "Calamares", price: 329, img: "calamares", hot: true, group: "Deep Fry" }
    ]
  },
  {
    id: "tinapa", name: "Tinapa",
    items: [
      { name: "Smoked Boneless Bangus (Whole)", price: 514 },
      { name: "Smoked Bangus Rice Meal", price: 308 },
      { name: "Smoked Galunggong", price: 205 },
      { name: "Tinapang Leg Quarter", price: 249 },
      { name: "Tinapang Pecho", price: 269 },
      { name: "Tinapang Half Chicken", price: 449 }
    ]
  },
  {
    id: "rice-meal", name: "Rice & Rice Meals",
    items: [
      { name: "Beef Rice", price: 264 },
      { name: "Pork Rice", price: 165 },
      { name: "ErMEATaño Fried Rice", price: 61, hot: true },
      { name: "Plain Rice", price: 37 },
      { name: "Rice Platter", price: 200 },
      { name: "Rice Meal Smoked Bagnet (100g)", price: 259 }
    ]
  },
  {
    id: "weekday-rice", name: "Weekday Rice Meals", promo: "Available only on weekdays!",
    weekdayOnly: true,
    items: [
      { name: "Lechon Belly with Pakbet", price: 304, img: "rice-6" },
      { name: "Smoked Bagnet with Pakbet", price: 314, img: "rice-5" },
      { name: "Lechon Pisngi with Pakbet", price: 262, img: "rice-3" },
      { name: "Smoked Bagnet with Steamed Veggies", price: 314, img: "rice-1" },
      { name: "Liempo with Pakbet", price: 249, img: "rice-2" },
      { name: "Quarter Leg with Pakbet", price: 399, img: "rice-4" }
    ]
  },
  {
    id: "ihaw-ihaw", name: "Ihaw-Ihaw", promo: "3 for ₱100!",
    blurb: "₱40 per stick — or mix any 3 for ₱100.",
    items: [
      { name: "Chicken Isaw", price: 40, img: "bbq" },
      { name: "Balat ng Baboy", price: 40, img: "bbq" },
      { name: "Pork BBQ", price: 40, img: "bbq", tag: "Fan favorite" },
      { name: "Betamax", price: 40, img: "bbq" },
      { name: "Tenga", price: 40, img: "bbq" },
      { name: "Tito", price: 40, img: "bbq" },
      { name: "Chicken Gizzard", price: 40, img: "bbq" },
      { name: "Hotdog", price: 40, img: "bbq" },
      { name: "Tumbong", price: 40, img: "bbq" }
    ]
  },
  {
    id: "pancit", name: "Pancit",
    items: [
      { name: "Lechon Pancit Canton-Bihon", img: "pancit-1", options: [{ label: "Medium", price: 324 }, { label: "Family", price: 648 }] },
      { name: "Lechon Pancit Canton", img: "pancit-2", options: [{ label: "Medium", price: 389 }, { label: "Family", price: 757 }] },
      { name: "Lechon Pancit Bihon", img: "pancit-3", options: [{ label: "Medium", price: 281 }, { label: "Family", price: 540 }] },
      { name: "Bagnet Pancit Canton-Bihon", img: "pancit-1", options: [{ label: "Medium", price: 324 }, { label: "Family", price: 648 }] },
      { name: "Bagnet Pancit Canton", img: "pancit-2", options: [{ label: "Medium", price: 389 }, { label: "Family", price: 757 }] },
      { name: "Bagnet Pancit Bihon", img: "pancit-3", options: [{ label: "Medium", price: 284 }, { label: "Family", price: 540 }] }
    ]
  },
  {
    id: "set-meals", name: "Set Meals", icon: "🍽️",
    blurb: "Feasts for the whole barkada.",
    items: [
      { name: "Super Set Meal", price: 2729, img: "set-meal",
        desc: "4 Plain Rice · 1 Crispy Kangkong · 1 Ampalaya Con Smoked Beef · 1 Medium Smoked Beef · 2 Smoked Tumbong · 1 Soft Drink 1.5L" },
      { name: "Classic Set Meal", price: 5489, img: "set-meal",
        desc: "6 Plain Rice · 2 Grilled Veggies · 1 Ampalaya Con Lechon · 1 Large Smoked Beef · 1 Sinigang na Hipon (500g) · 1 Fried Hito · 1 Soft Drink 1.5L" },
      { name: "Supreme Set Meal", price: 8399, img: "set-meal", tag: "Feeds a crowd",
        desc: "10 Plain Rice · 2 Mojos · 2 Smoked Beef Pakbet · 2 Large Smoked Beef · 2 Smoked Pork Sinigang (Family) · 2 Baked Oysters · 10 Suman Morecos · 2 Soft Drinks 1.5L" }
    ]
  },
  {
    id: "kiddie-meal", name: "Kiddie Meal",
    items: [
      { name: "Fish Finger w/ Rice", price: 175, img: "kiddie-2" },
      { name: "Fish Finger & Fries", price: 175, img: "kiddie-2", hot: true },
      { name: "Chicken Finger w/ Rice", price: 175, img: "kiddie-2" },
      { name: "Spaghetti", price: 175, img: "kiddie-3" },
      { name: "Chicken & Spaghetti", price: 257, img: "kiddie-3" },
      { name: "Chicken & Spaghetti w/ Fries", price: 329, img: "kiddie-3" },
      { name: "1pc Chicken w/ Rice", price: 175, img: "kiddie-1" },
      { name: "1pc Chicken w/ Rice & Fries", price: 226, img: "kiddie-1" },
      { name: "Savory Chicken", img: "kiddie-1", options: [{ label: "Half", price: 473 }, { label: "Whole", price: 823 }] }
    ]
  },
  {
    id: "desserts", name: "Desserts",
    items: [
      { name: "Bibingka", price: 164, img: "bibingka" },
      { name: "Puto Bumbong", price: 102, img: "puto-bumbong" },
      { name: "Suman Morecos", price: 154 },
      { name: "Special Halo-Halo", price: 205 },
      { name: "Inutak", price: 205 },
      { name: "Creamy Ube Halaya", price: 164 },
      { name: "Chocolate Yema Ganache", price: 289, img: "coffee-dessert" },
      { name: "Buko Halo-Halo", price: 499 }
    ]
  },
  {
    id: "drinks", name: "Drinks",
    items: [
      { name: "Soda 1.5L", price: 189, group: "Cold" },
      { name: "Soda in Can", price: 88, group: "Cold" },
      { name: "Pineapple Juice", price: 75, group: "Cold" },
      { name: "Bottled Water", price: 37, group: "Cold" },
      { name: "Brewed Coffee", price: 88, img: "coffee-dessert", group: "Hot" },
      { name: "Chamomile Tea", price: 52, group: "Hot" },
      { name: "Peppermint Tea", price: 52, group: "Hot" },
      { name: "Green Tea", price: 52, group: "Hot" },
      { name: "Regular Tea", price: 42, group: "Hot" },
      { name: "San Mig Light", price: 133, group: "Beer" },
      { name: "San Mig Pilsen", price: 133, group: "Beer" },
      { name: "Red Horse", price: 133, group: "Beer" },
      { name: "San Mig Apple", price: 133, group: "Beer" },
      { name: "Cerveza Blanca", price: 199, group: "Beer" },
      { name: "Cerveza Negra", price: 199, group: "Beer" },
      { name: "Mango Yuzu", price: 129, group: "Beer" },
      { name: "Draft Beer", price: 139, group: "Beer" }
    ]
  },
  {
    id: "shakes", name: "Shakes",
    items: [
      { name: "Mango Shake", price: 186, hot: true, desc: "Fresh fruit shake." },
      { name: "Watermelon Shake", price: 165, desc: "Fresh fruit shake." },
      { name: "Watermelon Milkshake", price: 186, desc: "Fresh fruit milk shake." },
      { name: "Mango Milkshake", price: 196, desc: "Fresh fruit milk shake." }
    ]
  },
  {
    id: "beer-buckets", name: "Beer Buckets", hot: true, icon: "🍺",
    promo: "Happy Hour 3–6PM: free Mango Yuzu with any bucket!",
    items: [
      { name: "Bucket of San Mig Light (6 pcs)", price: 793, img: "bucket-1" },
      { name: "Bucket of San Mig Pilsen (6 pcs)", price: 793, img: "bucket-2" },
      { name: "Bucket of Red Horse (6 pcs)", price: 793, img: "bucket-1" },
      { name: "Bucket of San Mig Apple (6 pcs)", price: 793, img: "bucket-2" },
      { name: "Happy Hour Bucket Promo", price: 739, img: "bucket-1", tag: "3PM–6PM only",
        desc: "Buy any bucket of beers, get 1 FREE Mango Yuzu!" },
      { name: "Beer Bucket + Sisig", price: 1153, img: "sisig", group: "Pulutan Sets" },
      { name: "Beer Bucket + Fresh Oyster", price: 1091, img: "bucket-2", group: "Pulutan Sets" },
      { name: "Beer Bucket + Chicharon Bulaklak", price: 1091, img: "bucket-1", group: "Pulutan Sets" },
      { name: "Beer Bucket + Calamares", price: 1091, img: "calamares", group: "Pulutan Sets" },
      { name: "Beer Bucket + Fiery Oysters", price: 1091, img: "bucket-2", group: "Pulutan Sets", hot: true },
      { name: "Beer Bucket + Roasted Peanuts", price: 799, img: "bucket-1", group: "Pulutan Sets" }
    ]
  },
  {
    id: "liquor", name: "Liquor",
    items: [
      { name: "Fundador (30ml)", price: 61, group: "Shots" },
      { name: "Black Label (30ml)", price: 149, group: "Shots" },
      { name: "Jack Daniels (30ml)", price: 175, group: "Shots" },
      { name: "Baileys (30ml)", price: 119, group: "Shots" },
      { name: "Bacardi Rum (30ml)", price: 102, group: "Shots" },
      { name: "Jose Cuervo (30ml)", price: 123, group: "Shots" },
      { name: "Mojito", price: 299, group: "Cocktails" },
      { name: "Margarita", price: 299, group: "Cocktails" },
      { name: "Black Russian", price: 199, group: "Cocktails" },
      { name: "Cuba Libre", price: 259, group: "Cocktails" },
      { name: "Kamikaze", price: 219, group: "Cocktails" },
      { name: "Daiquiri", price: 219, group: "Cocktails" },
      { name: "Long Island Iced Tea", price: 360, group: "Cocktails" },
      { name: "Fundador", price: 1199, group: "Bottles" },
      { name: "Black Label", price: 2677, group: "Bottles" },
      { name: "Jack Daniels", price: 3707, group: "Bottles" },
      { name: "Baileys", price: 1956, group: "Bottles" },
      { name: "Bacardi Rum", price: 1750, group: "Bottles" },
      { name: "Jose Cuervo", price: 2677, group: "Bottles" }
    ]
  },
  {
    id: "extras", name: "Extras",
    items: [
      { name: "BBQ Sauce 1oz", price: 41 },
      { name: "BBQ Sauce 4oz", price: 82 },
      { name: "Gravy", price: 41 },
      { name: "Fried Egg", price: 21 }
    ]
  }
];

window.RESTAURANT = {
  name: "Brgy. ErMeataño",
  tagline: "Grill & Restaurant",
  phone: "09065001500",
  email: "brgyermeatano@gmail.com",
  serviceCharge: 0.08,
  rooms: [
    { name: "KTV Rooms", lines: ["₱1,000 room fee for up to 2 hours", "Maximum of 8 heads", "Extra hour: ₱500 per hour", "FREE room with a ₱6,000 spend (excluding service charge, first 2 hours)", "Microphone rental: ₱300"] },
    { name: "Coffee, Deck & Dine-in Room", lines: ["₱1,000 per head consumables for up to 2 hours", "Minimum of 15 heads · maximum of 30", "Extra hour: ₱1,000 per hour", "Inclusion: Arcades"] }
  ]
};
