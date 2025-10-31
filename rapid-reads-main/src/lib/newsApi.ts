// GNews API Configuration
// Get your free API key from: https://gnews.io/
const API_KEY = "YOUR_GNEWS_API_KEY_HERE"; // Replace with your actual API key
const BASE_URL = "https://gnews.io/api/v4";

export interface NewsArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

export interface NewsResponse {
  totalArticles: number;
  articles: NewsArticle[];
}

// Mock data for demonstration (used when API key is not configured or API fails)
const mockNewsData: Record<string, NewsArticle[]> = {
  general: [
    {
      title: "Global Climate Summit Reaches Historic Agreement on Carbon Emissions",
      description: "World leaders have agreed to implement stricter carbon emission standards in a landmark climate deal that aims to limit global warming to 1.5 degrees Celsius.",
      content: "In a historic move, representatives from 195 countries have signed a comprehensive agreement...",
      url: "https://example.com/climate-summit",
      image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: { name: "Global News Network", url: "https://example.com" }
    },
    {
      title: "New Archaeological Discovery Reveals Ancient Civilization",
      description: "Archaeologists have uncovered remnants of a previously unknown ancient civilization dating back 5,000 years in South America.",
      content: "The discovery includes well-preserved pottery, tools, and structures...",
      url: "https://example.com/archaeology",
      image: "https://images.unsplash.com/photo-1513569536159-91a7d2f8e18e?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      source: { name: "Science Today", url: "https://example.com" }
    },
    {
      title: "International Space Station Welcomes New Crew of Astronauts",
      description: "A diverse team of astronauts from five countries has successfully docked at the ISS for a six-month research mission.",
      content: "The crew will conduct over 200 experiments in various fields...",
      url: "https://example.com/space-mission",
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      source: { name: "Space News Daily", url: "https://example.com" }
    },
    {
      title: "Major Breakthrough in Renewable Energy Storage Technology",
      description: "Scientists develop new battery technology that can store renewable energy for months, revolutionizing the clean energy sector.",
      content: "The breakthrough could solve one of the biggest challenges in renewable energy...",
      url: "https://example.com/energy-breakthrough",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      source: { name: "Tech & Energy Review", url: "https://example.com" }
    },
    {
      title: "UNESCO Adds 15 New World Heritage Sites to Protected List",
      description: "The United Nations cultural agency has designated 15 new locations as World Heritage Sites, including historic cities and natural wonders.",
      content: "These sites represent outstanding universal value and will receive international protection...",
      url: "https://example.com/unesco-sites",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
      source: { name: "World Heritage Times", url: "https://example.com" }
    },
    {
      title: "Global Health Initiative Launches Campaign to Combat Preventable Diseases",
      description: "A new worldwide health program aims to provide vaccines and medical care to underserved communities across 50 countries.",
      content: "The initiative has secured funding from multiple international organizations...",
      url: "https://example.com/health-initiative",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      source: { name: "Global Health Monitor", url: "https://example.com" }
    },
    {
      title: "Education Reform Transforms Schools with Technology Integration",
      description: "New curriculum standards embrace digital learning tools and personalized education approaches for modern students.",
      content: "Schools worldwide are adopting innovative teaching methods...",
      url: "https://example.com/education-reform",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
      source: { name: "Education Weekly", url: "https://example.com" }
    },
    {
      title: "Wildlife Conservation Efforts Show Remarkable Species Recovery",
      description: "Endangered species populations rebound thanks to dedicated conservation programs and habitat restoration.",
      content: "Conservation success stories demonstrate the effectiveness of protection measures...",
      url: "https://example.com/wildlife-conservation",
      image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
      source: { name: "Wildlife Protection News", url: "https://example.com" }
    },
    {
      title: "International Trade Agreement Opens New Markets",
      description: "Historic trade deal between major economies promises economic growth and reduced tariffs.",
      content: "The agreement covers multiple sectors and represents years of negotiation...",
      url: "https://example.com/trade-agreement",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 42 * 60 * 60 * 1000).toISOString(),
      source: { name: "Global Trade Monitor", url: "https://example.com" }
    },
    {
      title: "Urban Planning Revolution Creates Green Smart Cities",
      description: "Cities worldwide implement sustainable design principles combining nature with advanced technology.",
      content: "The new urban development model prioritizes environmental sustainability...",
      url: "https://example.com/smart-cities",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      source: { name: "Urban Development Today", url: "https://example.com" }
    }
  ],
  technology: [
    {
      title: "AI Revolution: New Model Surpasses Human Performance in Complex Tasks",
      description: "Researchers unveil advanced artificial intelligence system that demonstrates unprecedented problem-solving capabilities across multiple domains.",
      content: "The breakthrough AI model shows remarkable abilities in reasoning, creativity, and task completion...",
      url: "https://example.com/ai-breakthrough",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      source: { name: "Tech Innovation Daily", url: "https://example.com" }
    },
    {
      title: "Quantum Computing Achieves Major Milestone in Error Correction",
      description: "Scientists develop new quantum error correction technique that brings practical quantum computers closer to reality.",
      content: "This advancement addresses one of the biggest obstacles in quantum computing...",
      url: "https://example.com/quantum-computing",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      source: { name: "Quantum Tech Review", url: "https://example.com" }
    },
    {
      title: "5G Network Expansion Reaches Remote Rural Communities",
      description: "Telecommunications companies complete infrastructure projects bringing high-speed internet to previously underserved areas.",
      content: "The expansion will provide reliable connectivity to millions of rural residents...",
      url: "https://example.com/5g-expansion",
      image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      source: { name: "Network Technology News", url: "https://example.com" }
    },
    {
      title: "Breakthrough in Neuromorphic Computing Mimics Human Brain",
      description: "Engineers create chip architecture that processes information like biological neurons, promising dramatic efficiency improvements.",
      content: "The neuromorphic chip consumes 100 times less power than traditional processors...",
      url: "https://example.com/neuromorphic-computing",
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
      source: { name: "Computer Architecture Weekly", url: "https://example.com" }
    },
    {
      title: "Augmented Reality Glasses Enter Consumer Market",
      description: "Major tech company releases affordable AR glasses with all-day battery life and seamless smartphone integration.",
      content: "The lightweight glasses overlay digital information onto the real world...",
      url: "https://example.com/ar-glasses",
      image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 15 * 60 * 60 * 1000).toISOString(),
      source: { name: "Gadget Review Central", url: "https://example.com" }
    },
    {
      title: "Cybersecurity Firms Unite to Combat Global Ransomware Threat",
      description: "Leading security companies form alliance to share threat intelligence and develop unified defense strategies.",
      content: "The coalition aims to protect critical infrastructure from sophisticated cyberattacks...",
      url: "https://example.com/cybersecurity-alliance",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
      source: { name: "Security Tech Today", url: "https://example.com" }
    },
    {
      title: "Blockchain Technology Transforms Supply Chain Management",
      description: "Major retailers adopt blockchain for transparent tracking from manufacturer to consumer.",
      content: "The technology ensures authenticity and reduces counterfeit products...",
      url: "https://example.com/blockchain-supply",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
      source: { name: "Blockchain News Weekly", url: "https://example.com" }
    },
    {
      title: "Edge Computing Brings Processing Power Closer to Users",
      description: "New infrastructure approach reduces latency by processing data near the source rather than in distant data centers.",
      content: "Edge computing enables real-time applications like autonomous vehicles...",
      url: "https://example.com/edge-computing",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 28 * 60 * 60 * 1000).toISOString(),
      source: { name: "Computing Infrastructure Journal", url: "https://example.com" }
    },
    {
      title: "Voice AI Assistants Achieve Human-Level Conversation",
      description: "Next-generation virtual assistants understand context and emotion in natural conversations.",
      content: "The breakthrough makes voice interfaces more intuitive and helpful...",
      url: "https://example.com/voice-ai",
      image: "https://images.unsplash.com/photo-1589254065909-b7086229d08c?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 32 * 60 * 60 * 1000).toISOString(),
      source: { name: "AI Voice Technology", url: "https://example.com" }
    }
  ],
  business: [
    {
      title: "Tech Giant Announces $10 Billion Investment in Green Energy",
      description: "Leading technology company commits to powering all operations with 100% renewable energy by 2025 through massive infrastructure investment.",
      content: "The investment includes solar farms, wind turbines, and energy storage facilities...",
      url: "https://example.com/green-investment",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: { name: "Business Insider Pro", url: "https://example.com" }
    },
    {
      title: "Global Supply Chain Sees Major Improvements in Efficiency",
      description: "New logistics technologies and streamlined processes reduce shipping times and costs across international trade routes.",
      content: "Advanced tracking systems and AI optimization have revolutionized cargo management...",
      url: "https://example.com/supply-chain",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      source: { name: "Trade & Commerce Weekly", url: "https://example.com" }
    },
    {
      title: "Startup Raises Record $500M in Series A Funding Round",
      description: "Innovative fintech company secures largest Series A investment in history, valuing the company at $3 billion.",
      content: "The funding will support global expansion and product development...",
      url: "https://example.com/startup-funding",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
      source: { name: "Venture Capital Daily", url: "https://example.com" }
    },
    {
      title: "Major Retailer Adopts Fully Automated Distribution Centers",
      description: "National retail chain implements robotics and AI throughout warehouse network, transforming order fulfillment process.",
      content: "The automation is expected to triple processing capacity while reducing costs...",
      url: "https://example.com/retail-automation",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 11 * 60 * 60 * 1000).toISOString(),
      source: { name: "Retail Industry Report", url: "https://example.com" }
    },
    {
      title: "Cryptocurrency Market Reaches New Regulatory Framework Agreement",
      description: "International financial authorities establish comprehensive guidelines for digital asset trading and custody.",
      content: "The regulations aim to protect investors while fostering innovation...",
      url: "https://example.com/crypto-regulations",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
      source: { name: "Financial Markets Monitor", url: "https://example.com" }
    },
    {
      title: "Remote Work Trend Reshapes Commercial Real Estate Market",
      description: "Companies downsize office spaces as hybrid work becomes permanent, leading to repurposing of urban properties.",
      content: "Developers are converting office buildings into residential and mixed-use spaces...",
      url: "https://example.com/real-estate-shift",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
      source: { name: "Real Estate Business News", url: "https://example.com" }
    },
    {
      title: "E-Commerce Giants Compete with Same-Day Delivery Networks",
      description: "Online retailers invest billions in logistics infrastructure for ultra-fast shipping capabilities.",
      content: "The competition drives innovation in warehouse automation and delivery drones...",
      url: "https://example.com/ecommerce-delivery",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
      source: { name: "E-Commerce Daily", url: "https://example.com" }
    },
    {
      title: "Sustainable Fashion Brands Gain Market Share",
      description: "Eco-friendly clothing companies grow as consumers prioritize environmental responsibility.",
      content: "The shift represents changing values among younger shoppers...",
      url: "https://example.com/sustainable-fashion",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea3c8edb?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
      source: { name: "Fashion Industry Report", url: "https://example.com" }
    },
    {
      title: "Banking Sector Embraces Digital Transformation",
      description: "Traditional banks accelerate mobile-first strategies and AI-powered customer service.",
      content: "The transformation responds to competition from fintech startups...",
      url: "https://example.com/digital-banking",
      image: "https://images.unsplash.com/photo-1556742400-b5b7045c8567?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 34 * 60 * 60 * 1000).toISOString(),
      source: { name: "Banking Technology News", url: "https://example.com" }
    }
  ],
  sports: [
    {
      title: "Underdog Team Wins Championship in Stunning Upset Victory",
      description: "Against all odds, the lowest-seeded team captures the title in a thrilling finale that captivated millions of fans worldwide.",
      content: "The victory marks the franchise's first championship in 50 years...",
      url: "https://example.com/championship-upset",
      image: "https://images.unsplash.com/photo-1546608235-3310a2494cdf?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      source: { name: "Sports Central", url: "https://example.com" }
    },
    {
      title: "Olympic Committee Announces New Sports for Next Games",
      description: "Breaking, skateboarding, and surfing among disciplines added to Olympic program in effort to attract younger audiences.",
      content: "The additions reflect the evolution of competitive sports...",
      url: "https://example.com/olympic-sports",
      image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      source: { name: "Olympic News Network", url: "https://example.com" }
    },
    {
      title: "Tennis Star Breaks Grand Slam Record with Historic Win",
      description: "Legendary player secures 25th Grand Slam title, surpassing previous record in an emotional five-set match.",
      content: "The victory cements the athlete's status as one of the greatest of all time...",
      url: "https://example.com/tennis-record",
      image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      source: { name: "Tennis World Today", url: "https://example.com" }
    },
    {
      title: "New World Record Set in Marathon as Runner Breaks Two-Hour Barrier",
      description: "Elite athlete achieves what was thought impossible, completing marathon in under two hours in official race conditions.",
      content: "The performance represents years of training and sports science advancement...",
      url: "https://example.com/marathon-record",
      image: "https://images.unsplash.com/photo-1532444458054-01a7dd3e9fca?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 13 * 60 * 60 * 1000).toISOString(),
      source: { name: "Athletics Weekly", url: "https://example.com" }
    },
    {
      title: "Soccer Transfer Window Sees Record-Breaking Deals",
      description: "European clubs spend unprecedented amounts in summer transfer market, with multiple players moving for over $100 million.",
      content: "The transfer activity reflects the growing financial power of top leagues...",
      url: "https://example.com/soccer-transfers",
      image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 17 * 60 * 60 * 1000).toISOString(),
      source: { name: "Football Transfer News", url: "https://example.com" }
    },
    {
      title: "Esports Tournament Breaks Viewership Records",
      description: "Major gaming championship attracts over 100 million viewers, surpassing traditional sports events in digital engagement.",
      content: "The tournament featured top players from 30 countries competing for $10 million prize pool...",
      url: "https://example.com/esports-viewership",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 21 * 60 * 60 * 1000).toISOString(),
      source: { name: "Esports Daily Report", url: "https://example.com" }
    },
    {
      title: "NBA Season Opens with Thrilling Matchups",
      description: "Basketball fans celebrate the return of professional hoops with exciting games and star performances.",
      content: "Opening night featured several close games and spectacular plays...",
      url: "https://example.com/nba-season",
      image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      source: { name: "Basketball News Network", url: "https://example.com" }
    },
    {
      title: "Cycling Tour Features Dramatic Mountain Stage Victories",
      description: "Professional cyclists tackle challenging alpine routes in prestigious multi-stage race.",
      content: "The mountain stages separated contenders and produced exciting racing...",
      url: "https://example.com/cycling-tour",
      image: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 27 * 60 * 60 * 1000).toISOString(),
      source: { name: "Cycling World Magazine", url: "https://example.com" }
    },
    {
      title: "Formula 1 Introduces New Sustainability Regulations",
      description: "Racing series announces environmental initiatives including hybrid engines and biofuels.",
      content: "The changes aim to reduce motorsport's carbon footprint...",
      url: "https://example.com/f1-sustainability",
      image: "https://images.unsplash.com/photo-1547038577-077a9f0c7de1?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 31 * 60 * 60 * 1000).toISOString(),
      source: { name: "Motorsports Today", url: "https://example.com" }
    }
  ],
  health: [
    {
      title: "Revolutionary Cancer Treatment Shows 90% Success Rate in Clinical Trials",
      description: "New immunotherapy approach demonstrates unprecedented effectiveness against multiple types of cancer with minimal side effects.",
      content: "The treatment works by training the immune system to recognize and destroy cancer cells...",
      url: "https://example.com/cancer-treatment",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: { name: "Medical Breakthroughs Today", url: "https://example.com" }
    },
    {
      title: "Global Mental Health Initiative Launches Free Therapy Services",
      description: "International program provides access to mental health professionals through digital platforms in over 100 countries.",
      content: "The initiative aims to address the worldwide mental health crisis...",
      url: "https://example.com/mental-health-initiative",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      source: { name: "Global Health Network", url: "https://example.com" }
    },
    {
      title: "Breakthrough in Alzheimer's Research Offers Hope for Prevention",
      description: "Scientists identify key mechanism in brain that could be targeted to prevent or delay onset of Alzheimer's disease.",
      content: "The discovery opens new avenues for drug development and early intervention...",
      url: "https://example.com/alzheimers-research",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString(),
      source: { name: "Neuroscience Journal", url: "https://example.com" }
    },
    {
      title: "Wearable Health Devices Now Detect Early Signs of Disease",
      description: "Advanced biosensors in smartwatches can identify health issues before symptoms appear, enabling preventive care.",
      content: "The technology monitors multiple biomarkers continuously throughout the day...",
      url: "https://example.com/wearable-health",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString(),
      source: { name: "Digital Health Review", url: "https://example.com" }
    },
    {
      title: "New Vaccine Technology Promises Universal Flu Protection",
      description: "Researchers develop innovative vaccine that protects against all influenza strains, potentially ending annual flu shots.",
      content: "The universal vaccine targets parts of the virus that don't mutate...",
      url: "https://example.com/universal-flu-vaccine",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 19 * 60 * 60 * 1000).toISOString(),
      source: { name: "Vaccine Science Weekly", url: "https://example.com" }
    },
    {
      title: "Plant-Based Diet Study Shows Significant Health Benefits",
      description: "Long-term research reveals dramatic improvements in cardiovascular health and longevity among plant-based diet followers.",
      content: "The study tracked 50,000 participants over 15 years...",
      url: "https://example.com/plant-based-diet",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
      source: { name: "Nutrition & Health Today", url: "https://example.com" }
    },
    {
      title: "Telemedicine Adoption Reaches Record Levels",
      description: "Remote healthcare consultations become mainstream as patients embrace digital doctor visits.",
      content: "The shift improves access to care in rural and underserved areas...",
      url: "https://example.com/telemedicine",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 27 * 60 * 60 * 1000).toISOString(),
      source: { name: "Digital Health Network", url: "https://example.com" }
    },
    {
      title: "Sleep Research Reveals Optimal Rest Patterns",
      description: "New findings show how sleep quality affects physical and mental performance more than duration alone.",
      content: "Scientists identify key factors that determine restorative sleep...",
      url: "https://example.com/sleep-research",
      image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 31 * 60 * 60 * 1000).toISOString(),
      source: { name: "Sleep Science Journal", url: "https://example.com" }
    },
    {
      title: "Antibiotic Resistance Initiative Launches Global Action Plan",
      description: "Health organizations unite to combat growing threat of drug-resistant infections.",
      content: "The plan includes stewardship programs and new drug development...",
      url: "https://example.com/antibiotic-resistance",
      image: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 35 * 60 * 60 * 1000).toISOString(),
      source: { name: "Public Health Monitor", url: "https://example.com" }
    }
  ],
  entertainment: [
    {
      title: "Blockbuster Film Breaks Opening Weekend Box Office Records",
      description: "Highly anticipated superhero movie shatters previous records with $500 million global opening weekend earnings.",
      content: "The film's success marks a triumphant return for theatrical releases...",
      url: "https://example.com/box-office-record",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      source: { name: "Hollywood Reporter", url: "https://example.com" }
    },
    {
      title: "Streaming Service Announces 50 New Original Series",
      description: "Major platform unveils ambitious content slate featuring diverse genres and international productions for upcoming year.",
      content: "The investment in original content totals $15 billion...",
      url: "https://example.com/streaming-originals",
      image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      source: { name: "Streaming News Daily", url: "https://example.com" }
    },
    {
      title: "Music Festival Returns with Star-Studded Lineup",
      description: "Iconic annual festival announces headliners and schedule, featuring top artists across multiple genres and stages.",
      content: "The three-day event expects to draw over 200,000 attendees...",
      url: "https://example.com/music-festival",
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
      source: { name: "Music Scene Magazine", url: "https://example.com" }
    },
    {
      title: "Virtual Reality Gaming Platform Launches Immersive Experiences",
      description: "Next-generation VR system offers unprecedented realism and interaction in gaming, social, and creative applications.",
      content: "The platform features exclusive titles and cross-platform compatibility...",
      url: "https://example.com/vr-gaming",
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 15 * 60 * 60 * 1000).toISOString(),
      source: { name: "Gaming Entertainment Weekly", url: "https://example.com" }
    },
    {
      title: "Award-Winning TV Series Renewed for Three More Seasons",
      description: "Critically acclaimed drama secures multi-season renewal following record viewership and fan enthusiasm.",
      content: "The show has won 15 Emmy awards and maintains devoted global fanbase...",
      url: "https://example.com/tv-renewal",
      image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
      source: { name: "Television Critics Association", url: "https://example.com" }
    },
    {
      title: "International Art Exhibition Features AI-Generated Masterpieces",
      description: "Groundbreaking gallery showcases intersection of artificial intelligence and human creativity in contemporary art.",
      content: "The exhibition challenges traditional definitions of art and authorship...",
      url: "https://example.com/ai-art-exhibition",
      image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
      source: { name: "Contemporary Art Review", url: "https://example.com" }
    },
    {
      title: "Broadway Shows Return with Record Ticket Sales",
      description: "Theater district experiences revival as audiences flock to both classic and new productions.",
      content: "The comeback marks a triumphant return for live theater...",
      url: "https://example.com/broadway-revival",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 29 * 60 * 60 * 1000).toISOString(),
      source: { name: "Theater Weekly", url: "https://example.com" }
    },
    {
      title: "Indie Video Game Wins Major Industry Awards",
      description: "Small studio's creative masterpiece beats big-budget titles in prestigious gaming awards.",
      content: "The game's innovative mechanics and storytelling captivated players and critics...",
      url: "https://example.com/indie-game-awards",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 33 * 60 * 60 * 1000).toISOString(),
      source: { name: "Gaming Awards Network", url: "https://example.com" }
    },
    {
      title: "Celebrity Chef Opens Sustainable Restaurant Concept",
      description: "Renowned culinary artist launches dining experience focused on locally-sourced and zero-waste practices.",
      content: "The restaurant redefines fine dining with environmental consciousness...",
      url: "https://example.com/sustainable-dining",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 37 * 60 * 60 * 1000).toISOString(),
      source: { name: "Culinary Arts Magazine", url: "https://example.com" }
    }
  ],
  science: [
    {
      title: "Scientists Discover Earth-Like Planet in Habitable Zone",
      description: "Astronomers detect potentially habitable exoplanet orbiting nearby star, showing signs of water and atmosphere.",
      content: "The planet, located 40 light-years away, is within its star's habitable zone...",
      url: "https://example.com/habitable-planet",
      image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      source: { name: "Astronomy Today", url: "https://example.com" }
    },
    {
      title: "CRISPR Gene Therapy Successfully Treats Genetic Disease",
      description: "Medical breakthrough uses gene editing to cure patient of inherited disorder, marking new era in precision medicine.",
      content: "The treatment modified specific genes to correct the disease-causing mutation...",
      url: "https://example.com/gene-therapy",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
      source: { name: "Genetic Engineering News", url: "https://example.com" }
    },
    {
      title: "Deep Ocean Expedition Reveals Hundreds of Unknown Species",
      description: "Marine biologists discover thriving ecosystem in unexplored ocean trench, including bizarre creatures adapted to extreme pressure.",
      content: "The expedition deployed advanced submersibles to reach depths of 8,000 meters...",
      url: "https://example.com/ocean-discovery",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 11 * 60 * 60 * 1000).toISOString(),
      source: { name: "Marine Science Journal", url: "https://example.com" }
    },
    {
      title: "Fusion Reactor Achieves Net Energy Gain Milestone",
      description: "Experimental fusion facility produces more energy than consumed, bringing clean unlimited power closer to reality.",
      content: "The breakthrough represents decades of international collaboration and research...",
      url: "https://example.com/fusion-energy",
      image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
      source: { name: "Physics World", url: "https://example.com" }
    },
    {
      title: "Ancient DNA Analysis Rewrites Human Migration History",
      description: "Genetic research reveals previously unknown patterns of human movement and interaction across continents.",
      content: "The study analyzed DNA from thousands of ancient remains...",
      url: "https://example.com/ancient-dna",
      image: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
      source: { name: "Anthropology Quarterly", url: "https://example.com" }
    },
    {
      title: "Breakthrough Material Can Capture Carbon Directly from Air",
      description: "Scientists develop cost-effective substance that efficiently removes CO2 from atmosphere, offering climate solution.",
      content: "The material can be scaled for industrial carbon capture operations...",
      url: "https://example.com/carbon-capture",
      image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      source: { name: "Environmental Science Today", url: "https://example.com" }
    },
    {
      title: "Gravitational Wave Observatory Detects Massive Cosmic Event",
      description: "Astronomers observe collision between neutron stars, advancing understanding of universe's most extreme phenomena.",
      content: "The detection provides insights into the origins of heavy elements...",
      url: "https://example.com/gravitational-waves",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 28 * 60 * 60 * 1000).toISOString(),
      source: { name: "Astrophysics Journal", url: "https://example.com" }
    },
    {
      title: "Nanotechnology Enables Targeted Drug Delivery System",
      description: "Microscopic particles can now deliver medicine precisely to diseased cells while avoiding healthy tissue.",
      content: "The breakthrough promises more effective treatments with fewer side effects...",
      url: "https://example.com/nano-medicine",
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 32 * 60 * 60 * 1000).toISOString(),
      source: { name: "Nanotechnology Research", url: "https://example.com" }
    },
    {
      title: "Biodiversity Survey Discovers Thousands of New Species",
      description: "Global expedition catalogs previously unknown plants, insects, and microorganisms in diverse ecosystems.",
      content: "The findings highlight the importance of protecting natural habitats...",
      url: "https://example.com/biodiversity-survey",
      image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=800&h=600&fit=crop",
      publishedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
      source: { name: "Ecology and Evolution", url: "https://example.com" }
    }
  ]
};

