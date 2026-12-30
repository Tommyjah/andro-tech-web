export type Lang = "en" | "am";

export interface LocalizedText {
  en: string;
  am: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  capabilities: {
    en: string[];
    am: string[];
  };
}

export interface Department {
  id: string;
  shortName: LocalizedText;
  fullName: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  badgeColor: string;
  bannerImage?: string;
  services: ServiceItem[];
}

export interface Leader {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  experience: LocalizedText;
  education: LocalizedText;
  bio: LocalizedText;
  expertise: {
    en: string[];
    am: string[];
  };
  projects: {
    en: string[];
    am: string[];
  };
  highlight?: LocalizedText;
  portraitUrl?: string;
}

export const COMPANY_STATS: { label: LocalizedText; value: string }[] = [
  {
    label: { en: "Incorporated in Addis Ababa", am: "በአዲስ አበባ የተመሰረተ" },
    value: "2021",
  },
  {
    label: { en: "Senior Team with MSc / PhD", am: "ኤም.ኤስ.ሲ / ፒ.ኤች.ዲ ያላቸው ባለሙያዎች" },
    value: "90%+",
  },
  {
    label: { en: "Combined Experience", am: "የተቀናጀ ልምድ" },
    value: "25+ Yrs",
  },
  {
    label: { en: "Specialized Service Lines", am: "ልዩ የአገልግሎት ዘርፎች" },
    value: "15",
  },
];

