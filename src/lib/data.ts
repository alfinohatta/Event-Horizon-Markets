export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#collections', label: 'Collections' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#partners', label: 'Partners' },
  { href: '#events', label: 'Events' },
  { href: '#faq', label: 'FAQ' },
  { href: '#careers', label: 'Careers' },
  { href: '#contact', label: 'Contact' },
];

export const collections = [
  {
    id: "politics",
    title: "Geopolitical Events",
    description: "Trade on election outcomes, legislative changes, and international relations.",
  },
  {
    id: "finance",
    title: "Financial Markets",
    description: "Predict central bank policies, market index movements, and corporate earnings.",
  },
  {
    id: "science",
    title: "Science & Tech",
    description: "Forecast breakthroughs in AI, space exploration, and biotechnology.",
  },
  {
    id: "environment",
    title: "Climate & Weather",
    description: "Trade on contracts related to carbon emissions targets and extreme weather events.",
  },
];

export const pricingTiers = [
  {
    name: 'Scout',
    price: 'Free',
    features: [
      'Access to all public markets', 
      'Standard exchange fees', 
      'Essential charting tools', 
      'Community forum support'
    ],
    cta: 'Start Trading',
  },
  {
    name: 'Trader',
    price: '$49/mo',
    features: [
      '20% reduction on trading fees', 
      'Full advanced charting suite', 
      'Real-time market data API (rate-limited)', 
      'Priority email support'
    ],
    cta: 'Upgrade to Trader',
    popular: true,
  },
  {
    name: 'Institutional',
    price: 'Contact Us',
    features: [
      'Custom fee structures', 
      'High-throughput, low-latency API access', 
      'Dedicated technical account manager', 
      'Bespoke analytics and reporting'
    ],
    cta: 'Contact Sales',
  },
];

export const testimonials = [
  {
    quote: "This is the sharpest way to hedge portfolio risk against real-world events. The regulatory oversight provides the confidence we need.",
    name: "Elena Rodriguez",
    title: "Portfolio Manager, Nova Capital",
  },
  {
    quote: "As a data scientist, I find the historical market data invaluable. It's a clean, unique dataset for modeling human belief dynamics.",
    name: "Ben Carter",
    title: "Data Scientist",
  },
  {
    quote: "Forget polls. Event Horizon is my go-to for understanding the real probabilities in politics. The price is the most honest signal.",
    name: "Aisha Khan",
    title: "Political Strategist",
  },
  {
    quote: "The API is robust and well-documented. We were able to integrate their real-time odds into our news dashboards in less than a day.",
    name: "Marcus Cole",
    title: "Lead Engineer, Insight Media",
  }
];


export const faqItems = [
    {
      question: "How is the price of a contract determined?",
      answer: "The price of a contract, ranging from $0.01 to $0.99, is determined by market supply and demand. It represents the market's collective, real-time probability estimate of an event's outcome. A contract trading at $0.65, for example, implies a 65% chance of the event occurring."
    },
    {
      question: "What does CFTC regulation mean for me?",
      answer: "As a CFTC-regulated Designated Contract Market (DCM), we operate under strict US federal oversight. This ensures fair market operation, protection of customer funds, and comprehensive trade surveillance to maintain integrity. You can trade with confidence, knowing you are on a regulated and secure platform."
    },
    {
      question: "What is 'open interest'?",
      answer: "Open interest represents the total number of outstanding, unsettled contracts in a market. It is a measure of the market's size and liquidity. Higher open interest indicates more capital and a greater number of participants, which typically leads to more stable and reliable prices."
    },
    {
      question: "Can I use an API to trade?",
      answer: "Yes. Our Pro and Institutional plans offer API access for both market data and automated trading. Our well-documented REST and WebSocket APIs allow you to build sophisticated trading models and execute strategies at high speed."
    },
    {
        question: "What happens when a contract resolves?",
        answer: "When the outcome of the event is determined, the contract 'resolves'. If the event occurred, the contract settles at $1.00. If it did not, it settles at $0.00. Your account is then credited or debited based on the price at which you bought or sold your positions."
    }
];

export const events = [
  { name: "Will the Fed change the target federal funds rate in its next meeting?", category: "Finance", volume: "$2.1M", interest: "31.2K" },
  { name: "Will the next UK General Election be held before the end of the year?", category: "Geopolitics", volume: "$950K", interest: "15.5K" },
  { name: "Will SpaceX launch Starship for a crewed Mars mission by 2030?", category: "Science & Tech", volume: "$780K", interest: "28.9K" },
  { name: "Will global average temperature anomaly exceed 1.5°C for a full calendar year?", category: "Climate", volume: "$450K", interest: "8.1K" },
  { name: "Will a new AI model surpass GPT-4 on the MMLU benchmark this quarter?", category: "Science & Tech", volume: "$320K", interest: "11.7K" },
];

export const careers = [
    { title: "Senior Quant Developer (HFT)", location: "Chicago, IL / Remote", department: "Engineering", description: "Design and implement high-frequency trading strategies on our low-latency matching engine. Requires deep experience in C++, Python, and market microstructure." },
    { title: "Market Operations Analyst", location: "New York, NY", department: "Operations", description: "Monitor market health, manage contract resolution, and ensure regulatory compliance. A sharp eye for detail and a passion for market integrity are essential." },
    { title: "Data Scientist, Market Intelligence", location: "Remote", department: "Data Science", description: "Analyze unique trading data to uncover behavioral patterns and market signals. Develop models to forecast liquidity and inform new market creation." },
    { title: "Lead Product Manager, API & Data", location: "Remote", department: "Product", description: "Own the roadmap and strategy for our core data products and trading APIs. Engage with our most sophisticated users to build best-in-class tools." },
];
