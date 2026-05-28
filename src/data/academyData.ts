export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonData {
  id: string;
  title: string;
  shortName: string;
  color: string; // Tailwind background gradient / border classes
  textColor: string;
  purpose: string;
  coreQuestions: string[];
  examples: { company: string; description: string }[];
  pitfalls: string[];
  connections: string; // Dynamic markdown string explaining relationships
  quizzes: QuizQuestion[];
}

export const ACADEMY_LESSONS: LessonData[] = [
  {
    id: "cs",
    title: "1. Customer Segments",
    shortName: "Customer Segments",
    color: "from-rose-500 to-pink-600 border-rose-500",
    textColor: "text-rose-500",
    purpose: "The Customer Segments block defines the different groups of people or organizations an enterprise aims to reach and serve. Customers are the heart of any business model; without profitable customers, no company can survive for long.",
    coreQuestions: [
      "For whom are we creating value?",
      "Who are our most important customers?",
      "Are we targeting a mass market, a niche market, a segmented market, a diversified market, or a multi-sided market?"
    ],
    examples: [
      { company: "Airbnb", description: "Operates a multi-sided market targeting two distinct segments: property hosts who want extra income, and travelers seeking homelike, affordable lodging." },
      { company: "Tesla", description: "Began by targeting a niche market of affluent, tech-forward early adopters willing to pay a premium, later expanding to broader premium car buyers." }
    ],
    pitfalls: [
      "Defining the customer segment too broadly (e.g. 'Everyone is our customer!'). This dilutes marketing efforts and features.",
      "Conflating users and buyers. In multi-sided markets, the person using the service might not be the one paying for it (e.g., search engines target searchers, but advertisers pay).",
      "Failing to validate that the segment actually has the problem you are trying to solve."
    ],
    connections: "Customer Segments are closely tied to **Value Propositions** (creating tailored value for them), **Channels** (how you reach them), and **Customer Relationships** (how you interact with them). They directly dictate your **Revenue Streams** (what and how they are willing to pay).",
    quizzes: [
      {
        question: "Which of the following is a classic example of a 'Multi-sided Platform' customer segment?",
        options: [
          "A boutique bakery selling organic bread to local residents",
          "An online marketplace connecting independent crafters with art buyers",
          "A software company selling enterprise accounting systems to firms",
          "A luxury watchmaker catering to high-net-worth collectors"
        ],
        correctIndex: 1,
        explanation: "Multi-sided platforms require two or more distinct, interdependent customer segments (e.g., crafters AND buyers) to create value. The platform must attract and serve both segments simultaneously to succeed."
      },
      {
        question: "What is the primary danger of declaring 'everyone' as your customer segment?",
        options: [
          "You will run out of server space to store their information",
          "You cannot set a single high price for all products",
          "Your marketing and product message becomes too generic and fails to resonate with anyone specifically",
          "It forces you to establish partnerships too quickly"
        ],
        correctIndex: 2,
        explanation: "If you try to satisfy everyone, your product will lack focus, and your marketing will be too broad to grab anyone's attention. Niche or segmented focus helps establish initial product-market fit."
      },
      {
        question: "If a search engine provides free search to users but charges advertisers for sponsored ads, how many primary customer segments does it have?",
        options: [
          "Zero, since users don't pay anything",
          "One, because only the paying advertisers count as a customer segment",
          "Two, because it must attract search users to make the platform valuable to advertisers",
          "Three, including the technology partners"
        ],
        correctIndex: 2,
        explanation: "It has two segments: search users and advertisers. This is a multi-sided market. Even though one segment is free, they are essential because advertisers won't pay if there are no searchers to display ads to."
      }
    ]
  },
  {
    id: "vp",
    title: "2. Value Propositions",
    shortName: "Value Propositions",
    color: "from-indigo-500 to-purple-600 border-indigo-500",
    textColor: "text-indigo-500",
    purpose: "The Value Propositions block describes the bundle of products and services that create value for a specific Customer Segment. It is the reason why customers turn to one company over another; it solves a customer problem or satisfies a customer need.",
    coreQuestions: [
      "What value do we deliver to the customer?",
      "Which one of our customer's problems are we helping to solve?",
      "Which customer needs are we satisfying?",
      "What bundles of products and services are we offering to each Customer Segment?"
    ],
    examples: [
      { company: "Spotify", description: "Offers instant, legal access to a massive global music catalog with personalized recommendation systems, solving the friction of music piracy and manual content discovery." },
      { company: "Uber", description: "Delivers effortless, cashless, trackable private transportation at the tap of a button, eliminating the friction of hail-cabs, phone dispatchers, and cash fares." }
    ],
    pitfalls: [
      "Describing your value proposition as a list of product features rather than the actual outcome or benefit to the customer (e.g. 'We have a 5GB database' vs. 'We make sure you never lose a family photo').",
      "Offering the exact same value proposition as established competitors without clear differentiation (price, speed, design, customizability).",
      "Creating a value proposition that you *think* is cool, but for which no actual customer segment feels a strong need."
    ],
    connections: "The Value Proposition is the bridge between your operations and your market. It is tailored specifically for your **Customer Segments**, delivered through your **Channels**, sustained through your **Customer Relationships**, and executed using your **Key Activities**, **Key Resources**, and **Key Partners**.",
    quizzes: [
      {
        question: "A solid Value Proposition should focus primarily on:",
        options: [
          "The technical specifications and inner architecture of the product",
          "Solving a specific customer pain point or fulfilling a distinct need",
          "The company's mission statement and corporate values",
          "How many employees worked on building the service"
        ],
        correctIndex: 1,
        explanation: "Value propositions must be customer-centric. Customers do not buy technology or features; they buy solutions to their problems or ways to achieve their desires."
      },
      {
        question: "Which of the following is NOT an example of a value proposition driver?",
        options: [
          "Newness (offering a completely new set of needs that didn't exist before)",
          "Customization (tailoring products to the specific needs of individual customers)",
          "Rent cost of the headquarters building",
          "Getting the job done (helping a customer perform a specific task)"
        ],
        correctIndex: 2,
        explanation: "The rent cost of a headquarters building is an internal operation cost (Cost Structure), not a value driver that attracts a customer to choose your brand."
      },
      {
        question: "How does Spotify's 'Discover Weekly' playlist represent a unique Value Proposition?",
        options: [
          "It is cheaper than buying a CD",
          "It uses a recommendation algorithm to offer extreme personalization, saving time on music discovery",
          "It contains ad banners that users can click to buy merchandise",
          "It allows users to upload their own MP3 songs to the cloud"
        ],
        correctIndex: 1,
        explanation: "By curating highly customized music recommendation playlists, Spotify solves the user's need for discovering fresh music effortlessly. Personalization and convenience are strong value drivers."
      }
    ]
  },
  {
    id: "ch",
    title: "3. Channels",
    shortName: "Channels",
    color: "from-blue-500 to-indigo-600 border-blue-500",
    textColor: "text-blue-500",
    purpose: "The Channels block describes how a company communicates with and reaches its Customer Segments to deliver a Value Proposition. Communication, distribution, and sales channels comprise a company's interface with customers.",
    coreQuestions: [
      "Through which Channels do our Customer Segments want to be reached?",
      "How are we reaching them now? How are our Channels integrated?",
      "Which ones work best? Which ones are most cost-efficient?",
      "How are we integrating them with customer routines?"
    ],
    examples: [
      { company: "Tesla", description: "Rejects third-party car dealerships, opting for direct-to-consumer sales via their official website, supported by company-owned showrooms in high-foot-traffic malls." },
      { company: "Apple", description: "Integrates direct channels (gorgeous flagship Apple Stores, online store) with indirect channels (telecom retail stores, premium resellers, Amazon storefronts)." }
    ],
    pitfalls: [
      "Spreading channels too thin across too many platforms, leading to fragmented user experiences and high operational costs.",
      "Failing to align channels with the actual purchasing habits of the target segment (e.g., trying to sell complex enterprise B2B software through self-serve mobile app stores).",
      "Ignoring post-purchase channels like support, onboarding, and updates, which are critical for customer retention."
    ],
    connections: "Channels are the pathways through which your **Value Propositions** are delivered to your **Customer Segments**. The choice of channel determines the type of **Customer Relationship** you can build and affects your **Cost Structure** (direct stores are expensive to open, websites are cheap).",
    quizzes: [
      {
        question: "What major advantage did Tesla gain by bypassing traditional dealership channels and selling directly online?",
        options: [
          "They didn't have to pay taxes on car sales",
          "Full control over customer experience, brand consistency, and direct feedback loops",
          "They avoided hiring any service technicians",
          "They made the cars fully immune to software bugs"
        ],
        correctIndex: 1,
        explanation: "By owning the channel (direct sales), Tesla controls the entire customer experience, avoids dealer markups, maintains price integrity, and collects direct, unvarnished feedback from buyers."
      },
      {
        question: "Which channel phase is responsible for 'helping customers evaluate our company's Value Proposition'?",
        options: [
          "Awareness",
          "Evaluation",
          "Purchase",
          "Post-Purchase"
        ],
        correctIndex: 1,
        explanation: "The 'Evaluation' phase comprises activities (like reviews, case studies, product trials, and demos) designed to help customers assess and understand the value proposition before buying."
      },
      {
        question: "Which channel mix usually has the lowest startup cost but offers less long-term customer relationship control?",
        options: [
          "Indirect partner channels (like third-party retail stores or wholesale distributors)",
          "Direct owned channels (like setting up a physical flagship store)",
          "Building a custom internal sales force",
          "Developing an in-house mobile app"
        ],
        correctIndex: 0,
        explanation: "Indirect partner channels (like selling on Amazon or through distributors) allow you to leverage existing traffic and avoid upfront brick-and-mortar or dev costs, but they take a commission and distance you from your actual customers."
      }
    ]
  },
  {
    id: "cr",
    title: "4. Customer Relationships",
    shortName: "Customer Relationships",
    color: "from-purple-500 to-fuchsia-600 border-purple-500",
    textColor: "text-purple-500",
    purpose: "The Customer Relationships block describes the types of relationships a company establishes with specific Customer Segments. Relationships can range from transactional to long-term subscriptions, and they deeply influence the overall customer experience.",
    coreQuestions: [
      "What type of relationship does each of our Customer Segments expect us to establish and maintain?",
      "Which ones have we established?",
      "How costly are they? How are they integrated with the rest of our business model?"
    ],
    examples: [
      { company: "Amazon", description: "Uses automated, highly personalized recommendation algorithms (self-service/automated) combined with 'Co-creation' where users write product reviews that help other users purchase." },
      { company: "Private Wealth Banks", description: "Provide 'Dedicated Personal Assistance' where a specific wealth manager is assigned to a single high-net-worth client to handle all their financial needs." }
    ],
    pitfalls: [
      "Underestimating the churn rate because the relationship model is too impersonal or transactional.",
      "Offering expensive high-touch relationships (like human personal assistants) for low-cost, low-margin products.",
      "Neglecting customer feedback loops, leading to a silent decay in relationship trust."
    ],
    connections: "The relationship model is built to acquire and retain **Customer Segments** by delivering **Value Propositions** through **Channels**. It has a massive influence on the **Revenue Streams** (retaining customers leads to recurring revenue) and the **Cost Structure** (automated relationships are cheap, personalized assistance is highly expensive).",
    quizzes: [
      {
        question: "What relationship type is illustrated when a company invites users to write reviews, contribute to wiki articles, or design custom product features?",
        options: [
          "Transactional",
          "Personal Assistance",
          "Co-creation",
          "Automated Services"
        ],
        correctIndex: 2,
        explanation: "Co-creation goes beyond traditional customer-vendor relationships. It actively involves the customer in creating value for other users (e.g., writing reviews on Amazon, editing Wikipedia, posting YouTube videos)."
      },
      {
        question: "Which customer relationship strategy is optimized for scaling a mass-market software product at minimal operational cost?",
        options: [
          "Dedicated Personal Assistance",
          "Self-service and Automated Services",
          "In-person home visits",
          "Exclusive physical member lounges"
        ],
        correctIndex: 1,
        explanation: "Self-service and automated services (like online FAQs, automated onboarding flows, and chatbots) allow a company to serve millions of customers without hiring millions of support staff, keeping cost structure lean."
      },
      {
        question: "Why is 'Customer Retention' usually a cheaper business strategy than 'Customer Acquisition'?",
        options: [
          "Retained customers don't consume any server bandwidth",
          "Acquiring new customers involves heavy marketing, ads, and sales costs, whereas existing customers already know and trust the product",
          "Retained customers do not need customer support",
          "Retaining customers is illegal in some jurisdictions"
        ],
        correctIndex: 1,
        explanation: "It is widely researched that retaining an existing customer costs significantly less (often 5 to 25 times less) than acquiring a brand-new one because you don't have to pay the initial advertising, pitch, and discovery costs."
      }
    ]
  },
  {
    id: "revenue",
    title: "5. Revenue Streams",
    shortName: "Revenue Streams",
    color: "from-emerald-500 to-teal-600 border-emerald-500",
    textColor: "text-emerald-500",
    purpose: "The Revenue Streams block represents the cash a company generates from each Customer Segment (costs must be subtracted from revenues to create earnings). If customers are the heart of a business model, revenue streams are its arteries.",
    coreQuestions: [
      "For what value are our customers really willing to pay?",
      "For what do they currently pay? How are they currently paying?",
      "How would they prefer to pay?",
      "How much does each Revenue Stream contribute to overall revenues?"
    ],
    examples: [
      { company: "Netflix", description: "Relies on a recurring subscription model where customers pay a flat monthly fee for unlimited content streaming access." },
      { company: "App Stores (Apple/Google)", description: "Generate massive revenue via asset sales / brokerages by taking a 15-30% transaction cut on all apps and digital in-app items sold." }
    ],
    pitfalls: [
      "Pricing based entirely on internal costs (cost-plus pricing) rather than customer-perceived value.",
      "Having a single, rigid pricing model that fails to capture value from different segments (e.g., not offering student discounts or high-margin enterprise plans).",
      "Relying too heavily on a single unstable revenue source without diversification."
    ],
    connections: "Revenue Streams are fueled by delivering **Value Propositions** successfully to **Customer Segments** via **Channels**. They represent the financial return that must exceed the **Cost Structure** (incurred by Key Activities, Key Resources, and Key Partners) to ensure viability.",
    quizzes: [
      {
        question: "When a customer pays a monthly fee to access a gym, a software tool, or streaming content, what type of revenue stream is this?",
        options: [
          "Asset Sale",
          "Subscription Fee",
          "Lending/Renting/Leasing",
          "Advertising"
        ],
        correctIndex: 1,
        explanation: "A subscription fee is generated by selling continuous, recurring access to a service (like gym memberships, Spotify, Netflix, or SaaS platforms)."
      },
      {
        question: "What is 'Dynamic Pricing'?",
        options: [
          "Pricing that never changes once set",
          "Pricing that changes in real-time based on market conditions, supply, demand, or user behavior",
          "Pricing determined solely by printing the canvas",
          "Offering products completely for free"
        ],
        correctIndex: 1,
        explanation: "Dynamic pricing (often used by airlines, hotels, and rideshare apps like Uber) adjusts prices dynamically in response to real-time supply and demand constraints."
      },
      {
        question: "Which revenue mechanism is represented when a newspaper charges brands to print banners or text in its columns?",
        options: [
          "Licensing",
          "Brokerage Fees",
          "Advertising",
          "Usage Fee"
        ],
        correctIndex: 2,
        explanation: "Advertising revenues result from charging fees to promote a product, service, or brand in your medium (e.g. newspaper ads, Google search ads, podcast sponsorships)."
      }
    ]
  },
  {
    id: "kr",
    title: "6. Key Resources",
    shortName: "Key Resources",
    color: "from-blue-600 to-cyan-500 border-blue-600",
    textColor: "text-blue-600",
    purpose: "The Key Resources block describes the most important assets required to make a business model work. Every business model requires Key Resources. These assets allow an enterprise to create and offer a Value Proposition, reach markets, maintain relationships, and earn revenues.",
    coreQuestions: [
      "What Key Resources do our Value Propositions require?",
      "What resources do our distribution Channels require?",
      "What resources do our Customer Relationships require?",
      "What resources do our Revenue Streams require?"
    ],
    examples: [
      { company: "Tesla", description: "Requires advanced Physical assets (Gigafactories, Supercharger networks) and Intellectual assets (battery cell patents, Full Self-Driving codebase)." },
      { company: "Qualcomm", description: "Relies heavily on Intellectual resources (microchip designs and patent portfolios) that they license to device manufacturers." }
    ],
    pitfalls: [
      "Overlooking the human resources (talented engineers, designers) needed to execute the model, treating people as simple operational details.",
      "Hoarding expensive physical resources (like delivery trucks or servers) that could easily be outsourced or leased to reduce capital expenditure.",
      "Failing to protect key intellectual property (IP), allowing competitors to replicate the core value proposition easily."
    ],
    connections: "Key Resources are the assets used to perform **Key Activities** to create **Value Propositions**. They can be owned, leased, or acquired from **Key Partners**. Creating and maintaining them represents a major driver of the **Cost Structure**.",
    quizzes: [
      {
        question: "Which of the following is an example of an 'Intellectual' key resource?",
        options: [
          "A modern manufacturing factory building",
          "A proprietary database of customer viewing habits and dynamic search algorithms",
          "A fleet of electric delivery trucks",
          "Cash reserves held in the bank"
        ],
        correctIndex: 1,
        explanation: "Intellectual resources include non-physical assets like patents, copyrights, proprietary software, databases, brands, and algorithms."
      },
      {
        question: "A company that relies heavily on top-tier machine learning engineers to build predictive AI models is dependent on which type of Key Resource?",
        options: [
          "Physical",
          "Financial",
          "Human",
          "Intellectual"
        ],
        correctIndex: 2,
        explanation: "Human resources (talent, knowledge, specialized expertise) are critical in creative, scientific, and knowledge-intensive industries like tech development and consulting."
      },
      {
        question: "Why might a modern startup choose to lease cloud servers (like AWS) instead of buying physical servers?",
        options: [
          "Physical servers are illegal to own in major cities",
          "It shifts capital expenditure (massive upfront cash) to operational expenditure (flexible monthly pay-as-you-use fees), keeping the model capital-light",
          "Cloud servers never crash or experience latency",
          "Cloud servers are run entirely by volunteers"
        ],
        correctIndex: 1,
        explanation: "By leasing cloud resources, startups avoid high capital expenditures (CapEx) and maintain financial flexibility, converting a heavy physical resource requirement into an operational cost that scales with demand."
      }
    ]
  },
  {
    id: "ka",
    title: "7. Key Activities",
    shortName: "Key Activities",
    color: "from-orange-500 to-amber-600 border-orange-500",
    textColor: "text-orange-500",
    purpose: "The Key Activities block describes the most important things a company must do to make its business model work. Like Key Resources, they are required to create and offer a Value Proposition, reach markets, maintain Customer Relationships, and earn revenues.",
    coreQuestions: [
      "What Key Activities do our Value Propositions require?",
      "What activities do our distribution Channels require?",
      "What activities do our Customer Relationships require?",
      "What activities do our Revenue Streams require?"
    ],
    examples: [
      { company: "Airbnb", description: "Focuses on platform development, code maintenance, and host onboarding (management of network supply) rather than managing physical hotel properties." },
      { company: "Consulting Firms (McKinsey)", description: "Focus heavily on 'Problem Solving' (research, analysis, strategic design) as their primary day-to-day key activity." }
    ],
    pitfalls: [
      "Getting bogged down in administrative tasks that don't directly add value to the customer, instead of outsourcing them.",
      "Misaligning activities with the value proposition (e.g. promising 24/7 personal customer support but failing to dedicate staff to handle chats on weekends).",
      "Treating platform engineering as a one-time project rather than a continuous, core activity."
    ],
    connections: "Key Activities represent the active processes of utilizing **Key Resources** and collaborating with **Key Partners** to construct and ship **Value Propositions**. Conducting these activities generates the bulk of your operational **Cost Structure**.",
    quizzes: [
      {
        question: "For a software-as-a-service (SaaS) company, what is typically the most critical 'Key Activity'?",
        options: [
          "Building and operating physical factories",
          "Platform development, software maintenance, and cybersecurity updates",
          "Renting expensive office spaces in downtown centers",
          "Lobbying national governments for trade tariffs"
        ],
        correctIndex: 1,
        explanation: "For tech platforms, platform development and operational maintenance are the lifeblood. The software must run smoothly, scale, and remain secure for the value proposition to exist."
      },
      {
        question: "Which category of Key Activities dominates consulting firms, hospitals, and professional service companies?",
        options: [
          "Production (manufacturing high volumes of standardized products)",
          "Problem Solving (designing custom solutions for unique customer situations)",
          "Platform/Network (connecting users and facilitating transactions)",
          "Financial Arbitrage (trading currencies and commodities)"
        ],
        correctIndex: 1,
        explanation: "Problem-solving activities dominate service organizations where custom diagnoses, strategic advice, and tailored solutions are the primary source of value delivered to clients."
      },
      {
        question: "What happens if a company's Key Activities do not support its promised Value Proposition?",
        options: [
          "The company will automatically be fined by tax authorities",
          "Customers will experience a breakdown in trust as the company fails to deliver on its brand promise",
          "The database will automatically double in size",
          "Nothing, as marketing is all that matters"
        ],
        correctIndex: 1,
        explanation: "If your value proposition promises 'overnight delivery' but your key activities do not include rapid logistics coordination or fulfillment, you will fail to deliver, leading to customer churn and loss of trust."
      }
    ]
  },
  {
    id: "kp",
    title: "8. Key Partnerships",
    shortName: "Key Partnerships",
    color: "from-amber-500 to-yellow-600 border-amber-500",
    textColor: "text-amber-500",
    purpose: "The Key Partnerships block describes the network of suppliers and partners that make the business model work. Companies forge partnerships for many reasons, and partnerships are becoming cornerstones of many business models. Companies create alliances to optimize their business models, reduce risk, or acquire resources.",
    coreQuestions: [
      "Who are our Key Partners? Who are our key suppliers?",
      "Which Key Resources are we acquiring from partners?",
      "Which Key Activities do partners perform?"
    ],
    examples: [
      { company: "Spotify", description: "Must partner with major record labels (Universal, Warner, Sony) to acquire the licensed intellectual rights to stream their music catalogs." },
      { company: "Smart TV Brands", description: "Partner with streaming platforms like Netflix and YouTube to pre-install their apps and add dedicated buttons on remote controls." }
    ],
    pitfalls: [
      "Entering partnerships without clear alignment of incentives, leading to disputes or slow execution.",
      "Becoming overly dependent on a single partner who holds immense leverage over your core value proposition (e.g. a mobile app developer at the mercy of sudden App Store policy changes).",
      "Failing to evaluate whether an activity can be performed more efficiently in-house."
    ],
    connections: "Partners supply the **Key Resources** or perform the **Key Activities** that you choose not to own or run internally. Partner contracts, commissions, and supply agreements directly shape your **Cost Structure**.",
    quizzes: [
      {
        question: "Which of the following is a primary motivation for forming a Key Partnership?",
        options: [
          "To force competitors out of business through illegal collusion",
          "Optimization and economy of scale, reduction of risk, and acquisition of particular resources",
          "To avoid having to pay any employees",
          "To reduce the number of sections on the Business Model Canvas"
        ],
        correctIndex: 1,
        explanation: "Partnerships allow companies to optimize operations, share risks (like joint ventures), and acquire specialized assets or skills (like licensing patents or using third-party APIs) without building everything from scratch."
      },
      {
        question: "A partnership formed between direct competitors in a new market to establish industry-wide safety standards is called a:",
        options: [
          "Coopetition",
          "Joint Venture",
          "Buyer-Supplier relationship",
          "Strategic Alliance"
        ],
        correctIndex: 0,
        explanation: "'Coopetition' refers to strategic partnerships formed between direct competitors who collaborate in certain areas (e.g., industry standards, lobbying, safety research) while competing in others."
      },
      {
        question: "Why does Spotify maintain key partnerships with major record labels?",
        options: [
          "Because the record labels own the servers Spotify runs on",
          "To legally license the copyrighted music catalog that forms the core of Spotify's Value Proposition",
          "To avoid having to write recommendation software",
          "Because it is required by standard banking laws"
        ],
        correctIndex: 1,
        explanation: "Spotify does not own the music tracks; major labels do. Without licenses from these partners, Spotify would have no product to stream. This represents a partnership to acquire critical external resources."
      }
    ]
  },
  {
    id: "cost",
    title: "9. Cost Structure",
    shortName: "Cost Structure",
    color: "from-rose-600 to-red-500 border-rose-600",
    textColor: "text-rose-600",
    purpose: "The Cost Structure describes all costs incurred to operate a business model. Creating and delivering value, maintaining Customer Relationships, and generating revenue all incur costs. Such costs can be calculated relatively easily after defining Key Resources, Key Activities, and Key Partnerships.",
    coreQuestions: [
      "What are the most important costs inherent in our business model?",
      "Which Key Resources are most expensive?",
      "Which Key Activities are most expensive?"
    ],
    examples: [
      { company: "Airbnb", description: "Has a highly cost-driven model focused on software R&D and digital advertising. It avoids the heavy capital costs of buying/maintaining brick-and-mortar hotel buildings." },
      { company: "Budget Airlines (Ryanair)", description: "Operates an extreme 'Cost-driven' model, focusing entirely on minimizing expenses at every step (no free meals, single-model plane fleets, secondary airports) to offer low fares." }
    ],
    pitfalls: [
      "Failing to separate fixed costs (salaries, rent) from variable costs (cloud hosting, transaction fees), leading to poor forecasting when scaling.",
      "Having an overhead cost structure that is too heavy, starving the company of cash flow before it reaches profitability.",
      "Failing to update the Cost Structure on the canvas when shifting core operations (e.g., promising high-touch support but not budgeting for customer rep salaries)."
    ],
    connections: "Cost Structure represents the financial sum of your operational choices. It is determined by the **Key Resources** you buy or lease, the **Key Activities** you perform, and the agreements you forge with **Key Partnerships**. The cost structure must be lower than **Revenue Streams** for the business model to be viable.",
    quizzes: [
      {
        question: "Which type of cost changes proportionally with the volume of goods produced or services delivered?",
        options: [
          "Fixed Cost",
          "Variable Cost",
          "Sunk Cost",
          "Opportunity Cost"
        ],
        correctIndex: 1,
        explanation: "Variable costs (such as shipping packaging, dynamic server bandwidth, credit card processing fees, or raw factory ingredients) fluctuate directly with production or transaction volume."
      },
      {
        question: "A budget airline like Ryanair that focuses on stripping away all luxury options to offer the absolute lowest possible price is operating under which cost philosophy?",
        options: [
          "Value-driven business model",
          "Cost-driven business model",
          "Financial speculation business model",
          "Charitable business model"
        ],
        correctIndex: 1,
        explanation: "Cost-driven models focus on minimizing costs at every opportunity. Value-driven models, by contrast, focus on premium value creation (e.g., luxury hotels, high-end electric sports cars) where customers are less price-sensitive."
      },
      {
        question: "What is an 'Economy of Scale'?",
        options: [
          "The cost of renting a physical scale in a warehouse",
          "A cost advantage that arises when a business grows, causing the average cost per unit to fall as production volume increases",
          "An index measuring inflation in the transport industry",
          "When a startup goes fully bankrupt"
        ],
        correctIndex: 1,
        explanation: "Economies of scale occur when high production volumes lead to lower per-unit costs. For example, buying raw materials in bulk at a discount, or spreading fixed advertising/R&D costs over millions of customers."
      }
    ]
  }
];