export const DEPARTMENTS: Department[] = [
  {
    id: "ict-software",
    shortName: { en: "ICT & Software", am: "አይ.ሲ.ቲ እና ሶፍትዌር" },
    fullName: {
      en: "ICT, Software & Digital Transformation Department",
      am: "የአይ.ሲ.ቲ፣ ሶፍትዌር እና ዲጂታል ትራንስፎርሜሽን ክፍል",
    },
    tagline: {
      en: "End-to-end digital solutions, custom platforms, and enterprise advisory.",
      am: "የተሟሉ ዲጂታል መፍትሄዎች፣ ብጁ ሲስተሞች እና የተቋማት ምክር።",
    },
    description: {
      en: "We help public and private institutions modernize legacy systems, build scalable software products, and deploy high-impact digital strategies aligned with Digital Ethiopia (2025 and beyond).",
      am: "የመንግስት እና የግል ተቋማት ነባር ስርዓቶችን እንዲያዘምኑ፣ የሚሰፉ ሶፍትዌሮችን እንዲገነቡ እና ከዲጂታል ኢትዮጵያ (2025 እና በላይ) ስትራቴጂ ጋር የተጣጣሙ መፍትሄዎችን እንዲተገብሩ እናግዛለን።",
    },
    badgeColor:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
    bannerImage: "/images/dept-ict.jpg",
    services: [
      {
        id: "digital-transformation",
        number: "01",
        title: { en: "Digital Transformation", am: "ዲጂታል ትራንስፎርሜሽን" },
        summary: {
          en: "Tailored strategies integrating modern technology-transfer processes with measurable business outcomes, cloud adoption, and cybersecurity.",
          am: "ዘመናዊ የቴክኖሎጂ ሽግግርን ከክላውድ አጠቃቀም እና ከሳይበር ደህንነት ጋር የሚያቀናጁ ስትራቴጂዎች።",
        },
        capabilities: {
          en: [
            "Workflow automation & legacy modernization",
            "Cloud-based architecture adoption",
            "Cybersecurity strengthening & risk management",
            "Financial & organizational capacity alignment",
          ],
          am: [
            "የስራ ፍሰት አውቶሜሽን እና የነባር ስርዓት ማዘመን",
            "የክላውድ መሰረተ ልማት አጠቃቀም",
            "የሳይበር ደህንነት ማጠናከር እና የአደጋ አስተዳደር",
            "የፋይናንስ እና የተቋማዊ አቅም ማጣጣም",
          ],
        },
      },
      {
        id: "ict-outsourcing",
        number: "02",
        title: { en: "ICT Outsourcing", am: "የአይ.ሲ.ቲ ውጭ ምንጭ አገልግሎት" },
        summary: {
          en: "Flexible, professional outsourcing backed by a skilled local talent pool enabling clients to scale digitally without heavy fixed-cost investments.",
          am: "ከፍተኛ ቋሚ ወጪ ሳያስፈልግ በብቁ የሀገር ውስጥ ባለሙያዎች ድጋፍ የሚሰጥ ተለዋዋጭ የአይ.ሲ.ቲ አገልግሎት።",
        },
        capabilities: {
          en: [
            "Dedicated technical talent & managed support",
            "Flexible operational scaling",
            "Enterprise IT administration",
            "Cost-effective delivery models",
          ],
          am: [
            "ልዩ የቴክኒክ ባለሙያዎች እና የሚተዳደር ድጋፍ",
            "ተለዋዋጭ የአሰራር ማስፋፋት",
            "የድርጅት አይ.ቲ አስተዳደር",
            "ወጪ ቆጣቢ የአቅርቦት ስርዓቶች",
          ],
        },
      },
      {
        id: "software-development",
        number: "03",
        title: { en: "Software Development", am: "የሶፍትዌር ልማት" },
        summary: {
          en: "High-end, secure, and scalable custom software engineered to strengthen brand image and drive operational growth.",
          am: "የድርጅትን ገጽታ የሚያጠናክሩ እና የስራ እድገትን የሚያፋጥኑ ደህንነታቸው የተጠበቀ ብጁ ሶፍትዌሮች።",
        },
        capabilities: {
          en: [
            "Enterprise-level business-automation systems",
            "Financial & management-information systems",
            "Custom-built enterprise applications",
            "Cloud-native SaaS platforms",
          ],
          am: [
            "የድርጅት ደረጃ የንግድ አውቶሜሽን ስርዓቶች",
            "የፋይናንስ እና የአስተዳደር መረጃ ስርዓቶች",
            "ብጁ የተሰሩ የተቋማት አፕሊኬሽኖች",
            "የክላውድ SaaS መድረኮች",
          ],
        },
      },
      {
        id: "application-development",
        number: "09",
        title: { en: "Application Development", am: "የአፕሊኬሽን ልማት" },
        summary: {
          en: "Fully functional, user-friendly mobile and web applications built for Android, iOS, and modern browser ecosystems.",
          am: "ለአንድሮይድ፣ አይ.ኦ.ኤስ እና ዘመናዊ አሳሾች የተገነቡ ቀልጣፋ የሞባይል እና የድር አፕሊኬሽኖች።",
        },
        capabilities: {
          en: [
            "Native & cross-platform Android / iOS apps",
            "Modern web application engineering",
            "Attractive UI/UX & glitch-free performance",
            "API & enterprise backend integration",
          ],
          am: [
            "የአንድሮይድ እና አይ.ኦ.ኤስ አፕሊኬሽኖች",
            "ዘመናዊ የድር አፕሊኬሽን ምህንድስና",
            "ማራኪ UI/UX እና የተረጋጋ አፈጻጸም",
            "የAPI እና የድርጅት ስርዓት ውህደት",
          ],
        },
      },
      {
        id: "ecommerce-solutions",
        number: "06",
        title: { en: "E-Commerce Solutions", am: "የኢ-ኮሜርስ መፍትሄዎች" },
        summary: {
          en: "Professional, affordable e-commerce platforms built on open-source frameworks with secure payment gateways and seamless checkout.",
          am: "ደህንነቱ የተጠበቀ የክፍያ መግቢያ እና ቀላል የግዢ ሂደት ያላቸው የኢ-ኮሜርስ መድረኮች።",
        },
        capabilities: {
          en: [
            "Secure payment gateway integration",
            "Inventory & order management",
            "Third-party logistics & service plugins",
            "Conversion-focused checkout experiences",
          ],
          am: [
            "ደህንነቱ የተጠበቀ የክፍያ ስርዓት ውህደት",
            "የእቃ ክምችት እና የትዕዛዝ አስተዳደር",
            "የሶስተኛ ወገን ሎጂስቲክስ እና አገልግሎት ማያያዣዎች",
            "ለሽያጭ የተመቻቸ የክፍያ ተሞክሮ",
          ],
        },
      },
      {
        id: "web-development",
        number: "07",
        title: { en: "Web Development", am: "የድረ-ገጽ ልማት" },
        summary: {
          en: "Responsive, high-performance corporate websites emphasizing speed, accessibility, and seamless integration with business workflows.",
          am: "ፍጥነትን፣ ተደራሽነትን እና ከንግድ ስራ ሂደቶች ጋር መቀናጀትን የሚያረጋግጡ የተቋማት ድረ-ገጾች።",
        },
        capabilities: {
          en: [
            "Fast-loading responsive architecture",
            "Intuitive navigation & accessibility",
            "Workflow & marketing channel integration",
            "Modern trust-building corporate design",
          ],
          am: [
            "ፈጣን እና ምላሽ ሰጪ አርክቴክቸር",
            "ቀላል አሰሳ እና ተደራሽነት",
            "የስራ ሂደት እና የግብይት መስመር ውህደት",
            "መተማመንን የሚፈጥር ዘመናዊ ዲዛይን",
          ],
        },
      },
      {
        id: "digital-marketing",
        number: "05",
        title: { en: "Digital Marketing", am: "ዲጂታል ግብይት" },
        summary: {
          en: "Data-driven digital strategies combining creative content, SEO, and technical optimization to turn traffic into measurable leads and sales.",
          am: "ፈጠራዊ ይዘትን፣ SEO እና የቴክኒክ ማሻሻያን በማቀናጀት ሽያጭን እና እውቅናን የሚያሳድጉ ስትራቴጂዎች።",
        },
        capabilities: {
          en: [
            "Customer behavior & audience strategy",
            "SEO & technical optimization",
            "Creative content & brand positioning",
            "Lead generation & conversion tracking",
          ],
          am: [
            "የደንበኛ ባህሪ እና የታዳሚ ስትራቴጂ",
            "SEO እና የቴክኒክ ማሻሻያ",
            "የይዘት ፈጠራ እና የብራንድ አቀማመጥ",
            "የደንበኛ መሳብ እና የውጤት ክትትል",
          ],
        },
      },
    ],
  },
  {
    id: "infra-datacenter",
    shortName: { en: "Data Centers & Telecom", am: "ዳታ ሴንተር እና ቴሌኮም" },
    fullName: {
      en: "Infrastructure, Data Center & Telecom Department",
      am: "የመሰረተ ልማት፣ ዳታ ሴንተር እና ቴሌኮም ክፍል",
    },
    tagline: {
      en: "Mission-critical compute, fiber backbones, security, and ERP systems.",
      am: "ወሳኝ የኮምፒውተር መሰረተ ልማት፣ ፋይበር ኔትወርክ፣ ደህንነት እና ERP።",
    },
    description: {
      en: "Full-lifecycle design, procurement, installation, configuration, and commissioning of Data Center facilities, enterprise networks, and telecom infrastructure.",
      am: "የዳታ ሴንተር ተቋማት፣ የድርጅት ኔትወርኮች እና የቴሌኮም መሰረተ ልማቶች ሙሉ ዲዛይን፣ ግዥ፣ ተከላ፣ ማዋቀር እና ስራ ማስጀመር።",
    },
    badgeColor:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    bannerImage: "/images/dept-datacenter.jpg",
    services: [
      {
        id: "data-center",
        number: "04",
        title: { en: "Data Center Deployment", am: "የዳታ ሴንተር ግንባታ እና ዝርጋታ" },
        summary: {
          en: "From site assessment and feasibility studies through design, build-out, commissioning, and ongoing optimization aligned with international standards.",
          am: "ከቦታ ምርመራ እና አዋጭነት ጥናት እስከ ዲዛይን፣ ግንባታ፣ ማስጀመር እና ቀጣይነት ያለው ማሻሻያ።",
        },
        capabilities: {
          en: [
            "Architectural & engineering design",
            "Rack, cabling & containment systems",
            "Power distribution, UPS & backup power",
            "Precision cooling, fire suppression & security",
          ],
          am: [
            "የአርክቴክቸር እና የምህንድስና ዲዛይን",
            "ራክ፣ ኬብሊንግ እና መያዣ ስርዓቶች",
            "የሃይል ስርጭት፣ UPS እና ተተኪ ሃይል",
            "ትክክለኛ ማቀዝቀዣ፣ የእሳት መከላከያ እና ደህንነት",
          ],
        },
      },
      {
        id: "telecom-infra",
        number: "10",
        title: {
          en: "IT & Telecom Infrastructure Development",
          am: "የአይ.ቲ እና ቴሌኮም መሰረተ ልማት ልማት",
        },
        summary: {
          en: "Deploying and optimizing resilient networks to eliminate instability, congestion, and security vulnerabilities across campuses and branches.",
          am: "መቆራረጥን፣ መጨናነቅን እና የደህንነት ክፍተቶችን የሚቀርፉ የተረጋጉ የኔትወርክ መሰረተ ልማቶች።",
        },
        capabilities: {
          en: [
            "LAN/WAN design & structured cabling",
            "Fiber-optic backbone deployment & termination",
            "Secure firewall & enterprise Wi-Fi architectures",
            "Unified communications, IP telephony & CCTV",
          ],
          am: [
            "LAN/WAN ዲዛይን እና የተዋቀረ ኬብሊንግ",
            "የፋይበር ኦፕቲክ ዝርጋታ እና ማገናኘት",
            "ደህንነቱ የተጠበቀ ፋየርዎል እና Wi-Fi ስርዓት",
            "የተቀናጀ ግንኙነት፣ IP ስልክ እና CCTV",
          ],
        },
      },
      {
        id: "it-consulting",
        number: "08",
        title: { en: "IT & ICT Consulting Services", am: "የአይ.ቲ እና አይ.ሲ.ቲ የምክር አገልግሎት" },
        summary: {
          en: "Expert advisory to design scalable ICT frameworks, evaluate vendors, and align long-term roadmaps with national digital strategy.",
          am: "የሚሰፉ የአይ.ሲ.ቲ ማዕቀፎችን ለመንደፍ፣ አቅራቢዎችን ለመገምገም እና ከብሄራዊ ዲጂታል ስትራቴጂ ጋር ለማጣጣም።",
        },
        capabilities: {
          en: [
            "ICT strategy & roadmap development",
            "System & security architecture design",
            "Vendor selection & bid evaluation",
            "Cybersecurity policy & risk frameworks",
          ],
          am: [
            "የአይ.ሲ.ቲ ስትራቴጂ እና ፍኖተ ካርታ ዝግጅት",
            "የስርዓት እና የደህንነት አርክቴክቸር ዲዛይን",
            "የአቅራቢ ምርጫ እና የጨረታ ግምገማ",
            "የሳይበር ደህንነት ፖሊሲ እና የአደጋ ማዕቀፎች",
          ],
        },
      },
    ],
  },
  {
    id: "industrial-energy",
    shortName: { en: "Industrial & Energy", am: "ኢንዱስትሪ እና ሃይል" },
    fullName: {
      en: "Industrial Machinery, Electromechanical & Energy Department",
      am: "የኢንዱስትሪ ማሽነሪ፣ ኤሌክትሮሜካኒካል እና ሃይል ክፍል",
    },
    tagline: {
      en: "Supply, installation, SCADA automation, power systems, and smart grids.",
      am: "አቅርቦት፣ ተከላ፣ SCADA አውቶሜሽን፣ የሃይል ስርዓቶች እና ስማርት ግሪድ።",
    },
    description: {
      en: "Supporting factories, utilities, and commercial facilities with industrial machinery procurement, electromechanical works, precision cooling, and renewable energy integration.",
      am: "ፋብሪካዎችን፣ መገልገያዎችን እና የንግድ ተቋማትን በኢንዱስትሪ ማሽነሪ ግዥ፣ በኤሌክትሮሜካኒካል ስራዎች እና በታዳሽ ሃይል መፍትሄዎች መደገፍ።",
    },
    badgeColor:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    bannerImage: "/images/dept-industrial.jpg",
    services: [
      {
        id: "industrial-machinery",
        number: "11",
        title: {
          en: "Industrial Machinery Works & Supply",
          am: "የኢንዱስትሪ ማሽነሪ ስራዎች እና አቅርቦት",
        },
        summary: {
          en: "Complete industrial machinery supply, installation, automation, calibration, and production line optimization for manufacturing facilities.",
          am: "ለማምረቻ ተቋማት የተሟላ የኢንዱስትሪ ማሽነሪ አቅርቦት፣ ተከላ፣ አውቶሜሽን እና የምርት መስመር ማሻሻል።",
        },
        capabilities: {
          en: [
            "Machine installation, alignment & assembly",
            "Electrical & automation integration",
            "Preventive & corrective maintenance",
            "Factory layout engineering & troubleshooting",
          ],
          am: [
            "የማሽን ተከላ፣ ማስተካከል እና መገጣጠም",
            "የኤሌክትሪክ እና የአውቶሜሽን ውህደት",
            "መከላከያ እና ማስተካከያ ጥገና",
            "የፋብሪካ አቀማመጥ ምህንድስና እና ብልሽት መፍታት",
          ],
        },
      },
      {
        id: "electromechanical",
        number: "12",
        title: {
          en: "Engineering, Electromechanical & Energy",
          am: "ምህንድስና፣ ኤሌክትሮሜካኒካል እና ሃይል",
        },
        summary: {
          en: "Comprehensive electrical, generator, HVAC, SCADA, and renewable energy / smart grid engineering services.",
          am: "አጠቃላይ የኤሌክትሪክ፣ ጀነሬተር፣ HVAC፣ SCADA እና የታዳሽ ሃይል / ስማርት ግሪድ የምህንድስና አገልግሎቶች።",
        },
        capabilities: {
          en: [
            "Power distribution, generators & synchronization",
            "Industrial panel boards & backup power",
            "HVAC & precision cooling systems",
            "SCADA integration, solar PV & smart grids",
          ],
          am: [
            "የሃይል ስርጭት፣ ጀነሬተሮች እና ማመሳሰል",
            "የኢንዱስትሪ ፓነል ቦርዶች እና ተተኪ ሃይል",
            "HVAC እና ትክክለኛ ማቀዝቀዣ ስርዓቶች",
            "SCADA ውህደት፣ ሶላር PV እና ስማርት ግሪድ",
          ],
        },
      },
    ],
  },
  {
    id: "interiors-trading",
    shortName: {
      en: "Interiors, Furniture & Trading",
      am: "የውስጥ ማስዋቢያ፣ እቃዎች እና ንግድ",
    },
    fullName: {
      en: "Construction Finishing, Furniture Manufacturing & Consultancy",
      am: "የግንባታ ማጠናቀቂያ፣ የእቃዎች ማምረት እና የምክር ክፍል",
    },
    tagline: {
      en: "Turnkey office fit-outs, custom manufacturing, equipment supply, and advisory.",
      am: "የቢሮ ማጠናቀቂያ፣ ብጁ ማምረት፣ የመሳሪያ አቅርቦት እና የቴክኒክ ምክር።",
    },
    description: {
      en: "Combining engineering precision with creative workspace design—delivering interior fit-outs, data center finishing, corporate furniture manufacturing, and high-level technical consultancy.",
      am: "የምህንድስና ትክክለኛነትን ከፈጠራ የስራ ቦታ ዲዛይን ጋር በማቀናጀት የውስጥ ማጠናቀቂያ፣ የቢሮ እቃዎች ማምረት እና የምክር አገልግሎት እንሰጣለን።",
    },
    badgeColor:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
    bannerImage: "/images/dept-interiors.jpg",
    services: [
      {
        id: "finishing-works",
        number: "13",
        title: {
          en: "Finishing Works & Interior Fit-Out",
          am: "የማጠናቀቂያ ስራዎች እና የውስጥ ዝግጅት",
        },
        summary: {
          en: "High-quality interior finishing for commercial, institutional, industrial buildings, and specialized data center environments.",
          am: "ለንግድ፣ ለተቋማት፣ ለኢንዱስትሪ ህንጻዎች እና ለዳታ ሴንተር ከፍተኛ ጥራት ያለው የማጠናቀቂያ ስራ።",
        },
        capabilities: {
          en: [
            "Gypsum partitions & suspended ceilings",
            "Electrical & decorative lighting installations",
            "Flooring (tiles, marble, epoxy, laminate)",
            "Data center finishing & containment systems",
          ],
          am: [
            "የጂፕሰም ክፍፍሎች እና የተንጠለጠሉ ጣሪያዎች",
            "የኤሌክትሪክ እና የጌጥ መብራት ተከላዎች",
            "የወለል ስራዎች (ታይልስ፣ እብነበረድ፣ ኢፖክሲ)",
            "የዳታ ሴንተር ማጠናቀቂያ እና መያዣ ስርዓቶች",
          ],
        },
      },
      {
        id: "furniture-manufacturing",
        number: "14",
        title: {
          en: "Furniture Manufacturing & Supply",
          am: "የቢሮ እና የቤት እቃዎች ማምረት እና አቅርቦት",
        },
        summary: {
          en: "Ergonomic, structurally strong furniture manufactured and supplied for corporate offices, data centers, schools, and industry.",
          am: "ለቢሮዎች፣ ለዳታ ሴንተሮች፣ ለትምህርት ቤቶች እና ለኢንዱስትሪ የሚሆኑ ጠንካራ እና ምቹ እቃዎች።",
        },
        capabilities: {
          en: [
            "Executive offices, workstations & conference tables",
            "Storage cabinets, filing systems & custom shelving",
            "Data center racks & server cabinets",
            "Industrial, school & institutional furniture",
          ],
          am: [
            "የስራ አስፈጻሚ ቢሮዎች፣ ዴስኮች እና የስብሰባ ጠረጴዛዎች",
            "የማጠራቀሚያ ካቢኔቶች እና የፋይል ስርዓቶች",
            "የዳታ ሴንተር ራኮች እና ሰርቨር ካቢኔቶች",
            "የኢንዱስትሪ፣ የትምህርት እና የተቋማት እቃዎች",
          ],
        },
      },
      {
        id: "technical-consultancy",
        number: "15",
        title: {
          en: "Professional & Technical Consultancy",
          am: "ሙያዊ እና የቴክኒክ የምክር አገልግሎት",
        },
        summary: {
          en: "High-level advisory, feasibility studies, technical audits, bid evaluation, and capacity-building programs.",
          am: "የአዋጭነት ጥናት፣ የቴክኒክ ኦዲት፣ የጨረታ ግምገማ እና የአቅም ግንባታ ስልጠናዎች።",
        },
        capabilities: {
          en: [
            "Feasibility studies & engineering documentation",
            "Technical audits & project management",
            "Bid preparation & evaluation support",
            "Technology transfer & technical training",
          ],
          am: [
            "የአዋጭነት ጥናቶች እና የምህንድስና ሰነዶች",
            "የቴክኒክ ኦዲት እና የፕሮጀክት አስተዳደር",
            "የጨረታ ዝግጅት እና የግምገማ ድጋፍ",
            "የቴክኖሎጂ ሽግግር እና የቴክኒክ ስልጠና",
          ],
        },
      },
    ],
  },
];

