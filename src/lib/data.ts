export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Features' },
  { href: '#collections', label: 'Markets' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#events', label: 'Live' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export const collections = [
  {
    id: "geopolitics",
    title: "Geopolitics",
    description: "Trade on election results, policy shifts, international treaties, and geopolitical stability.",
  },
  {
    id: "macroeconomics",
    title: "Macroeconomics",
    description: "Forecast inflation rates, GDP growth, central bank decisions, and commodity prices.",
  },
  {
    id: "technology",
    title: "Technology",
    description: "Predict AI advancement milestones, product launches, and technological breakthroughs.",
  },
  {
    id: "science-and-nature",
    title: "Science & Nature",
    description: "Trade on climate targets, scientific discoveries, and significant natural events.",
  },
];

export const pricingTiers = [
  {
    name: 'Scout',
    price: 'Free',
    priceDetails: 'plus standard fees',
    features: [
      'Access to all public markets', 
      'Standard exchange trading fees', 
      'Essential charting tools & real-time data', 
      'Community forum access',
      'Up to 100 API calls/day (data only)'
    ],
    cta: 'Start Trading for Free',
  },
  {
    name: 'Trader Pro',
    price: '$99/mo',
    priceDetails: 'plus reduced fees',
    features: [
      '50% reduction on all trading fees', 
      'Full advanced charting suite with technical indicators', 
      'Real-time WebSocket & REST API (2,000 calls/day)',
      'Advanced order types (TWAP, VWAP)',
      'Priority email & chat support',
    ],
    cta: 'Start Your Pro Trial',
    popular: true,
  },
  {
    name: 'Institutional',
    price: 'Custom',
    priceDetails: 'for high-volume firms',
    features: [
      'Bespoke fee structures & volume rebates', 
      'High-throughput, low-latency API access',
      'Co-location and dedicated server options',
      'Dedicated technical account manager & 24/7 support',
      'Custom analytics, reporting, and market creation',
    ],
    cta: 'Contact Institutional Sales',
  },
];

export const testimonials = [
  {
    quote: "The macro-economic data generated here is indispensable. It provides a real-time sentiment signal that often leads traditional indicators. The API is first-class.",
    name: "Dr. Evelyn Reed",
    title: "Chief Economist, Meridian Analytics",
  },
  {
    quote: "As a systematic trader, Event Horizon's low-latency API and fee structure allow us to deploy complex hedging strategies against our equity portfolio. It's an essential tool for risk management.",
    name: "Julian Chen",
    title: "Quantitative Trader, Vertex Quantitative",
  },
  {
    quote: "We integrate their odds into our election night coverage. The data is more dynamic and often more accurate than traditional polling. Our audience trusts the real-money signal.",
    name: "Samantha Carter",
    title: "Head of Data Journalism, Chronicle News",
  },
  {
    quote: "The regulatory clarity of a CFTC-DCM is non-negotiable for our fund. Event Horizon provides the compliance and security we need to participate in this asset class.",
    name: "Thomas Sterling",
    title: "COO, Stellar Asset Management",
  }
];


export const faqItems = [
    {
      question: "How does contract pricing translate to probability?",
      answer: "The price of a contract is a direct, real-time representation of the market's estimated probability. A contract trading at $0.72 implies a 72% probability of the event occurring. This price is not set by us; it's discovered by the collective buying and selling of traders."
    },
    {
      question: "What are the benefits of CFTC regulation?",
      answer: "Our status as a CFTC-regulated Designated Contract Market (DCM) provides critical protections. It mandates segregation of customer funds, fair and orderly market operations, robust cybersecurity standards, and continuous surveillance against manipulation, ensuring the highest level of market integrity."
    },
    {
      question: "What is the contract resolution process?",
      answer: "Each market has a specific, objective resolution source defined at its creation (e.g., a specific government data release or a reputable news agency report). Once the outcome is confirmed by this source, contracts for a 'YES' outcome settle at $1.00 and 'NO' at $0.00. Your account is then credited or debited based on your positions."
    },
    {
      question: "How do you ensure market liquidity?",
      answer: "Liquidity is fostered through a combination of factors: partnerships with professional market-making firms who are obligated to provide two-sided quotes, a competitive fee structure that encourages high-volume trading, and the creation of markets with broad appeal to attract a diverse set of participants."
    },
    {
        question: "Can I propose a new market?",
        answer: "Yes. While we curate most markets, we have a formal process for users, particularly on our professional tiers, to submit proposals for new markets. Proposals must meet specific criteria for objectivity, public interest, and verifiability to be considered for listing."
    }
];

export const events = [
  { name: "Will the US CPI (YoY) for next month be above 3.5%?", category: "Macroeconomics", price: "$0.48", marketCap: "$4.3M" },
  { name: "Will the Conservative Party win the most seats in the next UK General Election?", category: "Geopolitics", price: "$0.22", marketCap: "$2.1M" },
  { name: "Will OpenAI announce a model explicitly named 'GPT-5' by Dec 31, 2024?", category: "Technology", price: "$0.71", marketCap: "$1.9M" },
  { name: "Will global CO2 concentration exceed 430 ppm by end of year?", category: "Science & Nature", price: "$0.85", marketCap: "$950K" },
  { name: "Will the US Federal Reserve cut the Fed Funds Rate at their next meeting?", category: "Macroeconomics", price: "$0.15", marketCap: "$3.5M" },
];

export const careers = [
    { title: "Senior Rust Engineer (Matching Engine)", location: "Remote", department: "Core Engineering", description: "Architect and optimize our core trading system for microsecond-level latency and extreme reliability. Expertise in Rust, distributed systems, and financial protocols is paramount." },
    { title: "Compliance Officer, Market Surveillance", location: "New York / Washington D.C.", department: "Legal & Compliance", description: "Lead our real-time market surveillance program to ensure compliance with CFTC regulations. You will design algorithms to detect and deter manipulative trading patterns." },
    { title: "Quantitative Researcher, New Markets", location: "Remote", department: "Data Science", description: "Apply statistical analysis and machine learning to identify and structure new, high-impact prediction markets. A background in econometrics or social sciences is a plus." },
    { title: "DevOps Engineer (Kubernetes, AWS)", location: "Remote", department: "Infrastructure", description: "Automate, scale, and secure our cloud-native infrastructure. Deep experience with Kubernetes, Terraform, and AWS is required to maintain our high-availability trading environment." },
];
