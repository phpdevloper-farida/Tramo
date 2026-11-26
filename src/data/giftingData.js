export const giftingStats = [
  { value: "200+", label: "Direct Sourced Brands", sub: "Top jewellery, retail, grocery, dining & fashion" },
  { value: "1 PO", label: "Consolidated Invoicing", sub: "Single GST tax invoice across all 200+ brands" },
  { value: "Same Day", label: "Fulfillment SLA", sub: "Instant digital code issuance via WhatsApp & SMS" },
  { value: "22L+", label: "Pan-India Outlets", sub: "Last-mile offline redemption for field & contract staff" }
];

export const giftingProgrammes = [
  {
    id: "festivals",
    title: "Diwali & Festive Gifting",
    tag: "Festivals & Milestones",
    description: "Synchronized festive rewards across national locations. Pre-book allocations on high-demand gold jewellery, e-commerce, and luxury hampers with single PO simplicity."
  },
  {
    id: "rnr",
    title: "Employee Rewards & Recognition",
    tag: "HR & Talent",
    description: "Monthly spot awards, milestone recognition, and performance bonuses delivered instantly to employee inboxes with personalized leadership greetings."
  },
  {
    id: "channel-schemes",
    title: "Dealer & Channel Incentives",
    tag: "Trade & Distribution",
    description: "Slab-based trade promotions for distributors, dealers, and counter retail staff in semi-urban India with clean PAN-linked tax compliance."
  },
  {
    id: "blue-collar",
    title: "Field Force & Contract Staff",
    tag: "Last-Mile Welfare",
    description: "Daily-needs, grocery, and pharmacy vouchers for factory workers and logistics staff redeemable at 22 Lakh+ neighborhood retail counters."
  }
];

