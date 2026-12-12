/* ============================================================
   NIKAMMMA CAFÉ — CONFIG & MENU  (edit this file to update)
   • whatsappNumber : country code + number, digits only.
   • Prices in ₹. price:null shows "Ask at counter" (not orderable).
   • Dish photos live in photos.js, keyed by the dish name below.
   ============================================================ */
window.CAFE = {
  name: "Nikammma Café",
  tagline: "Eat. Play. Do Nothing.",
  whatsappNumber: "916398351711",   // country code + number, digits only
  phoneDisplay: "63983 51711",
  priceNote: "Prices are for quarter",
  currency: "₹",
  /* Footer credit. Put the LinkedIn profile address in url; until then the icon is shown but does not link. */
  designer: {
  text: "Designed by Divya",
  url: "https://www.linkedin.com/in/divya-dubey-454930376/"
},
  /* Customer favourites that keep moving above the menu (dish names must match the menu below). */
  favourites: [
    { title: "Momos & Snacks", items: ["Veg Momos", "Veg Kurkure Momos", "Chicken Kurkure Momos", "Cheese Chilly Toast"] },
    { title: "Heartier Bites", items: ["Crispy Veg Burger", "Chicken Cheese Burger", "Kadai Paneer", "Chicken Tikka Masala"] }
  ],
  /* Pool and snooker. Prices are provisional: change them here. timings: list of slots, or leave [] to let guests type one. */
  games: {
    heading: "A Little Game, Anyone?",
    intro: "Good food, good company, and a little game. Enjoy our snooker and pool facilities while you're here.",
    duration: "1 hour",
    provisional: true,
    timings: [],
    activities: [
      { id: "pool", name: "Pool", price: 150 },
      { id: "snooker", name: "Snooker", price: 200 }
    ]
  }
};



window.CATEGORIES = [
  { id: "momos",     name: "Momos",             items: [
    ["Veg Momos", 79], ["Veg Fried Momos", 79], ["Veg Kothe Momos", 89], ["Veg Kurkure Momos", 109], ["Veg Tandoori Momos", 109],
    ["Chicken Momos", 119], ["Chicken Fried Momos", 119], ["Chicken Kothe Momos", 119], ["Chicken Kurkure Momos", 139], ["Chicken Tandoori Momos", 139] ]},
  { id: "starters",  name: "Starters",          items: [
    ["Veg Spring Rolls", 129], ["Paneer Chilly", 189], ["Crispy Corn", 149], ["Mushroom Chilly", 189],
    ["Chicken Chilly", 239], ["Chicken 65", 239], ["Chicken Lollipop", 289], ["Honey Chilly Potato", 169] ]},
  { id: "soups",     name: "Soups",             items: [
    ["Veg Manchow Soup", 99], ["Sweet Corn Soup", 99], ["Hot & Sour Soup", 119], ["Chicken Manchow Soup", 129], ["Chicken Hot & Sour Soup", 129] ]},
  { id: "main-veg",  name: "Main Course · Veg", items: [
    ["Paneer Butter Masala", 199], ["Kadai Paneer", 199], ["Shahi Paneer", 219], ["Paneer Lababdar", 229], ["Mix Veg", 179],
    ["Veg Kolhapuri", 179], ["Palak Paneer", 189], ["Dal Tadka", 149], ["Dal Makhani", 159], ["Chana Masala", 149] ]},
  { id: "main-nonveg", name: "Main Course · Non-Veg", items: [
    ["Chicken Butter Masala", 279], ["Kadai Chicken", 289], ["Chicken Handi", 299], ["Chicken Lababdar", 299], ["Chicken Tikka Masala", 329],
    ["Chicken Do Pyaza", 279], ["Chicken Curry (Desi Style)", 259], ["Egg Curry", 179], ["Chilly Chicken (Gravy)", 289], ["Chilly Chicken (Dry)", 269],
    ["Garlic Chicken", 289], ["Schezwan Chicken", 299], ["Chicken Manchurian (Gravy)", 279], ["Chicken Manchurian (Dry)", 259] ]},
  { id: "chinese",   name: "Chinese",           sub: "Main course", items: [
    ["Veg Manchurian (Gravy)", null], ["Veg Manchurian (Dry)", 179], ["Gobi Manchurian", 159], ["Paneer Manchurian", 179],
    ["Chilly Paneer (Gravy)", 229], ["Chilly Paneer (Dry)", 219], ["Chilly Chicken (Gravy)", 279], ["Chilly Chicken (Dry)", 269],
    ["Hakka Noodles (Veg)", 179], ["Hakka Noodles (Egg)", 179], ["Hakka Noodles (Chicken)", 209] ]},
  { id: "rice",      name: "Rice & Pulav",      items: [
    ["Steamed Rice", 79], ["Jeera Rice", 99], ["Veg Fried Rice", 149], ["Schezwan Fried Rice", 159], ["Egg Fried Rice", 169],
    ["Chicken Fried Rice", 189], ["Veg Pulao", 149], ["Chicken Pulao", 189] ]},
  { id: "breads",    name: "Breads",            items: [
    ["Roti", 19], ["Butter Roti", 29], ["Tandoori Roti", 39], ["Butter Naan", 59], ["Garlic Naan", 69],
    ["Stuffed Naan", 89, { variants: ["Aloo", "Paneer"] }], ["Lachha Paratha", 59], ["Missi Roti", 49] ]},
  { id: "pizza",     name: "Pizza",             sub: "10 inch thin crust", items: [
    ["Margherita", 179], ["Farm House", 199], ["Paneer Tikka", 199], ["Veg Loaded", 199], ["Chicken Tikka", 249], ["Chicken Loaded", 299] ]},
  { id: "sandwich",  name: "Sandwich & Toast",  items: [
    ["Veg Sandwich", 99], ["Veg Cheese Sandwich", 119], ["Paneer Sandwich", 129], ["Grilled Cheese Sandwich", 129], ["Cheese Chilly Toast", 149] ]},
  { id: "burgers",   name: "Burgers",           items: [
    ["Veg Burger", 89], ["Cheese Burger", 99], ["Paneer Tikka Burger", 109], ["Crispy Veg Burger", 139], ["Chicken Cheese Burger", 149] ]},
  { id: "sides",     name: "Sides & Extras",    items: [
    ["French Fries", 99], ["Peri Peri Fries", 129], ["Cheesy Fries", 129], ["Onion Rings", 99], ["Masala Papad", 49],
    ["Roasted Papad", 59], ["Green Salad", 59], ["Raita", 59] ]},
  { id: "hot",       name: "Hot Beverages",     items: [
    ["Chai", 39], ["Masala Chai", 49], ["Lemon Chai", 49], ["Adrak Chai", 49], ["Elaichi Chai", 49], ["Kali Elaichi Chai", 69], ["Coffee", 69] ]},
  { id: "cold",      name: "Cold Beverages",    items: [
    ["Cold Coffee", 129], ["Mojito", 119], ["Iced Tea", 99], ["Lemonade", 79], ["Chocolate Shake", 139], ["KitKat Shake", 149],
    ["Oreo Shake", 149], ["Strawberry Shake", 149], ["Blue Curaçao Shake", 149], ["Black Currant Shake", 149] ]}
];