export async function fetchNews(
  category: string = "general",
  searchQuery?: string,
  page: number = 1
): Promise<NewsResponse> {
  // Check if API key is configured
  const hasValidApiKey = API_KEY && API_KEY !== "YOUR_GNEWS_API_KEY_HERE";

  // If no valid API key or if API fails, use mock data
  if (!hasValidApiKey) {
    console.log("Using demo data - Configure API key in src/lib/newsApi.ts for live news");
    return getMockNews(category, searchQuery, page);
  }

  try {
    let url = `${BASE_URL}/top-headlines?lang=en&max=10&page=${page}&apikey=${API_KEY}`;

    if (searchQuery) {
      url = `${BASE_URL}/search?q=${encodeURIComponent(searchQuery)}&lang=en&max=10&page=${page}&apikey=${API_KEY}`;
    } else if (category && category !== "general") {
      url += `&topic=${category}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      console.warn("API request failed, using demo data");
      return getMockNews(category, searchQuery, page);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn("Error fetching news, using demo data:", error);
    return getMockNews(category, searchQuery, page);
  }
}

function getMockNews(
  category: string = "general",
  searchQuery?: string,
  page: number = 1
): NewsResponse {
  let articles = mockNewsData[category] || mockNewsData.general;

  // If there's a search query, filter articles
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    articles = Object.values(mockNewsData)
      .flat()
      .filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.description.toLowerCase().includes(query)
      );
  }

  // Simulate pagination
  const startIndex = (page - 1) * 10;
  const endIndex = startIndex + 10;
  const paginatedArticles = articles.slice(startIndex, endIndex);

  return {
    totalArticles: articles.length,
    articles: paginatedArticles,
  };
}
