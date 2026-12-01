const RULES = [
  ["Groceries", ["instamart", "blinkit", "zepto", "bigbasket", "country delight", "dmart", "grocery", "kirana", "milk", "vegetable"]],
  ["Food", ["swiggy", "zomato", "dominos", "pizza", "kfc", "mcdonald", "cafe", "restaurant", "bakery", "canteen", "tea", "chai", "ice cream"]],
  ["Transport", ["uber", "ola", "rapido", "metro", "irctc", "redbus", "petrol", "fuel", "cab", "auto"]],
  ["Shopping", ["amazon", "flipkart", "myntra", "ajio", "meesho", "nykaa"]],
  ["Bills", ["airtel", "jio", "vodafone", "electricity", "recharge", "broadband", "insurance", "bill"]],
  ["Entertainment", ["netflix", "spotify", "bookmyshow", "hotstar", "movie"]],
  ["Healthcare", ["pharmacy", "medplus", "apollo", "hospital", "clinic", "medical", "chemist", "pharmeasy", "netmeds", "1mg", "dental", "diagnostic", "doctor", "medicine", "gym"]],
  ["Household", ["furniture", "ikea", "pepperfry", "hardware", "plumber", "electrician", "lpg", "gas", "cylinder", "utensils", "home centre", "laundry", "cleaning", "detergent"]],
  ["Education", ["college", "school", "university", "tuition", "fees", "books", "bookstore", "stationery", "xerox", "printing", "printout", "coursera", "udemy", "exam"]],
  ["Personal care", ["salon", "barber", "parlour", "spa", "urban company", "beauty"]],
];

// Paytm ke apne tags, sirf fallback ke liye
const PAYTM_TAGS = {
  Food: "Food",
  Groceries: "Groceries",
  Taxi: "Transport",
  Shopping: "Shopping",
  "Money Transfer": "Transfers",
};

function categorize(description, type = "expense", paytmTag = "") {
  if (type === "income") return "Income";
  const text = description.toLowerCase();
  for (const [category, words] of RULES) {
    if (words.some((w) => new RegExp(`\\b${w}\\b`).test(text))) return category;
  }
  return PAYTM_TAGS[paytmTag] || "Other";
}

module.exports = { categorize };
