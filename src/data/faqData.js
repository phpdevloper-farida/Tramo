export const tatMatrix = [
  {
    service: "Domestic Money Transfer (DMT)",
    normalStatus: "Instant (Real-time IMPS)",
    tatPending: "T + 2 Working Days (Max 3 days)",
    resolutionPath: "Approached through Tramo access point or Helpline (0120-4315451 / support@tramo.in)"
  },
  {
    service: "AePS Cash Withdrawal & Balance",
    normalStatus: "Instant Aadhaar Biometric Switch",
    tatPending: "T + 2 Working Days (Max 3 days)",
    resolutionPath: "Auto-reversal by Issuer Bank under NPCI guidelines or Tramo ticket escalation"
  },
  {
    service: "Mobile & DTH Recharges",
    normalStatus: "Instant (< 1 second)",
    tatPending: "2 Hours Maximum TAT",
    resolutionPath: "Operator switch auto-reconciliation or direct agent wallet credit"
  },
  {
    service: "AePS Merchant Settlement",
    normalStatus: "Same-day / Instant to registered bank account",
    tatPending: "T + 2 Working Days (Max 3 days)",
    resolutionPath: "Direct bank payout node reconciliation via IMPS/NEFT"
  },
  {
    service: "Micro-ATM (MATM) Swipe",
    normalStatus: "Instant EMV Chip & PIN Auth",
    tatPending: "T + 2 Working Days (Max 3 days)",
    resolutionPath: "Payment Gateway & Card Scheme (RuPay/Visa/Mastercard) switch review"
  },
  {
    service: "BBPS Bill Payments (Electricity, Gas, Water)",
    normalStatus: "Instant payment acknowledgement generated",
    tatPending: "2 - 4 Working Days for Biller Portal sync",
    resolutionPath: "Biller sync TAT varies by DISCOM/Board. Receipt valid from moment of generation"
  },
  {
    service: "Credit Card Bill Payments",
    normalStatus: "Processed same day",
    tatPending: "Up to 3 Working Days to reflect in Card Account",
    resolutionPath: "Card issuing bank clearing and settlement channel"
  }
];

export const faqCategories = [
  "All",
  "Corporate Gifting",
  "DMT & Transfers",
  "AePS & Micro-ATM",
  "BBPS & Utilities",
  "Merchant & Distributor",
  "Reconciliation & Support"
];