export const LEADERS: Leader[] = [
  {
    id: "abraham",
    name: { en: "Eng. Abraham Asmamaw", am: "ኢንጂነር አብርሃም አስማማው" },
    role: { en: "General Manager / CEO", am: "ዋና ስራ አስኪያጅ / CEO" },
    experience: { en: "15+ Years", am: "15+ ዓመታት" },
    education: { en: "BSc in Computer Engineering", am: "ቢ.ኤስ.ሲ በኮምፒውተር ምህንድስና" },
    bio: {
      en: "Experienced ICT professional, technology leader, and project manager specializing in network infrastructure engineering, cybersecurity systems, and large-scale digital infrastructure deployments.",
      am: "በኔትወርክ መሰረተ ልማት ምህንድስና፣ በሳይበር ደህንነት እና በትላልቅ ዲጂታል ፕሮጀክቶች የካበተ ልምድ ያለው የአይ.ሲ.ቲ መሪ።",
    },
    expertise: {
      en: [
        "Data Center Infrastructure",
        "Network Engineering & Fiber Optic Deployment",
        "Cybersecurity Systems",
        "Cisco & VMware Virtualization",
      ],
      am: [
        "የዳታ ሴንተር መሰረተ ልማት",
        "የኔትወርክ ምህንድስና እና የፋይበር ዝርጋታ",
        "የሳይበር ደህንነት ስርዓቶች",
        "Cisco እና VMware ቨርቹዋላይዜሽን",
      ],
    },
    projects: {
      en: [
        "National Data Center Deployment Projects",
        "Woreda Net Project for Addis Ababa City Government",
        "Installation & Commissioning Projects for Huawei Corporation",
        "Telecom Infrastructure Upgrade Programs",
      ],
      am: [
        "የብሄራዊ ዳታ ሴንተር ዝርጋታ ፕሮጀክቶች",
        "የአዲስ አበባ ከተማ አስተዳደር ወረዳ ኔት ፕሮጀክት",
        "የሁዋዌ ኮርፖሬሽን ተከላ እና ማስጀመር ፕሮጀክቶች",
        "የቴሌኮም መሰረተ ልማት ማሻሻያ ፕሮግራሞች",
      ],
    },
  },
  {
    id: "lemma",
    name: { en: "Dr. Lemma Hundessa", am: "ዶ/ር ለማ ሁንዴሳ" },
    role: {
      en: "Senior ICT Consultant & Manager, Andro Tech USA",
      am: "ከፍተኛ የአይ.ሲ.ቲ አማካሪ እና የአንድሮ ቴክ አሜሪካ ስራ አስኪያጅ",
    },
    experience: { en: "30+ Years", am: "30+ ዓመታት" },
    education: {
      en: "PhD & MSc in Computer Engineering (ISPJAE, Cuba)",
      am: "ፒ.ኤች.ዲ እና ኤም.ኤስ.ሲ በኮምፒውተር ምህንድስና (ISPJAE፣ ኩባ)",
    },
    highlight: {
      en: 'Internationally recognized creator of "Hundessa\'s Method"',
      am: 'በዓለም አቀፍ ደረጃ እውቅና ያለው "የሁንዴሳ ዘዴ" (Hundessa\'s Method) ፈጣሪ',
    },
    bio: {
      en: "Accomplished ICT consultant, researcher, and enterprise infrastructure specialist. Leads Andro Technologies LLC in the United States, driving global technology partnerships and research collaboration.",
      am: "በአሜሪካ የሚገኘውን Andro Technologies LLC የሚመሩ እና ዓለም አቀፍ የቴክኖሎጂ ሽርክናዎችን የሚያስተባብሩ ከፍተኛ አማካሪ እና ተመራማሪ።",
    },
    expertise: {
      en: [
        "Data Center Design & Deployment",
        "Cybersecurity Architecture & Risk Management",
        "Intelligent Infrastructure Optimization",
        "International Technology Transfer",
      ],
      am: [
        "የዳታ ሴንተር ዲዛይን እና ዝርጋታ",
        "የሳይበር ደህንነት አርክቴክቸር እና የአደጋ አስተዳደር",
        "የመሰረተ ልማት ማመቻቸት",
        "ዓለም አቀፍ የቴክኖሎጂ ሽግግር",
      ],
    },
    projects: {
      en: [
        "National Data Center Deployment Projects",
        "Enterprise Network Modernization Programs",
        "Telecom Infrastructure Upgrade Programs",
        "Cloud Infrastructure & Virtualization Initiatives",
      ],
      am: [
        "የብሄራዊ ዳታ ሴንተር ዝርጋታ ፕሮጀክቶች",
        "የድርጅት ኔትወርክ ማዘመን ፕሮግራሞች",
        "የቴሌኮም መሰረተ ልማት ማሻሻያ ፕሮግራሞች",
        "የክላውድ እና ቨርቹዋላይዜሽን ፕሮጀክቶች",
      ],
    },
  },
  {
    id: "asmamaw",
    name: { en: "Eng. Asmamaw Mulualem Kidanu", am: "ኢንጂነር አስማማው ሙሉዓለም ኪዳኑ" },
    role: { en: "Board Chairman", am: "የቦርድ ሰብሳቢ" },
    experience: { en: "35+ Years", am: "35+ ዓመታት" },
    education: {
      en: "MSc Mechanical Engineering (Cuba) & BA Management (AAU)",
      am: "ኤም.ኤስ.ሲ በሜካኒካል ምህንድስና (ኩባ) እና ቢ.ኤ በማኔጅመንት (አ.አ.ዩ)",
    },
    bio: {
      en: "Distinguished industrial executive and corporate leader with deep experience in multinational trading, machinery procurement, plant commissioning, banking, and insurance governance.",
      am: "በዓለም አቀፍ ንግድ፣ በማሽነሪ ግዥ፣ በፋብሪካ ተከላ፣ በባንክ እና በመድን አመራር ሰፊ ልምድ ያላቸው የኢንዱስትሪ መሪ።",
    },
    expertise: {
      en: [
        "Industrial Machinery & Plant Layout",
        "Import & Export Operations",
        "Corporate Governance & Board Leadership",
        "Machinery Procurement & Commissioning",
      ],
      am: [
        "የኢንዱስትሪ ማሽነሪ እና የፋብሪካ አቀማመጥ",
        "የገቢ እና የወጪ ንግድ ስራዎች",
        "የኮርፖሬት አስተዳደር እና የቦርድ አመራር",
        "የማሽነሪ ግዥ እና ስራ ማስጀመር",
      ],
    },
    projects: {
      en: [
        "Board Chairman — Tsehay Bank & Tsehay Industry S.C.",
        "Former Board Chairman — Nile Insurance S.C. (7 years)",
        "Deputy General Manager — Marubeni Corporation (Addis Ababa)",
        "Technical Consultancy for Osaka Steel Plc & Alem Steel Plc",
      ],
      am: [
        "የቦርድ ሰብሳቢ — ፀደይ/ፀሃይ ባንክ እና ኢንዱስትሪ አ.ማ",
        "የቀድሞ የቦርድ ሰብሳቢ — ናይል ኢንሹራንስ አ.ማ (7 ዓመታት)",
        "ምክትል ዋና ስራ አስኪያጅ — ማሩቤኒ ኮርፖሬሽን (አዲስ አበባ)",
        "የቴክኒክ ምክር — ኦሳካ ስቲል እና ዓለም ስቲል",
      ],
    },
  },
  {
    id: "bizuayehu",
    name: { en: "Dr. Bizuayehu Abebe Worke", am: "ዶ/ር ብዙአየሁ አበበ ወርቄ" },
    role: { en: "Project Manager", am: "የፕሮጀክት ስራ አስኪያጅ" },
    experience: { en: "35+ Years", am: "35+ ዓመታት" },
    education: {
      en: "PhD Renewable Energy (Spain), MSc Mechanical Eng. (Gold Medal)",
      am: "ፒ.ኤች.ዲ በታዳሽ ሃይል (ስፔን)፣ ኤም.ኤስ.ሲ በሜካኒካል ምህንድስና",
    },
    highlight: {
      en: "IEEE Member & Reviewer for PES Transactions on Smart Grid",
      am: "የIEEE አባል እና የPES Transactions on Smart Grid ገምጋሚ",
    },
    bio: {
      en: "Engineering leader, post-doctoral fellow, and ERP/renewable energy specialist integrating smart grid technologies, SAP systems, and industrial modernization across sectors.",
      am: "በስማርት ግሪድ፣ በSAP ERP ስርዓቶች እና በኢንዱስትሪ ዘመናዊነት የተካኑ የምህንድስና መሪ እና ተመራማሪ።",
    },
    expertise: {
      en: [
        "Renewable Energy & Smart Grid Optimization",
        "SAP ERP Systems (EAM, PM, PS, MRP, PP)",
        "GIS Energy Resource Assessment",
        "Industrial Equipment Commissioning",
      ],
      am: [
        "ታዳሽ ሃይል እና የስማርት ግሪድ ማመቻቸት",
        "SAP ERP ስርዓቶች (EAM, PM, PS, MRP, PP)",
        "የGIS የሃይል ሃብት ጥናት",
        "የኢንዱስትሪ መሳሪያዎች ማስጀመር",
      ],
    },
    projects: {
      en: [
        "Ethiopian Electric Utility ERP Project Implementation",
        "Ethiopian Airports Enterprise & Habesha Breweries SAP Projects",
        "Arba Minch University Solar PV System Design",
        "Renewable Power Solution for Data Center Infrastructure",
      ],
      am: [
        "የኢትዮጵያ ኤሌክትሪክ አገልግሎት ERP ትግበራ",
        "የኢትዮጵያ አየር መንገዶች/ኤርፖርቶች እና ሐበሻ ቢራ SAP ፕሮጀክቶች",
        "የአርባ ምንጭ ዩኒቨርሲቲ የሶላር PV ዲዛይን",
        "ለዳታ ሴንተር የታዳሽ ሃይል መፍትሄ",
      ],
    },
  },
  {
    id: "robel",
    name: { en: "Dr. Robel Derrasa", am: "ዶ/ር ሮቤል ደራሳ" },
    role: {
      en: "Human Resource Director & Senior ICT Specialist",
      am: "የሰው ሃብት ዳይሬክተር እና ከፍተኛ የአይ.ሲ.ቲ ባለሙያ",
    },
    experience: { en: "40+ Years", am: "40+ ዓመታት" },
    education: {
      en: "PhD Renewable Energy (Spain), MSc Computer Eng. (Gold Medal)",
      am: "ፒ.ኤች.ዲ በታዳሽ ሃይል (ስፔን)፣ ኤም.ኤስ.ሲ በኮምፒውተር ምህንድስና",
    },
    bio: {
      en: "Seasoned academic, researcher, and executive combining four decades of enterprise ICT, data center management, cybersecurity, renewable energy, and institutional HR leadership.",
      am: "ከአርባ ዓመታት በላይ በድርጅት አይ.ሲ.ቲ፣ በዳታ ሴንተር፣ በታዳሽ ሃይል እና በሰው ሃብት አመራር ልምድ ያላቸው ባለሙያ።",
    },
    expertise: {
      en: [
        "Data Center & Enterprise ICT Systems",
        "SAP ERP & Cisco / VMware Technologies",
        "Renewable Energy & Sustainable Tech",
        "HR Administration & Capacity Building",
      ],
      am: [
        "የዳታ ሴንተር እና የድርጅት አይ.ሲ.ቲ ስርዓቶች",
        "SAP ERP እና Cisco / VMware ቴክኖሎጂዎች",
        "ታዳሽ ሃይል እና ዘላቂ ቴክኖሎጂ",
        "የሰው ሃብት አስተዳደር እና የአቅም ግንባታ",
      ],
    },
    projects: {
      en: [
        "Bank Data Center Deployment Projects",
        "Telecom Infrastructure Upgrade Programs",
        "SAP-EAM & SAP-PM End-to-End Implementations",
        "Institutional Digital Transformation Programs",
      ],
      am: [
        "የባንክ ዳታ ሴንተር ዝርጋታ ፕሮጀክቶች",
        "የቴሌኮም መሰረተ ልማት ማሻሻያ ፕሮግራሞች",
        "SAP-EAM እና SAP-PM ሙሉ ትግበራዎች",
        "የተቋማት ዲጂታል ትራንስፎርሜሽን ፕሮግራሞች",
      ],
    },
  },
  {
    id: "jonathan",
    name: { en: "Eng. Jonathan Chernet", am: "ኢንጂነር ዮናታን ቸርነት" },
    role: {
      en: "Senior Construction, Interior Design & Furniture Specialist",
      am: "ከፍተኛ የግንባታ፣ የውስጥ ዲዛይን እና የእቃዎች ማምረት ባለሙያ",
    },
    experience: { en: "14+ Years", am: "14+ ዓመታት" },
    education: {
      en: "BSc in Construction Management Engineering",
      am: "ቢ.ኤስ.ሲ በኮንስትራክሽን ማኔጅመንት ምህንድስና",
    },
    bio: {
      en: "Combines construction project management with creative interior architecture and custom furniture fabrication to deliver turnkey commercial and institutional environments.",
      am: "የግንባታ አስተዳደርን ከውስጥ ዲዛይን እና ከእቃዎች ማምረት ጋር በማቀናጀት የተሟሉ የስራ ቦታዎችን የሚያቀርቡ ባለሙያ።",
    },
    expertise: {
      en: [
        "Construction Project Management",
        "Interior Design & Space Planning",
        "Furniture Manufacturing & Installation",
        "Building Finishing & Water Systems",
      ],
      am: [
        "የግንባታ ፕሮጀክት አስተዳደር",
        "የውስጥ ዲዛይን እና የቦታ እቅድ",
        "የእቃዎች ማምረት እና ተከላ",
        "የህንጻ ማጠናቀቂያ እና የውሃ ስርዓቶች",
      ],
    },
    projects: {
      en: [
        "Ethiopia Construction Work Corporation (ECC) Projects",
        "Wilo Group Pump System & Water Solution Projects",
        "Commercial Interior Finishing & Fit-Out Works",
        "Office Furniture Manufacturing & Installation",
      ],
      am: [
        "የኢትዮጵያ ኮንስትራክሽን ስራዎች ኮርፖሬሽን (ECC) ፕሮጀክቶች",
        "የWilo Group የፓምፕ እና የውሃ መፍትሄ ፕሮጀክቶች",
        "የንግድ የውስጥ ማጠናቀቂያ ስራዎች",
        "የቢሮ እቃዎች ማምረት እና ተከላ",
      ],
    },
  },
  {
    id: "hiwot",
    name: { en: "Miss Hiwot Dejene", am: "ወ/ሪት ህይወት ደጀኔ" },
    role: {
      en: "Senior Marketing & Business Development Officer",
      am: "ከፍተኛ የግብይት እና የንግድ ልማት ባለሙያ",
    },
    experience: { en: "17+ Years", am: "17+ ዓመታት" },
    education: { en: "BA in Marketing", am: "ቢ.ኤ በማርኬቲንግ" },
    bio: {
      en: "Drives corporate branding, client relationship management, tender and proposal coordination, and strategic market expansion across ICT, industrial, and construction divisions.",
      am: "በአይ.ሲ.ቲ፣ በኢንዱስትሪ እና በግንባታ ክፍሎች የብራንድ ግንባታን፣ የደንበኛ ግንኙነትን እና የጨረታ ማስተባበርን የሚመሩ።",
    },
    expertise: {
      en: [
        "Strategic Marketing & Corporate Branding",
        "Tender & Proposal Coordination",
        "Client Relationship Management",
        "Partnership & Stakeholder Engagement",
      ],
      am: [
        "ስትራቴጂካዊ ግብይት እና የኮርፖሬት ብራንዲንግ",
        "የጨረታ እና የፕሮፖዛል ማስተባበር",
        "የደንበኛ ግንኙነት አስተዳደር",
        "የሽርክና እና የባለድርሻ አካላት ግንኙነት",
      ],
    },
    projects: {
      en: [
        "National Data Center & Telecom Program Promotion",
        "Woreda Net Projects Client Coordination",
        "Industrial Machinery & Renewable Energy Outreach",
        "Corporate Business Expansion Initiatives",
      ],
      am: [
        "የብሄራዊ ዳታ ሴንተር እና የቴሌኮም ማስተዋወቅ",
        "የወረዳ ኔት ፕሮጀክቶች የደንበኛ ማስተባበር",
        "የኢንዱስትሪ ማሽነሪ እና የተሃድሶ ሃይል ግንኙነት",
        "የንግድ ማስፋፊያ ፕሮግራሞች",
      ],
    },
  },
  {
    id: "yitref",
    name: { en: "Mr. Yitref Abere", am: "አቶ ይትረፍ አበረ" },
    role: { en: "Finance Head", am: "የፋይናንስ ክፍል ኃላፊ" },
    experience: { en: "22+ Years", am: "22+ ዓመታት" },
    education: { en: "BSc in Accounting", am: "ቢ.ኤስ.ሲ በአካውንቲንግ" },
    bio: {
      en: "Oversees corporate financial administration, ERP-integrated accounting, budgeting, procurement finance control, tax compliance, and transparent audit reporting.",
      am: "የድርጅቱን የፋይናንስ አስተዳደር፣ ERP አካውንቲንግ፣ በጀት፣ የግዥ ቁጥጥር፣ ታክስ እና ኦዲት የሚመሩ።",
    },
    expertise: {
      en: [
        "Corporate Accounting & Financial Governance",
        "SAP, Oracle NetSuite, QuickBooks, Peachtree, Tally",
        "Budget Planning & Procurement Cost Control",
        "Tax Management & Audit Coordination",
      ],
      am: [
        "የድርጅት አካውንቲንግ እና የፋይናንስ አስተዳደር",
        "SAP, Oracle NetSuite, QuickBooks, Peachtree, Tally",
        "የበጀት እቅድ እና የግዥ ወጪ ቁጥጥር",
        "የታክስ አስተዳደር እና የኦዲት ማስተባበር",
      ],
    },
    projects: {
      en: [
        "Telecom Infrastructure & Woreda Net Financial Oversight",
        "Industrial Machinery Supply Procurement Finance",
        "Enterprise System Integration Financial Controls",
        "Corporate Operational Financial Governance",
      ],
      am: [
        "የቴሌኮም እና የወረዳ ኔት የፋይናንስ ክትትል",
        "የኢንዱስትሪ ማሽነሪ ግዥ ፋይናንስ",
        "የድርጅት ስርዓት ውህደት የፋይናንስ ቁጥጥር",
        "የድርጅት የስራ ፋይናንስ አስተዳደር",
      ],
    },
  },
];