export const brandCategories = [
  {
    id: "jewellery",
    name: "Jewellery & Gold",
    icon: "Sparkles",
    tagline: "High-Ticket Milestones & Executive Festive Gifting",
    useCase: "Milestones · Long Service · Premium Festival Gifting",
    accent: "#f59e0b",
    brands: [
      { name: "Tanishq", initial: "T", tag: "Tata Gold & Diamonds", popular: true },
      { name: "Kalyan Jewellers", initial: "K", tag: "Precious Jewellery", popular: true },
      { name: "Malabar Gold", initial: "M", tag: "Gold & Diamonds", popular: false },
      { name: "Joyalukkas", initial: "J", tag: "Global Jewellery", popular: false },
      { name: "CaratLane", initial: "C", tag: "Everyday Fine Jewellery", popular: true },
      { name: "PC Jeweller", initial: "P", tag: "Hallmarked Gold", popular: false },
      { name: "Senco Gold", initial: "S", tag: "Lightweight Gold", popular: false },
      { name: "Reliance Jewels", initial: "R", tag: "Reliance Group", popular: false }
    ]
  },
  {
    id: "ecommerce",
    name: "E-Commerce & Retail",
    icon: "ShoppingBag",
    tagline: "Universal Choice with 100% Redemption Satisfaction",
    useCase: "Universal Choice · Pan-India Employee Delight",
    accent: "#6366f1",
    brands: [
      { name: "Amazon", initial: "A", tag: "Universal Store", popular: true },
      { name: "Flipkart", initial: "F", tag: "Megastore Vouchers", popular: true },
      { name: "Myntra", initial: "M", tag: "Fashion & Lifestyle", popular: true },
      { name: "Ajio", initial: "A", tag: "Trends & Apparel", popular: false },
      { name: "Nykaa", initial: "N", tag: "Beauty & Personal Care", popular: true },
      { name: "Tata CLiQ", initial: "T", tag: "Luxury & Electronics", popular: false },
      { name: "Meesho", initial: "M", tag: "Bharat Commerce", popular: false },
      { name: "Snapdeal", initial: "S", tag: "Value Marketplace", popular: false }
    ]
  },
  {
    id: "grocery",
    name: "Grocery & Essentials",
    icon: "Store",
    tagline: "Workforce Welfare & High-Utility Daily Support",
    useCase: "Welfare · Blue-Collar · High Volume Daily Needs",
    accent: "#10b981",
    brands: [
      { name: "Blinkit", initial: "B", tag: "10-Min Quick Delivery", popular: true },
      { name: "Zepto", initial: "Z", tag: "Instant Grocery", popular: true },
      { name: "BigBasket", initial: "B", tag: "Tata Enterprise Grocery", popular: true },
      { name: "DMart Ready", initial: "D", tag: "Super Value Stores", popular: true },
      { name: "Reliance Smart", initial: "R", tag: "Supermarket Chain", popular: false },
      { name: "Spencer's", initial: "S", tag: "Retail Essentials", popular: false },
      { name: "More Retail", initial: "M", tag: "Neighborhood Hyper", popular: false },
      { name: "Star Bazaar", initial: "S", tag: "Tata Hypermarket", popular: false }
    ]
  },
  {
    id: "lifestyle",
    name: "Dining, Tech & Fashion",
    icon: "Utensils",
    tagline: "Contest Winners, Dining Out & Youth Incentives",
    useCase: "Everyday Rewards · Sales Contests · Dining & Tech",
    accent: "#ea2328",
    brands: [
      { name: "Swiggy", initial: "S", tag: "Food & Instamart", popular: true },
      { name: "Zomato", initial: "Z", tag: "Dining & Delivery", popular: true },
      { name: "Croma", initial: "C", tag: "Electronics & Gadgets", popular: true },
      { name: "Reliance Digital", initial: "R", tag: "Consumer Tech", popular: false },
      { name: "Lifestyle", initial: "L", tag: "Apparel & Accessories", popular: false },
      { name: "Shoppers Stop", initial: "S", tag: "Department Store", popular: false },
      { name: "Westside", initial: "W", tag: "Tata Fashion Retail", popular: false },
      { name: "Pantaloons", initial: "P", tag: "Aditya Birla Fashion", popular: false }
    ]
  },
  {
    id: "allied",
    name: "Travel, OTT & Wellness",
    icon: "Plane",
    tagline: "Healthcare, Travel Vouchers & Lifestyle Subscriptions",
    useCase: "Fuel · Healthcare · Upskilling · OTT Streaming",
    accent: "#0284c7",
    brands: [
      { name: "MakeMyTrip", initial: "M", tag: "Flights & Hotels", popular: true },
      { name: "Fuel & Mobility", initial: "F", tag: "Fleet & Petrol Cards", popular: true },
      { name: "Apollo / PharmEasy", initial: "A", tag: "Pharmacy & Wellness", popular: true },
      { name: "Hotstar / Netflix", initial: "H", tag: "Entertainment Streaming", popular: false },
      { name: "Cult.fit", initial: "C", tag: "Gym & Fitness Passes", popular: false },
      { name: "Coursera", initial: "C", tag: "Professional Upskilling", popular: false }
    ]
  }
];

export const orderingSteps = [
  {
    step: "01",
    title: "Select Brands & Quantities",
    timeline: "Step 1",
    desc: "Choose from 200+ brands across denominations ranging from ₹100 to ₹10,000+ with volume rate card margins."
  },
  {
    step: "02",
    title: "Unified PO & GST Invoice",
    timeline: "Step 2",
    desc: "Receive a single consolidated tax invoice covering all chosen brands with 100% input tax credit eligibility."
  },
  {
    step: "03",
    title: "Multi-Channel Issuance",
    timeline: "Same Day",
    desc: "Digital codes dispatched directly via WhatsApp & SMS, or physical cards delivered in custom luxury sleeves."
  },
  {
    step: "04",
    title: "Pan-India Redemption",
    timeline: "Immediate",
    desc: "Recipients redeem vouchers instantly online on e-commerce apps or in-store at 22 Lakh+ merchant counters."
  }
];
