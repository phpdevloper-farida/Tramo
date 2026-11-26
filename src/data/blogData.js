export const blogPosts = [
  {
    id: "the-future-of-digital-payments-in-bharat",
    slug: "the-future-of-digital-payments-in-bharat",
    title: "The Future of Digital Payments in Bharat: Beyond Tier 1 Urban Concentrates",
    category: "Payments",
    date: "Aug 24, 2026",
    readTime: "7 min read",
    author: "Tramo Research & Strategy Desk",
    image: "/assets/videos/posters/video3_gwr_video_mvp_poster.jpg",
    accentColor: "#dc2626",
    featured: true,
    excerpt: "How India's rapidly evolving digital payment ecosystem, assisted kirana terminals, and multi-pipe switches are bringing formal financial rails to over 60 crore citizens across Bharat.",
    keyTakeaways: [
      "Urban fintech has saturated Tier 1 metros, shifting the primary growth frontier to Bharat's 60 crore underserved citizens.",
      "The assisted digital model transforms neighborhood kirana stores into hyper-local banking counters operating 365 days a year.",
      "Aadhaar-based biometric authentication (AePS) and multi-pipe IMPS switches eliminate traditional branch barriers.",
      "Building trust through familiar local merchants is the single most decisive factor in last-mile digital payment adoption."
    ],
    content: `
### The New Frontier of Financial Inclusion
India's fintech revolution began in Tier 1 metropolitan hubs with smartphone-native apps, QR codes, and digital wallets. However, the next phase of exponential economic growth is unfolding across Tier 2 to Tier 6 towns and rural gram panchayats—home to over 60 crore citizens historically excluded from formal banking.

For millions of migrant factory workers, agricultural producers, and daily wage earners, traditional banking remained physically and socially distant. Branch offices with restricted operating hours, complicated paperwork, and language barriers created friction.

### The Power of the Assisted Digital Model
The breakthrough bridging this divide is the **assisted digital model**. Rather than expecting first-time digital users to navigate complex smartphone apps independently, Tramo empowers local kirana shopkeepers, pharmacists, and mobile recharge agents with biometric micro-terminals.

The local retailer is a trusted community anchor who speaks the native dialect and operates from early morning until late night. Through Tramo's high-speed switch, a customer can walk into their neighborhood store, authenticate with their fingerprint, withdraw cash via AePS, or remit funds to their family in remote home villages instantly via IMPS.

### High-Concurrency Multi-Pipe Switching
Delivering institutional-grade reliability to the last mile requires resilient infrastructure. Tramo operates a multi-pipe architecture connected to India's major commercial banks and NPCI switching rails. If one banking pipe experiences latency, transactions automatically fail over to an alternate route in milliseconds, maintaining a 99.8%+ uptime SLA.

### Looking Ahead to 2030
As digital literacy rises and cash-to-digital conversions accelerate, assisted merchant terminals will evolve from simple cash points into full-service financial hubs providing savings, micro-insurance, and pre-approved merchant working capital loans.
    `,
    tags: ["Digital Payments", "Bharat", "AePS", "Financial Inclusion", "IMPS"]
  },
  {
    id: "payment-aggregation-the-infrastructure-behind-seamless-transactions",
    slug: "payment-aggregation-the-infrastructure-behind-seamless-transactions",
    title: "Payment Aggregation: The Multi-Pipe Infrastructure Behind Seamless Transactions",
    category: "Payments",
    date: "Aug 18, 2026",
    readTime: "6 min read",
    author: "Tramo Engineering Architecture Team",
    image: "/assets/videos/posters/video1_poster.jpg",
    accentColor: "#0284c7",
    featured: false,
    excerpt: "Understanding how high-throughput transaction routing, dynamic failover, and standardized RESTful APIs simplify payments for enterprise platforms and retail networks.",
    keyTakeaways: [
      "Payment aggregation decouples business logic from fragmented banking protocols.",
      "Dynamic smart-routing reduces transaction drop-offs and improves authorization success rates by up to 14%.",
      "Unified reconciliation and automated settlement ledgers eliminate manual accounting overhead.",
      "Enterprise security standards, including TLS 1.3 and HMAC-SHA256 webhooks, safeguard every payload."
    ],
    content: `
### Decoupling Complexity from Commerce
For modern digital enterprises, integrating directly with individual banking gateways involves navigating disparate APIs, conflicting response codes, and unpredictable maintenance windows.

Payment aggregation solves this architectural challenge by providing a unified, standardized abstraction layer. With a single integration, businesses can accept payments across UPI, Net Banking, Debit/Credit Cards, Wallets, and Assisted Cash rails.

### Dynamic Smart-Routing Engines
At the core of Tramo's aggregation engine is an intelligent transaction router. The switch continuously health-checks partner banking pipes:
- **Latency Monitoring**: Measures average round-trip response times in real-time.
- **Success-Rate Scoring**: Tracks successful authorizations across issuing banks.
- **Failover Automation**: Instantly reroutes transactions during bank switch downtimes without requiring remitter intervention.

### Automated Reconciliation & Instant Settlements
Beyond transaction processing, enterprise CFOs and finance teams require transparent settlement pipelines. Tramo's automated reconciliation engine generates single consolidated GST invoices, daily payout reports, and maker-checker approval trails that ensure full compliance with RBI payment aggregator guidelines.
    `,
    tags: ["Payment Aggregation", "API Mesh", "Fintech Infrastructure", "Smart Routing"]
  },
  {
    id: "building-financial-infrastructure-for-bharat-migrant-population",
    slug: "building-financial-infrastructure-for-bharat-migrant-population",
    title: "Building Financial Infrastructure for Bharat: Empowering 60 Crore Migrant Citizens",
    category: "Financial Inclusion",
    date: "Aug 12, 2026",
    readTime: "8 min read",
    author: "Rahul Das, CEO",
    image: "/assets/digital_kyc_banner.png",
    accentColor: "#dc2626",
    featured: false,
    excerpt: "How assisted biometric onboarding, AePS cash points, and domestic money transfers bridge the historic divide between urban wages and remote home villages.",
    keyTakeaways: [
      "Over 15 crore seasonal and inter-state migrants in India require reliable, low-cost remittance channels.",
      "Informal cash couriers and predatory middlemen historically extracted 5% to 10% in fees from migrant wages.",
      "Tramo's network enables 24x7 IMPS inter-bank remittance with instant SMS confirmation to remitters and recipients.",
      "Building grassroots financial rails unlocks verifiable transaction histories that enable formal micro-credit."
    ],
    content: `
### The Reality of India's Internal Migration
India's economic engines—industrial corridors, construction hubs, and manufacturing belts—are powered by over 15 crore inter-state migrant laborers. These individuals work tirelessly in urban centres to send crucial living expenses back to their families in remote villages across Uttar Pradesh, Bihar, Odisha, and West Bengal.

Historically, sending money home was fraught with risk. Migrant workers entrusted hard-earned cash to unregulated informal couriers or lost productive workdays standing in bank branch queues.

### Instant, Transparent Remittance Rails
Tramo's Domestic Money Transfer (DMT) and Aadhaar Enabled Payment System (AePS) rails provide an institutional alternative. By stepping into any authorized neighborhood retailer, a worker can verify their identity in seconds and transmit funds directly into their family's bank account with real-time 11-digit IFSC validation.

Both the remitter and beneficiary receive an instant vernacular SMS notification confirming credit timestamp and transaction reference numbers.

### Creating an Economic Multiplier
When remittances arrive securely and instantly without parasitic fees, family welfare improves immediately. Funds are directed toward children's education, healthcare, agricultural inputs, and emergency household needs—creating a resilient foundation for grassroots prosperity.
    `,
    tags: ["Financial Inclusion", "Migrant Workers", "Bharat", "DMT", "AePS"]
  },
  {
    id: "what-is-bbps-and-why-it-matters-for-digital-bharat",
    slug: "what-is-bbps-and-why-it-matters-for-digital-bharat",
    title: "What Is BBPS and Why Does It Matter for Digital Bharat?",
    category: "BBPS",
    date: "Aug 05, 2026",
    readTime: "6 min read",
    author: "Tramo Product & Compliance Desk",
    image: "/assets/videos/posters/video6_poster.jpg",
    accentColor: "#2563eb",
    featured: false,
    excerpt: "The Bharat Bill Payment System interoperable framework connecting 20,000+ DISCOMs, municipal utilities, FASTag recharges, and recurring payments under NPCI guidelines.",
    keyTakeaways: [
      "BBPS is an RBI-mandated, NPCI-operated interoperable bill payment ecosystem in India.",
      "Eliminates the need for consumers to visit physical utility bill collection counters across disparate state DISCOMs.",
      "Features instant digital receipt generation with non-repudiable legal settlement validity.",
      "Empowers retail merchants with recurring customer footfall and dependable commission margins."
    ],
    content: `
### The Challenge of Fragmented Utility Billing
Before the Bharat Bill Payment System (BBPS), paying recurring household utilities in India was highly fragmented. State electricity DISCOMs, municipal water boards, piped cooking gas providers, and broadband operators all maintained separate portals, disparate payment modes, and physical collection centers.

Rural and semi-urban consumers frequently had to travel long distances, stand in queues, and risk late-payment penalties due to delayed receipt processing.

### The Unified BBPS Architecture
Conceptualized by the Reserve Bank of India (RBI) and operated by NPCI Bharat BillPay Limited (NBBL), BBPS centralizes over 20,000 billers into a single, standardized digital mesh:
1. **Real-Time Bill Fetch**: Consumers enter their consumer ID or vehicle number (for FASTag) to fetch exact outstanding dues directly from the utility's billing server.
2. **Instant Payment Settlement**: Transactions are processed via multiple payment modes (cash-assisted, UPI, net banking, cards).
3. **Tamper-Proof Digital Receipts**: Consumers receive an official BBPS reference number and digital SMS confirmation with full legal certainty.

### Driving Neighborhood Retail Vitality
For Tramo's 1 Lakh+ merchant network, BBPS transforms local storefronts into indispensable community service hubs. Every bill payment generates steady footfall, cross-selling opportunities for other banking services, and guaranteed monthly revenue.
    `,
    tags: ["BBPS", "NPCI", "Utility Payments", "FASTag", "Digital Settlement"]
  },
  {
    id: "ppi-and-digital-wallets-next-generation-cashless-rails",
    slug: "ppi-and-digital-wallets-next-generation-cashless-rails",
    title: "PPI & Digital Wallets: Understanding the Next Generation of Cashless Rails & Gift Cards",
    category: "Digital Payments",
    date: "Jul 28, 2026",
    readTime: "7 min read",
    author: "Tramo Prepaid Solutions Group",
    image: "/assets/gifting/Giftcard2.jpeg",
    accentColor: "#7c3aed",
    featured: false,
    excerpt: "How Prepaid Payment Instruments (PPI), co-branded cards, and single-PO corporate gift vouchers are transforming employee rewards and rural merchant disbursements.",
    keyTakeaways: [
      "PPI guidelines by the RBI ensure high security, strict KYC limits, and customer balance protection.",
      "Corporate gifting has shifted from wasteful physical merchandise to digital multi-brand vouchers with open-value flexibility.",
      "Tramo Gifting provides a single PO across 200+ top brands with consolidated GST tax invoices and input tax credits.",
      "Unique offline redemption rails across 22 Lakh+ merchant counters ensure blue-collar recipients without smartphones can easily redeem value."
    ],
    content: `
### The Evolution of Prepaid Instruments
Prepaid Payment Instruments (PPI) have evolved from basic closed-loop gift cards into versatile, open-loop payment rails licensed by the Reserve Bank of India. Modern PPI architectures enable corporate enterprises, fintechs, and banks to disburse funds, manage incentives, and issue digital gift cards with built-in spending guardrails.

### Modernizing Corporate Rewards & Incentives
Traditional corporate gifting was plagued by operational inefficiencies: sourcing physical items, shipping delays, high transit damage rates, and recipient dissatisfaction.

Tramo Gifting streamlines this into an end-to-end digital platform:
- **200+ Top Brands**: Instant procurement across Tanishq, Amazon, Flipkart, BigBasket, Swiggy, Croma, and lifestyle brands.
- **Single Purchase Order (PO)**: One consolidated GST-compliant tax invoice covering hundreds of brands.
- **4 Delivery Modes**: Direct SMS/Email/WhatsApp dispatch, password-protected encrypted files, REST APIs on demand, and multi-brand choice links.

### Solving the Blue-Collar Gifting Gap
A critical differentiator of Tramo's platform is its offline redemption network. Many blue-collar and contractual workers do not shop on urban e-commerce apps. Tramo cards can be redeemed directly for cash assistance, mobile recharges, utility bills, and grocery essentials across 22 Lakh+ local merchant counters across Bharat.
    `,
    tags: ["PPI", "Corporate Gifting", "Digital Wallets", "Employee Rewards", "Gift Cards"]
  },
  {
    id: "the-evolution-of-merchant-payments-and-micro-atms-in-india",
    slug: "the-evolution-of-merchant-payments-and-micro-atms-in-india",
    title: "The Evolution of Merchant Payments & Micro-ATMs in Tier 2–6 India",
    category: "Merchant Solutions",
    date: "Jul 21, 2026",
    readTime: "5 min read",
    author: "Tramo Merchant Operations",
    image: "/assets/videos/posters/video5_poster.jpg",
    accentColor: "#059669",
    featured: false,
    excerpt: "From cash-only kirana shops to full-fledged doorstep banking terminals: how 1 Lakh+ Tramo retail partners power daily cash withdrawals and recharges.",
    keyTakeaways: [
      "Over 70% of retail transactions in Tier 3–6 regions still rely on cash liquidity for daily commerce.",
      "Micro-ATMs (MATM) turn standard merchant Android smartphones and Bluetooth pin-pads into compliant cash-dispensing points.",
      "Merchants recycle daily store cash receipts directly into customer ATM withdrawals, drastically reducing cash-in-transit costs.",
      "High merchant commissions and instant wallet settlements incentivize entrepreneurs to expand last-mile coverage."
    ],
    content: `
### Re-imagining the ATM for Remote Bharat
Traditional automated teller machines (ATMs) require high capital expenditures: dedicated real estate, air conditioning, 24x7 power backups, physical armed guard security, and expensive cash replenishment logistics. Consequently, commercial banks concentrated ATMs in urban areas, leaving rural districts severely underserved.

Micro-ATMs (MATMs) solved this distribution bottleneck. A compact, handheld EMV chip-and-PIN terminal paired via Bluetooth with a merchant's smartphone replicates full ATM functionality at a fraction of the cost.

### Closed-Loop Cash Liquidity Recycling
The economic genius of the Micro-ATM model lies in cash recycling. A neighborhood kirana store accumulates cash throughout the day from retail sales. Instead of traveling to a distant bank branch to deposit this cash, the merchant dispenses it to local residents conducting Micro-ATM or AePS withdrawals.

The customer's bank account is debited, and the merchant's digital wallet is credited instantly in real-time, accompanied by an attractive per-transaction commission.

### Driving Micro-Entrepreneurship
By equipping over 1 Lakh retailers with Tramo's Comrade portal, local shop owners earn predictable monthly auxiliary income while providing an indispensable public utility to their neighbors.
    `,
    tags: ["Micro-ATM", "Merchant Solutions", "AePS", "Cash Recycling", "Kirana Banking"]
  },
  {
    id: "credit-for-bharat-making-digital-credit-more-accessible",
    slug: "credit-for-bharat-making-digital-credit-more-accessible",
    title: "Credit for Bharat: Making Digital Credit More Accessible via Transaction Ledgers",
    category: "Credit",
    date: "Jul 14, 2026",
    readTime: "8 min read",
    author: "Tramo Credit & Risk Analytics Desk",
    image: "/assets/videos/posters/video7_poster.jpg",
    accentColor: "#d97706",
    featured: false,
    excerpt: "Deploying institutional capital with Banks and NBFCs across 81 Lakh active transacting customers through alternate merchant transaction scoring and doorstep EMI servicing.",
    keyTakeaways: [
      "Traditional credit underwriting relies on formal bureau scores and salary slips, excluding 80%+ of self-employed Bharat.",
      "Continuous daily transaction data (recharges, utility bills, DMT remittances) provides high-signal alternate credit underwriting.",
      "Assisted doorstep EMI collections via local retail counters reduce default rates and recovery costs for lenders.",
      "4 Core Loan Families: Personal Micro-Loans, Family Emergency, Merchant Working Capital, and Consumer Durable EMIs."
    ],
    content: `
### The Great Indian Credit Gap
Despite massive strides in digital payments, formal credit penetration in India remains heavily skewed toward urban salaried professionals. Over 40 crore micro-entrepreneurs, gig workers, and rural households remain invisible to traditional credit bureaus like CIBIL due to the absence of formal income tax returns or audited balance sheets.

When emergencies arise, these families are forced to turn to local money lenders charging exorbitant interest rates of 36% to 60% per annum.

### Alternate Data Underwriting
Tramo's *Credit for Bharat* initiative transforms this paradigm. When a customer uses Tramo's network regularly for remittances, electricity bill settlements, and mobile top-ups, their continuous transaction cadence builds a rich alternative data profile:
- **Cash Flow Regularity**: Tracks frequency and consistency of household remittances.
- **Utility Payment Discipline**: Measures on-time bill settlement behavior across 12+ months.
- **Merchant Counter Proximity**: Verifies physical residential stability through repeat transactions at neighborhood stores.

### Assisted EMI Servicing and Collections
For banks and NBFC partners, the highest friction in micro-lending is collection cost. Tramo's network of 1 Lakh+ merchants acts as authorized EMI collection desks. Borrowers deposit weekly or monthly instalments in cash at their local shopkeeper, receiving an instant digital SMS receipt while lenders' ledgers synchronize in real-time.
    `,
    tags: ["Credit for Bharat", "Co-Lending", "NBFC", "Microfinance", "Alternate Scoring"]
  },
  {
    id: "why-scalable-financial-api-infrastructure-matters",
    slug: "why-scalable-financial-api-infrastructure-matters",
    title: "Why Scalable Financial API Infrastructure Matters for Modern Enterprises",
    category: "Fintech Infrastructure",
    date: "Jul 07, 2026",
    readTime: "6 min read",
    author: "Tramo Cloud Infrastructure Team",
    image: "/assets/videos/posters/video8_poster.jpg",
    accentColor: "#0284c7",
    featured: false,
    excerpt: "High-concurrency microservices, sub-50ms latency, HMAC signature validation, and multi-cloud resilience engineered for Tier-1 institutions.",
    keyTakeaways: [
      "Modern financial middleware must handle thousands of concurrent transactions during peak morning and festival hours.",
      "Stateless microservices architecture across AWS, Azure, and GCP ensures zero single point of failure.",
      "Comprehensive developer sandboxes with mock data generators reduce enterprise integration timelines from months to days.",
      "Real-time webhook architectures replace inefficient polling with event-driven transaction state synchronization."
    ],
    content: `
### The Demands of Mission-Critical Banking
Financial technology systems operate under zero-tolerance operational constraints. A 10-second latency spike or a dropped API request during a high-volume Diwali festival rush directly impacts merchant livelihoods, customer trust, and regulatory compliance.

Engineering scalable financial infrastructure requires decoupling core transaction processors from peripheral services through asynchronous, event-driven microservices.

### Architectural Pillars of the Tramo API Stack
1. **Sub-50ms Gateway Response Times**: Lightweight Go and Node.js microservices deployed at edge nodes close to major Indian banking data centers.
2. **Cryptographic Payload Integrity**: Every payload is signed with HMAC-SHA256 signatures, ensuring end-to-end tamper-evidence between enterprise servers and Tramo's switch.
3. **Multi-Cloud Disaster Recovery**: Continuous replication across active-active cloud clusters spanning AWS Mumbai and GCP Delhi prevents localized datacenter outages.

### Developer Experience as a Core Competency
Integrating banking rails should not require wading through hundreds of pages of outdated PDF specifications. Tramo provides interactive developer sandboxes, standardized JSON schemas, SDKs across modern frameworks, and live mock servers to enable engineering teams to ship production integrations in days.
    `,
    tags: ["Fintech Infrastructure", "API Architecture", "Cloud Resilience", "DevOps", "Security"]
  },
  {
    id: "from-isolated-transactions-to-interconnected-financial-ecosystems",
    slug: "from-isolated-transactions-to-interconnected-financial-ecosystems",
    title: "From Isolated Transactions to Interconnected Financial Ecosystems",
    category: "Fintech",
    date: "Jun 29, 2026",
    readTime: "6 min read",
    author: "Tramo Strategy & Research",
    image: "/assets/videos/posters/video2_poster.jpg",
    accentColor: "#4f46e5",
    featured: false,
    excerpt: "Why the future of Indian fintech is moving beyond fragmented payment silos toward unified platforms combining transfers, bills, lending, and corporate gifting.",
    keyTakeaways: [
      "Point solutions that only process single transaction types face rapid margin compression.",
      "Unified financial ecosystems capture multi-dimensional customer relationships across payments, utility bills, and credit.",
      "Interoperable APIs allow enterprises to offer full-lifecycle financial products without managing separate vendor contracts.",
      "Consolidated data intelligence enables personalized financial recommendations and superior risk modeling."
    ],
    content: `
### The Era of Point Solutions Is Ending
In the early days of Indian fintech, startups succeeded by specializing in single, isolated verticals: a standalone recharge app, a dedicated remittance portal, or a specialized bill payment gateway.

However, as transaction fees compress and customer acquisition costs rise, single-purpose point solutions struggle with unit economics. The future belongs to **interconnected financial ecosystems**.

### The Value of a Unified Financial Stack
When an enterprise connects to a unified platform like Tramo, they unlock compounded synergies:
- **Single Vendor Relationship**: 1 SLA, 1 integration, and 1 consolidated GST invoice across AePS, DMT, BBPS, recharges, travel ticketing, and corporate gifting.
- **Unified Risk & Fraud Engine**: Cross-product transaction telemetry detects suspicious activity and synthetic identity patterns across channels.
- **Seamless Customer Journeys**: A merchant accepting utility bill payments can seamlessly qualify for working capital credit based on verified footfall.

### Building India's Financial Operating System
By interweaving payments, credit servicing, and enterprise rewards into a singular platform, Tramo is constructing the definitive financial operating system for Bharat.
    `,
    tags: ["Fintech", "Financial Ecosystem", "Platform Strategy", "Digital Finance"]
  },
  {
    id: "tramo-2030-building-the-financial-infrastructure-of-tomorrow",
    slug: "tramo-2030-building-the-financial-infrastructure-of-tomorrow",
    title: "Tramo Roadmap 2030: Building the Financial Infrastructure of Tomorrow",
    category: "Tramo Insights",
    date: "Jun 20, 2026",
    readTime: "9 min read",
    author: "Executive Leadership Team",
    image: "/assets/social/tramo-presentation-cover-dark-1920x1080.png",
    accentColor: "#dc2626",
    featured: false,
    excerpt: "A strategic overview of Tramo's vision to power 10,000+ TPS, onboard 5 Lakh+ village banking correspondents, and build India's definitive last-mile fintech grid.",
    keyTakeaways: [
      "Roadmap 2030 targets scaling Tramo's active merchant presence to 5 Lakh+ retail touchpoints across every PIN code in India.",
      "Expanding high-throughput switching capacity to support 10,000+ transactions per second (TPS).",
      "Accelerating bank and NBFC co-lending partnerships to deploy ₹5,000 Cr+ in micro-credit to underserved micro-merchants.",
      "Deepening offline and digital corporate gifting rails across 500+ institutional brands."
    ],
    content: `
### A Long-Term Vision for Bharat's Economic Grid
Since our inception in 2018, Tramo Technolab has pursued a singular mission: eliminating the geographic, technological, and bureaucratic barriers separating millions of hardworking Indian citizens from formal financial sovereignty.

As we look toward 2030, the convergence of high-speed 5G connectivity, biometric identity rails, and open banking creates an unprecedented opportunity to complete the last mile.

### Four Strategic Pillars of Roadmap 2030
1. **Hyper-Local Distribution Expansion**: Expanding from our current footprint of 1 Lakh+ merchants to over 5 Lakh active retail points, ensuring a banking touchpoint exists within a 5-minute walk of every citizen in Tier 2 to Tier 6 India.
2. **Next-Gen Switching Infrastructure**: Upgrading our cloud architecture to process over 10,000 transactions per second with sub-1.2s round-trip latencies and 99.99% availability.
3. **Institutional Co-Lending Scale**: Partnering with leading commercial banks and NBFCs to deploy ₹5,000 Cr+ in structured credit to verified micro-entrepreneurs and seasonal workers.
4. **Corporate Gifting & Enterprise Solutions**: Connecting 500+ enterprise clients to our universal 200+ brand gifting mesh with instant digital dispatch and offline rural redemption.

### Building with Purpose
Technology is only as meaningful as the human prosperity it enables. Tramo remains committed to engineering robust, compliant, and accessible financial infrastructure that empowers every merchant, worker, and family across India.
    `,
    tags: ["Tramo Insights", "Roadmap 2030", "Fintech Vision", "Financial Inclusion", "Leadership"]
  }
];

export const blogCategories = [
  "All",
  "Payments",
  "Financial Inclusion",
  "BBPS",
  "Digital Payments",
  "Credit",
  "Fintech Infrastructure",
  "Merchant Solutions",
  "Fintech",
  "Tramo Insights"
];