export const METHODOLOGY_STEPS: {
  step: string;
  title: LocalizedText;
  desc: LocalizedText;
}[] = [
  {
    step: "01",
    title: { en: "Needs Assessment", am: "የፍላጎት ግምገማ" },
    desc: {
      en: "Digital-readiness analysis & stakeholder discovery.",
      am: "የዲጂታል ዝግጁነት ትንተና እና የባለድርሻ አካላት ጥናት።",
    },
  },
  {
    step: "02",
    title: { en: "Feasibility & Design", am: "አዋጭነት እና ዲዛይን" },
    desc: {
      en: "Technical feasibility studies & system architecture.",
      am: "የቴክኒክ አዋጭነት ጥናት እና የስርዓት አርክቴክቸር።",
    },
  },
  {
    step: "03",
    title: { en: "System Integration", am: "የስርዓት ውህደት" },
    desc: {
      en: "Digital-transformation & engineering implementation.",
      am: "የዲጂታል ትራንስፎርሜሽን እና የምህንድስና ትግበራ።",
    },
  },
  {
    step: "04",
    title: { en: "Procurement & Supply", am: "ግዥ እና አቅርቦት" },
    desc: {
      en: "Global sourcing, equipment procurement & logistics.",
      am: "ዓለም አቀፍ ምንጭ፣ የመሳሪያ ግዥ እና ሎጂስቲክስ።",
    },
  },
  {
    step: "05",
    title: { en: "Engineering Docs", am: "የምህንድስና ሰነዶች" },
    desc: {
      en: "Complete blueprints, compliance & specifications.",
      am: "ሙሉ ንድፎች፣ ደረጃዎች እና ዝርዝር መግለጫዎች።",
    },
  },
  {
    step: "06",
    title: { en: "Testing & QA", am: "ሙከራ እና ጥራት ማረጋገጫ" },
    desc: {
      en: "Performance validation, commissioning & security audits.",
      am: "የአፈጻጸም ማረጋገጫ፣ ስራ ማስጀመር እና የደህንነት ኦዲት።",
    },
  },
  {
    step: "07",
    title: { en: "Training & Transfer", am: "ስልጠና እና ሽግግር" },
    desc: {
      en: "Hands-on knowledge transfer & local capacity building.",
      am: "ተግባራዊ የእውቀት ሽግግር እና የሀገር ውስጥ አቅም ግንባታ።",
    },
  },
  {
    step: "08",
    title: { en: "Support & Maintenance", am: "ድጋፍ እና ጥገና" },
    desc: {
      en: "Ongoing SLA maintenance & iterative improvements.",
      am: "ቀጣይነት ያለው የSLA ጥገና እና ተከታታይ ማሻሻያ።",
    },
  },
];