export const faqData = [
  {
    id: 1,
    category: "DMT & Transfers",
    question: "How long does it take for money to get credited into the beneficiary account via Tramo DMT?",
    answer: "Under normal conditions, Domestic Money Transfer (DMT) transactions are processed instantly via 24x7 IMPS rails directly into the recipient's bank account (typically in under 2 seconds). In rare instances of inter-bank network latency, funds are processed via NEFT clearing.",
    tags: ["dmt", "remittance", "imps", "speed", "timing"]
  },
  {
    id: 2,
    category: "DMT & Transfers",
    question: "What is an IFSC code and is it mandatory for domestic remittances?",
    answer: "YES, an IFSC (Indian Financial System Code) is mandatory. It is an 11-character alphanumeric code assigned by the RBI to uniquely identify specific bank branches participating in online transfer networks (IMPS, NEFT, RTGS). The first 4 characters represent the bank code, the 5th character is '0' (reserved), and the last 6 digits specify the branch code.",
    tags: ["ifsc", "bank code", "dmt", "branch"]
  },
  {
    id: 3,
    category: "DMT & Transfers",
    question: "Is there any limit on the number of beneficiaries a remitter can add?",
    answer: "NO, there is no restriction on the number of recipient beneficiaries a remitter can register on the Tramo platform. A remitter can add family members, colleagues, or vendors with verified bank accounts and IFSC codes without caps.",
    tags: ["beneficiary", "limits", "dmt", "accounts"]
  },
  {
    id: 4,
    category: "DMT & Transfers",
    question: "What happens if a customer enters incorrect beneficiary details while sending money?",
    answer: "Funds are remitted strictly to the exact account number and IFSC details provided by the customer at the time of origination. Financial institutions process transfers electronically based on the inputted digits; therefore, the remitter must carefully verify the account number and recipient details before confirming the OTP.",
    tags: ["wrong account", "dispute", "dmt", "safety"]
  },
  {
    id: 5,
    category: "DMT & Transfers",
    question: "Will the customer receive any notification or intimation upon transaction completion?",
    answer: "YES. Upon successful completion of the transaction, an automated SMS alert containing the transaction reference ID, timestamp, and remitted amount is sent directly to the customer's registered mobile number and the beneficiary's bank.",
    tags: ["sms", "alert", "confirmation", "receipt"]
  },
  {
    id: 6,
    category: "Reconciliation & Support",
    question: "What happens if a transaction enters a 'Pending' status and what is the resolution TAT?",
    answer: "Tramo maintains a 99%+ transaction success ratio. However, in cases of bank server timeouts or NPCI switch latency, transactions may temporarily show as pending. Our official Turnaround Times (TAT) are: DMT & AePS (T+2 working days), Mobile/DTH Recharges (2 hours max), and BBPS bill updates (2-4 working days depending on the utility board).",
    tags: ["pending", "tat", "sla", "reconciliation"]
  },
  {
    id: 7,
    category: "Reconciliation & Support",
    question: "How can a customer or retailer initiate a refund for a failed transaction?",
    answer: "If a transaction has failed or deducted funds without reaching the destination account, the customer can approach the originating Tramo Access Point or directly contact our Central Support Helpdesk at 0120-4315451, 0120-4315450 or email support@tramo.in with the Transaction ID and date.",
    tags: ["refund", "failed transaction", "helpline", "support"]
  },
  {
    id: 8,
    category: "Merchant & Distributor",
    question: "Why am I receiving the error 'You are not activated yet. Please contact Administrator'?",
    answer: "This notification occurs when an agent account is newly created and awaiting document KYC verification, or has been temporarily locked for security review. To resolve this, contact your Master Distributor or our Partner Support desk at 0120-4315451 / support@tramo.in from your registered mobile number.",
    tags: ["activation", "login error", "locked", "kyc"]
  },
  {
    id: 9,
    category: "BBPS & Utilities",
    question: "If I make a BBPS Electricity or Utility bill payment, how long does it take to reflect?",
    answer: "Your Tramo payment receipt is generated instantly upon payment confirmation and serves as valid legal proof of payment. The utility provider (state DISCOM or municipal board) typically updates their central server within 2 to 4 working days. We recommend paying bills on or before the official due date.",
    tags: ["bbps", "electricity", "utility", "reflection"]
  },
  {
    id: 10,
    category: "BBPS & Utilities",
    question: "How long does a Credit Card bill payment take to reflect on the card account?",
    answer: "Credit card bill settlements generally take up to 3 working days to clear through inter-bank card scheme clearing and reflect on your credit card statement balance.",
    tags: ["credit card", "bill payment", "settlement"]
  },
  {
    id: 11,
    category: "Merchant & Distributor",
    question: "What are the core benefits of becoming a Tramo Retailer or Distributor?",
    answer: "Tramo Retailers earn industry-leading commissions across domestic money transfer, AePS cash withdrawals, BBPS bill payments, and micro-ATM operations. Retailers gain higher footfall, expand their digital product portfolio, and access seamless web and mobile portal interfaces with automated daily reconciliations.",
    tags: ["benefits", "retailer", "distributor", "commissions"]
  },
  {
    id: 12,
    category: "Merchant & Distributor",
    question: "What is a Tramo Retail Outlet?",
    answer: "A Tramo Retail Outlet is a neighborhood commercial establishment (kirana, mobile recharge store, pharmacy, or mom-and-pop shop) equipped with Tramo's digital terminal, enabling local customers to withdraw cash, send domestic remittances, pay utility bills, and book travel at transparent, low-cost rates.",
    tags: ["outlet", "shop", "banking point", "agent"]
  },
  {
    id: 13,
    category: "Corporate Gifting",
    question: "Can an enterprise order vouchers across multiple brands under a single Purchase Order?",
    answer: "YES. Tramo allows enterprises to procure gift cards and vouchers across 200+ top brands (Tanishq, Amazon, Flipkart, BigBasket, Swiggy, Croma, etc.) under a single Purchase Order (PO) and receive a single, consolidated GST-compliant tax invoice.",
    tags: ["corporate gifting", "multi-brand", "single po", "gst invoice", "brands"]
  },
  {
    id: 14,
    category: "Corporate Gifting",
    question: "How are vouchers delivered to employees, sales teams, or external channel partners?",
    answer: "Tramo provides 4 flexible delivery modes: (1) Direct to Recipient via automated Email, SMS, and WhatsApp with custom company branding; (2) Secured Encrypted Spreadsheets for internal HR/admin distribution; (3) Real-time RESTful APIs integrated with your HRMS or CRM; and (4) Multi-Brand Choice Links where recipients pick their preferred brand.",
    tags: ["delivery modes", "whatsapp", "sms", "email", "api", "choice link"]
  },
  {
    id: 15,
    category: "Corporate Gifting",
    question: "How does Tramo enable gifting and welfare for blue-collar and contract staff?",
    answer: "Unlike digital-only platforms that require smartphone app literacy and online delivery addresses, Tramo leverages its nationwide network of 22 Lakh+ neighborhood merchant counters across tier 2–6 towns. Contract workers and field staff can redeem daily-needs grocery, medicine, and essentials vouchers directly at local kirana and pharmacy counters.",
    tags: ["blue-collar", "offline redemption", "merchant network", "kiranas", "tier 2 tier 3"]
  },
  {
    id: 16,
    category: "Corporate Gifting",
    question: "What is the turnaround time (TAT) for corporate gift card issuance?",
    answer: "Digital gift codes are generated and dispatched the same working day upon realization of funds (via NEFT/RTGS or pre-funded corporate wallet). For calendar campaigns like Diwali or New Year, delivery can be scheduled in advance to trigger simultaneously at an exact date and time across all national locations.",
    tags: ["turnaround", "tat", "same day", "scheduling", "festival"]
  }
];

export const faqItems = faqData;

