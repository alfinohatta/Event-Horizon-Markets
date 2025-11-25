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
    title: "Political Races",
    description: "Trade on the outcomes of elections, policy decisions, and political appointments.",
  },
  {
    id: "sports",
    title: "Sporting Events",
    description: "Predict the winners of major tournaments, matches, and championships across all sports.",
  },
  {
    id: "economics",
    title: "Economic Indicators",
    description: "Trade on key economic data releases like inflation rates, GDP growth, and employment figures.",
  },
  {
    id: "weather",
    title: "Weather Patterns",
    description: "Forecast and trade on temperature, rainfall, and other climate-related events.",
  },
];

export const pricingTiers = [
  {
    name: 'Basic',
    price: 'Free',
    features: ['Access to all markets', 'Standard trading fees', 'Basic analysis tools', 'Community support'],
    cta: 'Start Trading',
  },
  {
    name: 'Pro',
    price: '$29/mo',
    features: ['Lower trading fees', 'Advanced charting', 'Priority support'],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Institutional',
    price: 'Contact Us',
    features: ['Lowest trading fees', 'API access', 'Dedicated account manager', 'Bespoke analytics'],
    cta: 'Contact Sales',
  },
];

export const testimonials = [
  {
    quote: "Event Horizon Markets has revolutionized how I engage with current events. The tools are fantastic.",
    name: "Jane Doe",
    title: "Financial Analyst",
  },
  {
    quote: "The platform is incredibly user-friendly and responsive. I can place trades seamlessly from my desktop or phone.",
    name: "John Smith",
    title: "Tech Enthusiast",
  },
  {
    quote: "A fantastic way to test my predictions and earn from my insights. The range of markets is impressive.",
    name: "Alex Ray",
    title: "Professional Trader",
  },
];


export const faqItems = [
    {
      question: "What is an event contract?",
      answer: "An event contract is a financial instrument that lets you trade on the outcome of a real-world event. It resolves to $1 if the event happens and $0 if it doesn't. The price of the contract reflects the market's perceived probability of the event occurring."
    },
    {
      question: "Is Event Horizon Markets regulated?",
      answer: "Yes, Event Horizon Markets is a Commodity Futures Trading Commission (CFTC) regulated Designated Contract Market (DCM). All trades are secured and monitored to ensure market integrity."
    },
    {
      question: "How do I start trading?",
      answer: "Simply sign up for a free account, deposit funds, and browse our available markets. You can buy or sell contracts based on your predictions. When the event concludes, your contract will settle."
    },
    {
      question: "What are the fees?",
      answer: "We charge a small, transparent fee on your potential profit when you close a position. There are no fees for depositing or withdrawing funds. Pro and Institutional tiers offer reduced fees."
    },
    {
        question: "What kind of analysis tools are available?",
        answer: "We provide a range of tools including advanced charting, historical data access, and market sentiment indicators to help inform your trading decisions. These are not financial advice."
    }
];

export const events = [
  { name: "US Presidential Election Outcome", category: "Politics", volume: "1.2M", interest: "25.3K" },
  { name: "Fed Interest Rate Decision", category: "Economics", volume: "850K", interest: "18.1K" },
  { name: "Super Bowl Winner", category: "Sports", volume: "780K", interest: "35.8K" },
  { name: "Monthly CPI Inflation Rate", category: "Economics", volume: "620K", interest: "12.5K" },
  { name: "Rainfall in the Amazon Basin this quarter", category: "Weather", volume: "150K", interest: "3.2K" },
];

export const careers = [
    { title: "Senior Backend Engineer", location: "Remote", department: "Engineering" },
    { title: "Product Marketing Manager", location: "New York, NY", department: "Marketing" },
    { title: "Quantitative Analyst", location: "Chicago, IL", department: "Data Science" },
    { title: "Compliance Officer", location: "Washington, D.C.", department: "Legal" },
];