export const SECTORS: LocalizedText[] = [
  { en: "Government Institutions", am: "የመንግስት ተቋማት" },
  { en: "Banks & Financial Institutions", am: "ባንኮች እና የፋይናንስ ተቋማት" },
  { en: "Telecom Operators", am: "የቴሌኮም አቅራቢዎች" },
  { en: "Industrial & Manufacturing", am: "ኢንዱስትሪ እና ማምረቻ" },
  { en: "International Agencies & NGOs", am: "ዓለም አቀፍ ተቋማት እና NGOs" },
  { en: "Universities & Research", am: "ዩኒቨርሲቲዎች እና ምርምር" },
];

export const CORE_VALUES: { title: LocalizedText; desc: LocalizedText }[] = [
  {
    title: { en: "Customer-Centric Excellence", am: "ደንበኛን ማዕከል ያደረገ ልህቀት" },
    desc: {
      en: "Tailored, high-quality solutions and responsive service delivery.",
      am: "በፍላጎት ላይ የተመሰረቱ ጥራት ያላቸው መፍትሄዎች እና ፈጣን አገልግሎት።",
    },
  },
  {
    title: { en: "Innovation-Driven", am: "በፈጠራ የሚመራ" },
    desc: {
      en: "Data-driven methodologies and emerging technologies for future-ready systems.",
      am: "በመረጃ የተደገፉ ዘዴዎች እና ዘመናዊ ቴክኖሎጂዎች።",
    },
  },
  {
    title: { en: "Honesty & Integrity", am: "ታማኝነት እና ቅንነት" },
    desc: {
      en: "Transparency, fairness, and ethical responsibility across all engagements.",
      am: "ግልጽነት፣ ፍትሃዊነት እና ስነ-ምግባራዊ ሃላፊነት በሁሉም ስራዎች።",
    },
  },
  {
    title: { en: "Sustainability & Scalability", am: "ዘላቂነት እና መስፋት" },
    desc: {
      en: "Energy-efficient, environmentally conscious, and scalable engineering.",
      am: "የሃይል ቆጣቢ፣ ለአካባቢ ተስማሚ እና የሚሰፋ ምህንድስና።",
    },
  },
  {
    title: { en: "Social Responsibility", am: "ማህበራዊ ሃላፊነት" },
    desc: {
      en: "Inclusive growth, local skills development, and national capacity building.",
      am: "አካታች እድገት፣ የሀገር ውስጥ ክህሎት እና ብሄራዊ አቅም ግንባታ።",
    },
  },
  {
    title: { en: "High Ethical Leadership", am: "ከፍተኛ የስነ-ምግባር አመራር" },
    desc: {
      en: "Accountability, professionalism, and discipline at every organizational level.",
      am: "በሁሉም የድርጅት እርከን ተጠያቂነት፣ ሙያዊነት እና ስነ-ስርዓት።",
    },
  },
];