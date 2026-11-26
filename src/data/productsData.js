export const productsData = [
  {
    id: "aeps-matm",
    name: "AePS & Micro-ATM",
    shortLabel: "AePS & MATM",
    category: "AADHAAR FINANCIAL RAIL",
    badge: "Aadhaar Financial Rail",
    headline: "Doorstep Biometric Cash Withdrawal & Banking for Bharat",
    shortDesc: "Turn any local merchant into a full-fledged ATM point allowing customers to withdraw cash, check balances, and transfer funds using just their Aadhaar number and fingerprint biometric.",
    longDesc: "The Aadhaar Enabled Payment System (AePS) and Micro-ATM (MATM) infrastructure bridges the physical banking divide. For millions of migrant workers and rural families living far from bank branches, Tramo's high-speed switch routes biometric authentication through NPCI and UIDAI rails directly to the customer's bank account, enabling paperless, cardless, and PIN-less doorstep cash access 365 days a year.",
    icon: "Fingerprint",
    accentColor: "#dc2626",
    image: "/images/home/home-aeps-biometric-banking.jpg",
    visualType: "biometric",
    ctaText: "Integrate AePS Switch",
    ctaLink: "/contact",
    capabilities: [
      "Cash Withdrawal via Aadhaar Biometric authentication",
      "Real-time Balance Inquiry & Mini-Statement generation",
      "Aadhaar-to-Aadhaar Fund Remittance",
      "Micro-ATM EMV chip & PIN card swipe support",
      "Instant Settlement (T+2 resolution SLA for pending items)",
      "Multi-pipe routing with automatic switch failover"
    ],
    targetUsers: ["Migrant Laborers", "Rural Families", "Senior Citizens (Pensioners)", "Daily Wage Earners"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/aeps/transaction/initiate",
      payload: `{\n  "merchant_id": "TRM_982341",\n  "aadhaar_number": "XXXXXXXX8921",\n  "biometric_token": "a9f8e12c...[encrypted]",\n  "bank_iin": "607152",\n  "transaction_type": "CASH_WITHDRAWAL",\n  "amount": 2500.00,\n  "device_id": "MATM_POS_0982"\n}`
    },
    stats: [
      { label: "Platform Availability", value: "24x7" },
      { label: "Average Response Time", value: "< 1.8s" },
      { label: "Supported Banks", value: "120+ Banks" }
    ]
  },
  {
    id: "dmt",
    name: "Domestic Money Transfer (DMT)",
    shortLabel: "Money Transfer",
    category: "INSTANT REMITTANCE",
    badge: "Instant Remittance",
    headline: "Instant, Secure IMPS & NEFT Inter-Bank Remittance Rails",
    shortDesc: "Fast, reliable remittance platform empowering migrant workers in urban industrial hubs to send earnings directly to their families in remote home villages instantly.",
    longDesc: "Tramo's Domestic Money Transfer engine eliminates the dangerous reliance on informal cash couriers and high-interest middlemen. With assisted onboarding at neighborhood kirana stores, customers can transfer funds to any bank account in India 24/7 via IMPS or NEFT. With 11-digit IFSC validation, unlimited beneficiary addition, and real-time SMS confirmations, Tramo brings institutional peace of mind to last-mile remitters.",
    icon: "Send",
    accentColor: "#0284c7",
    image: "/images/home/home-dmt-migrant-remittance.jpg",
    visualType: "remittance",
    ctaText: "Integrate DMT Rails",
    ctaLink: "/contact",
    capabilities: [
      "Instant 24x7 IMPS inter-bank fund transfers",
      "NEFT routing for flexible high-value transfers",
      "Automated 11-digit IFSC code lookup & branch verification",
      "Zero limit on adding verified recipient beneficiaries",
      "Multi-pipe banking rails for high availability",
      "Instant SMS notification alerts to remitter and beneficiary"
    ],
    targetUsers: ["Inter-state Migrant Workers", "Factory & Construction Workforce", "Small Traders", "Unbanked Rural Households"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/dmt/transfer/execute",
      payload: `{\n  "sender_mobile": "9876543210",\n  "beneficiary_account": "00910200001234",\n  "beneficiary_ifsc": "SBIN0001234",\n  "amount": 5000.00,\n  "transfer_mode": "IMPS",\n  "reference_note": "Family Support"\n}`
    },
    stats: [
      { label: "Settlement Mode", value: "Instant IMPS" },
      { label: "IFSC Verification", value: "Real-Time" },
      { label: "Network Routing", value: "Dual Bank Switch" }
    ]
  },
  {
    id: "bbps",
    name: "BBPS & Utility Bill Payments",
    shortLabel: "BBPS Utilities",
    category: "UTILITY BILLING MESH",
    badge: "Utility Billing Mesh",
    headline: "Centralized Bharat BillPay Switch for 20,000+ Integrated Billers",
    shortDesc: "Single-window utility bill collection for electricity DISCOMs, municipal water boards, piped gas, FASTag recharges, broadband, and institutional fees.",
    longDesc: "Under NPCI's Bharat Bill Payment System (BBPS) framework, Tramo connects neighborhood merchants directly to India's centralized bill payment ecosystem. Customers no longer need to travel miles to municipal bill collection centers or face power disconnection due to missed due dates. Tramo's platform fetches live dues, validates customer consumer IDs, and provides immediate non-repudiable payment receipts.",
    icon: "Receipt",
    accentColor: "#2563eb",
    image: "/images/home/home-bbps-utility-counter.jpg",
    visualType: "utility",
    ctaText: "Connect BBPS Switch",
    ctaLink: "/contact",
    capabilities: [
      "Electricity Bill Payments across all state DISCOMs",
      "Piped LPG Gas & Water Board utility collections",
      "FASTag Instant Electronic Toll Recharge",
      "Landline, Broadband & Cable TV monthly billing",
      "Insurance premium & municipal tax settlements",
      "Instant digital SMS receipt generation with legal validity"
    ],
    targetUsers: ["Tier 2-6 Households", "Rural Small Businesses", "Commuters & Fleet Drivers", "Kirana Store Customers"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/bbps/bills/pay",
      payload: `{\n  "biller_id": "MSEB00001NAT",\n  "consumer_number": "1002938475",\n  "amount": 1420.00,\n  "payment_mode": "CASH_ASSISTED",\n  "agent_id": "TRM_AG_4412"\n}`
    },
    stats: [
      { label: "Billers Supported", value: "20,000+" },
      { label: "Framework", value: "NPCI / BBPS" },
      { label: "Receipt Validity", value: "Legally Binding" }
    ]
  },
  {
    id: "recharge",
    name: "Mobile & DTH Recharge Engine",
    shortLabel: "Recharges",
    category: "TELECOM SWITCH",
    badge: "Telecom Switch",
    headline: "Lightning-Fast Mobile, Data & DTH Top-Up Infrastructure",
    shortDesc: "High-speed telecom top-up gateway supporting all major telecom and satellite television operators with automated instant status callbacks and plan discovery.",
    longDesc: "With over a billion active SIM connections across India, mobile connectivity is the lifeline of daily commerce and entertainment. Tramo provides a robust telecom top-up switch integrated directly into leading operators (Jio, Airtel, Vi, BSNL, Tata Play, Dish TV, Sun Direct, D2H). Real-time plan lookup, R-Offer discovery, and high transaction success rates ensure retailers never lose a recharge customer.",
    icon: "Phone",
    accentColor: "#059669",
    image: "/images/home/home-matm-cash-dispensing.jpg",
    visualType: "recharge",
    ctaText: "Integrate Recharge API",
    ctaLink: "/contact",
    capabilities: [
      "Prepaid Mobile Top-up & Postpaid bill settlement",
      "DTH Satellite TV Instant Recharge & Plan Refreshes",
      "Real-time R-Offer & Special Segmented Plan discovery",
      "Heavy-refresh automated command dispatch",
      "Instant callback webhooks for failed/pending transactions",
      "2-hour dispute resolution turnaround (TAT)"
    ],
    targetUsers: ["Smart & Feature Phone Users", "Rural TV Households", "Student Mobile Users", "Retail Store Walk-ins"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/recharge/operator/execute",
      payload: `{\n  "operator_code": "JIO",\n  "circle_code": "MH",\n  "mobile_number": "9822012345",\n  "plan_id": "JIO_UNLTD_299",\n  "amount": 299.00\n}`
    },
    stats: [
      { label: "Supported Telcos", value: "All Major" },
      { label: "Processing Speed", value: "< 1.2s" },
      { label: "Dispute SLA", value: "2h TAT" }
    ]
  },
  {
    id: "loan-emi",
    name: "Loan EMI Collection & Micro-Lending",
    shortLabel: "Loan EMI",
    category: "LENDING RAILS",
    badge: "Lending Rails",
    headline: "Doorstep EMI Collection & Institutional Co-Lending Services",
    shortDesc: "Empowering NBFCs, MFIs, and banking partners to collect loan instalments at local neighborhood stores with real-time ledger synchronization and instant SMS receipts.",
    longDesc: "Collecting monthly loan instalments from self-employed and rural borrowers has historically suffered from high operational collection costs and cash-in-transit risks. Tramo transforms our 1 Lakh+ merchant network into authorized EMI collection counters. Borrowers simply provide their loan agreement number, pay cash at their local shop, and receive instant digital confirmation.",
    icon: "CreditCard",
    accentColor: "#d97706",
    image: "/images/lending/lending-merchant-working-capital.jpg",
    visualType: "lending",
    ctaText: "Explore Credit for Bharat",
    ctaLink: "/lending",
    capabilities: [
      "Doorstep EMI collections for NBFCs & Microfinance institutions",
      "Instant loan account validation & outstanding balance fetch",
      "Real-time core banking ledger synchronization",
      "Micro-loan application origination via assisted partner app",
      "Credit for Bharat alternate underwriting data layer",
      "Reduced recovery costs and higher on-time repayment rates"
    ],
    targetUsers: ["Micro-entrepreneurs", "Two-wheeler & Tractor Owners", "Women Self-Help Groups (SHGs)", "Kirana Shop Owners"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/lending/emi/collect",
      payload: `{\n  "lender_id": "BAJAJ_FIN_01",\n  "loan_account_no": "LN9982341",\n  "borrower_mobile": "9811029384",\n  "amount": 3500.00,\n  "collection_channel": "MERCHANT_POS"\n}`
    },
    stats: [
      { label: "Active Customers", value: "81 Lakh+" },
      { label: "NBFC Partners", value: "Leading Institutions" },
      { label: "Default Reduction", value: "Assisted Desk" }
    ]
  },
  {
    id: "travel-citizen",
    name: "Travel Booking & Citizen Services",
    shortLabel: "Travel & Citizen",
    category: "CITIZEN MOBILITY",
    badge: "Citizen Mobility",
    headline: "Assisted Bus, Flight & Government Document Services",
    shortDesc: "Comprehensive travel reservation and essential citizen service desk built for neighborhood retail partners to serve first-time digital travellers.",
    longDesc: "Booking inter-state bus tickets, train PNR status checks, and domestic flights shouldn't require high-speed personal home broadband or English digital literacy. Through Tramo's assisted portal, merchants book travel for local residents, print confirmation tickets, and assist with essential citizen document workflows in their local mother tongue.",
    icon: "Plane",
    accentColor: "#7c3aed",
    image: "/images/home/home-bbps-utility-counter.jpg",
    visualType: "travel",
    ctaText: "Access Travel Desk",
    ctaLink: "/contact",
    capabilities: [
      "Inter-city Bus Ticket reservations across 3,000+ operators",
      "Domestic Flight bookings with dynamic live fare calendars",
      "Instant Seat Map selection & digital ticket printing",
      "IRCTC Railway ticketing assistance & PNR tracking",
      "PAN Card verification & assisted customer eKYC",
      "Fast cancellation processing & automated instant refund credits"
    ],
    targetUsers: ["Tier 2-5 Commuters", "Migrant Workers Travelling Home", "Pilgrimage Travellers", "Students"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/travel/bus/seat/book",
      payload: `{\n  "trip_id": "BUS_PUN_DEL_9921",\n  "passenger_name": "Ramesh Kumar",\n  "seat_numbers": ["12A", "12B"],\n  "boarding_point_id": "BP_8812",\n  "total_fare": 1850.00\n}`
    },
    stats: [
      { label: "Bus Operators", value: "3,000+" },
      { label: "Ticketing TAT", value: "Instant" },
      { label: "Language Support", value: "Vernacular" }
    ]
  },
  {
    id: "enterprise-api",
    name: "Enterprise Banking APIs & Cloud Switch",
    shortLabel: "Enterprise APIs",
    category: "FINTECH INFRASTRUCTURE",
    badge: "Fintech Infrastructure",
    headline: "High-Throughput, Low-Latency Banking Middleware for Modern Enterprises",
    shortDesc: "Scalable RESTful microservices, webhooks, and developer SDKs engineered to process thousands of transactions per second with 99.9% uptime SLA.",
    longDesc: "Modern fintechs, corporate platforms, and non-bank financial companies require robust, production-tested banking rails without months of complex core banking integration. Tramo exposes modular, developer-first APIs covering verification, payouts, collections, and balance management with comprehensive Swagger documentation and live sandboxes.",
    icon: "Code2",
    accentColor: "#0284c7",
    image: "/images/about/about-tramo-engineering-team.jpg",
    visualType: "cloud",
    ctaText: "Read Developer Docs",
    ctaLink: "/contact",
    capabilities: [
      "Sub-50ms API Gateway response latencies",
      "Stateless microservices architecture across AWS & Azure",
      "High-throughput capacity: 5,000+ Transactions Per Second (TPS)",
      "Automated HMAC-SHA256 signature verification & TLS 1.3 security",
      "Real-time webhook notifications with automated exponential retry",
      "Self-service Developer Sandbox with mock data generators"
    ],
    targetUsers: ["Fintech Startups", "NBFC Engineering Teams", "E-Commerce Platforms", "Logistics Networks"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/auth/token/generate",
      payload: `{\n  "client_id": "TRM_PROD_ENT_0982",\n  "client_secret": "sk_live_99824...[secret]",\n  "grant_type": "client_credentials",\n  "scope": "payments bbps aeps payouts"\n}`
    },
    stats: [
      { label: "Peak TPS Capacity", value: "5,000 TPS" },
      { label: "Uptime Guarantee", value: "99.9% SLA" },
      { label: "Security Standard", value: "HMAC / TLS 1.3" }
    ]
  },
  {
    id: "corporate-gifting",
    name: "Corporate Gifting & Multi-Brand Cards",
    shortLabel: "Tramo Gifting",
    category: "PREPAID REWARDS MESH",
    badge: "Prepaid Rewards Mesh",
    headline: "Instant Digital & Physical Corporate Gifting Across 200+ Top Brands",
    shortDesc: "Single Purchase Order corporate gifting solution with consolidated GST tax invoices, 4 instant delivery modes, and unique offline rural redemption rails.",
    longDesc: "Eliminate the logistical nightmare of physical procurement and vendor fragmentation. Tramo Gifting connects corporate HR, sales, and channel partner teams to 200+ brands (Tanishq, Amazon, Flipkart, BigBasket, Swiggy, Croma) under 1 legal contract and 1 input-tax-credit-ready GST invoice. For blue-collar workforces without e-commerce access, cards are redeemable across 22 Lakh+ neighborhood retail counters.",
    icon: "Gift",
    accentColor: "#dc2626",
    image: "/images/gifting/gifting-hero-corporate.jpg",
    visualType: "gifting",
    ctaText: "Explore Gifting Catalog",
    ctaLink: "/corporate-gifting",
    capabilities: [
      "200+ Top Brand Digital Gift Cards under 1 Single PO",
      "100% Tax Compliant Consolidated GST Invoice with ITC",
      "4 Delivery Modes: Direct SMS/Email, Password-Protected files, API, Choice Link",
      "Physical Custom Executive Cards with corporate embossed branding",
      "Offline redemption across 22 Lakh+ Bharat retail counters",
      "Dedicated Enterprise Account Manager & custom dashboard"
    ],
    targetUsers: ["Corporate HR & Rewards", "Channel Partner Incentives", "Sales Performance Bonuses", "Blue-Collar Workforce"],
    apiSnippet: {
      method: "POST",
      endpoint: "/api/v2/gifting/order/create",
      payload: `{\n  "corporate_po_id": "PO_2026_0981",\n  "brand_code": "AMZN_IN",\n  "denomination": 2000.00,\n  "quantity": 50,\n  "delivery_channel": "DIRECT_WHATSAPP_SMS"\n}`
    },
    stats: [
      { label: "Catalog Brands", value: "200+ Brands" },
      { label: "GST Invoice", value: "Single Consolidated" },
      { label: "Offline Touchpoints", value: "22 Lakh+" }
    ]
  }
];
