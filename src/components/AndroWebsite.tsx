"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Cpu,
  Factory,
  Server,
  Armchair,
  Globe2,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Moon,
  Sun,
  X,
  Menu,
  ShieldCheck,
  Award,
  Send,
} from "lucide-react";
import {
  COMPANY_STATS,
  DEPARTMENTS,
  LEADERS,
  METHODOLOGY_STEPS,
  SECTORS,
  CORE_VALUES,
  type Lang,
  type Leader,
} from "@/data/companyData";

const DEPT_ICONS: Record<string, React.ReactNode> = {
  "ict-software": <Cpu className="h-4 w-4" />,
  "infra-datacenter": <Server className="h-4 w-4" />,
  "industrial-energy": <Factory className="h-4 w-4" />,
  "interiors-trading": <Armchair className="h-4 w-4" />,
};

const HERO_IMAGE = "/images/hero-datacenter.jpg";
const LOGO_IMAGE = "/images/logo.jpg";

const UI_TEXT = {
  en: {
    brandName: "Andro Technologies PLC",
    nav: {
      departments: "Departments",
      about: "About",
      methodology: "Methodology",
      leadership: "Leadership",
      contact: "Contact",
    },
    requestQuote: "Request Quote",
    heroBadge: "Addis Ababa, Ethiopia  —  Andro Technologies LLC (USA)",
    heroTitlePrefix: "Engineering, Trading &",
    heroTitleHighlight: "Turnkey ICT",
    heroTitleSuffix: "Infrastructure",
    heroDesc:
      "A multidisciplinary trading and technology-solutions integrator delivering Data Centers, Custom Software, Industrial Machinery, Renewable Energy, Finishing Works, and Furniture Manufacturing—aligned with Digital Ethiopia (2025 and beyond).",
    exploreDepartments: "Explore Departments",
    meetLeadership: "Meet Leadership",
    panelTitle: "Core Trading & Engineering Divisions",
    panelEst: "EST. 2021",
    panelNote:
      "Single-vendor accountability from feasibility study and procurement to installation, commissioning, and SLA maintenance.",
    deptEyebrow: "Work Departments",
    deptHeading: "4 Divisions. 15 Specialized Service Lines.",
    deptSub:
      "Select a department below to inspect its technical deliverables, trading supply scope, and engineering capabilities.",
    divisionSuffix: "Division",
    servicePrefix: "SERVICE",
    requestQuoteFor: "Request Quote for",
    missionLabel: "01 / Mission",
    missionTitle: "Empowering Digital Transformation & Industrial Modernization",
    missionDesc:
      "To become a world-class ICT, engineering, manufacturing, construction, interior design, and technology solutions provider by delivering innovative, reliable, scalable, secure, and sustainable solutions across Ethiopia and the African region.",
    visionLabel: "02 / Vision",
    visionTitle: "Leading Local, Regional & Continental Partner",
    visionDesc:
      "To emerge as a leading and internationally recognized partner known for innovation, technical excellence, professionalism, operational efficiency, manufacturing capability, and customer-centered service delivery.",
    coreValuesLabel: "Core Values",
    methodEyebrow: "Execution Framework",
    methodHeading: "8-Step Project Implementation Timeline",
    methodSub:
      "Structured delivery ensuring transparency, quality assurance, and knowledge transfer on every engagement.",
    sectorsLabel: "Sectors Served:",
    leaderEyebrow: "Executive Leadership & Technical Experts",
    leaderHeading: "Backed by 90%+ MSc & PhD Professionals",
    leaderSub:
      "Select any leader to view full academic credentials, specialized expertise, and landmark national projects.",
    experienceSuffix: "Experience",
    contactEyebrow: "Contact & Tenders",
    contactHeading: "Partner With Andro Technologies PLC",
    contactSub:
      "Reach out for procurement inquiries, turnkey engineering tenders, ICT consulting, or international partnerships.",
    hqTitle: "Head Office — Ethiopia",
    hqAddress: "Gerji Street, Addis Ababa, Ethiopia",
    hqPhone: "+251 911 221401 (CEO: Abraham Asmamaw)",
    usaTitle: "United States Branch — Andro Technologies LLC",
    usaAddress: "Lemma Hundessa, Street 21, USA",
    usaPhone: "+1 347 838 7048 (Managing Partner)",
    formSuccessTitle: "Inquiry Received",
    formSuccessDesc:
      "Thank you for contacting Andro Technologies PLC. Our department lead will respond shortly.",
    formSendAnother: "Send Another Inquiry",
    labelName: "Full Name *",
    placeholderName: "Your name",
    labelOrg: "Organization / Company",
    placeholderOrg: "Company or institution",
    labelEmail: "Email Address *",
    placeholderEmail: "you@company.com",
    labelDept: "Target Department",
    labelMessage: "Project / Quote Details *",
    placeholderMessage:
      "Describe your project scope, equipment supply need, or tender requirements...",
    submitBtn: "Submit Request / Quote Inquiry",
    footerCompany: "Andro Technologies PLC (አንድሮ ቴክኖሎጂስ ኃላ/ የተ/ የግ/ ማህበር)",
    footerSuffix: "Incorporated 2021, Addis Ababa, Ethiopia.",
    modalExpertise: "Areas of Expertise",
    modalProjects: "Major Projects & Roles",
  },
  am: {
    brandName: "አንድሮ ቴክኖሎጂስ ኃላ/ የተ/ የግ/ ማህበር",
    nav: {
      departments: "ክፍሎች",
      about: "ስለ እኛ",
      methodology: "አሰራር",
      leadership: "አመራር",
      contact: "አግኙን",
    },
    requestQuote: "ዋጋ ይጠይቁ",
    heroBadge: "አዲስ አበባ፣ ኢትዮጵያ  —  አንድሮ ቴክኖሎጂስ (አሜሪካ)",
    heroTitlePrefix: "የንግድ፣",
    heroTitleHighlight: "ኢንፎርሜሽን ቴክኖሎጂና",
    heroTitleSuffix: "ኢንጂነሪንግ መፍትሄዎች",
    heroDesc:
      "በዳታ ሴንተር፣ ብጁ ሶፍትዌር፣ የኢንዱስትሪ ማሽነሪዎች፣ ታዳሽ ሃይል፣ የማጠናቀቂያ ስራዎች እና የእቃዎች ማምረት የተሟላ አገልግሎት የሚሰጥ ተቋም — ከዲጂታል ኢትዮጵያ (2025 እና በላይ) ጋር የተጣጣመ።",
    exploreDepartments: "ክፍሎችን ይመልከቱ",
    meetLeadership: "አመራሩን ይወቁ",
    panelTitle: "ዋና የንግድ እና የምህንድስና ክፍሎች",
    panelEst: "2021 ዓ.ም",
    panelNote:
      "ከአዋጭነት ጥናት እና ግዥ እስከ ተከላ፣ ስራ ማስጀመር እና ቀጣይ ጥገና ድረስ የተሟላ ሃላፊነት።",
    deptEyebrow: "የስራ ክፍሎች",
    deptHeading: "4 ክፍሎች። 15 ልዩ የአገልግሎት ዘርፎች።",
    deptSub:
      "የቴክኒክ ውጤቶችን፣ የግዥ አቅርቦትን እና የምህንድስና አቅምን ለማየት ከታች ያለውን ክፍል ይምረጡ።",
    divisionSuffix: "ክፍል",
    servicePrefix: "አገልግሎት",
    requestQuoteFor: "ዋጋ ይጠይቁ ለ",
    missionLabel: "01 / ተልዕኮ",
    missionTitle: "ዲጂታል ትራንስፎርሜሽን እና የኢንዱስትሪ ዘመናዊነትን ማጎልበት",
    missionDesc:
      "በኢትዮጵያ እና በአፍሪካ አስተማማኝ፣ የሚሰፉ፣ ደህንነታቸው የተጠበቁ እና ዘላቂ የአይ.ሲ.ቲ፣ የምህንድስና፣ የማምረት እና የውስጥ ዲዛይን መፍትሄዎችን ማቅረብ።",
    visionLabel: "02 / ራዕይ",
    visionTitle: "መሪ የሀገር ውስጥ፣ የቀጠና እና የአህጉር አጋር መሆን",
    visionDesc:
      "በፈጠራ፣ በቴክኒክ ልህቀት፣ በሙያዊነት፣ በማምረት አቅም እና በደንበኛ ተኮር አገልግሎት በዓለም አቀፍ ደረጃ እውቅና ያለው ተቋም መሆን።",
    coreValuesLabel: "መሰረታዊ እሴቶች",
    methodEyebrow: "የአፈጻጸም ማዕቀፍ",
    methodHeading: "8 የፕሮጀክት ትግበራ ደረጃዎች",
    methodSub:
      "በእያንዳንዱ ፕሮጀክት ግልጽነትን፣ የጥራት ማረጋገጫን እና የእውቀት ሽግግርን የሚያረጋግጥ አሰራር።",
    sectorsLabel: "የምናገለግላቸው ዘርፎች፡",
    leaderEyebrow: "ከፍተኛ አመራር እና የቴክኒክ ባለሙያዎች",
    leaderHeading: "ከ90% በላይ ኤም.ኤስ.ሲ እና ፒ.ኤች.ዲ ባለሙያዎች",
    leaderSub:
      "ሙሉ የትምህርት ማስረጃዎችን፣ ልዩ ብቃቶችን እና ዋና ፕሮጀክቶችን ለማየት ማንኛውንም መሪ ይጫኑ።",
    experienceSuffix: "ልምድ",
    contactEyebrow: "አድራሻ እና ጨረታዎች",
    contactHeading: "ከአንድሮ ቴክኖሎጂስ ጋር ይስሩ",
    contactSub:
      "ለግዥ ጥያቄዎች፣ ለምህንድስና ጨረታዎች፣ ለአይ.ሲ.ቲ ምክር ወይም ለሽርክና ያግኙን።",
    hqTitle: "ዋና መስሪያ ቤት — ኢትዮጵያ",
    hqAddress: "ገርጂ መንገድ፣ አዲስ አበባ፣ ኢትዮጵያ",
    hqPhone: "+251 911 221401 (ዋና ስራ አስኪያጅ፡ አብርሃም አስማማው)",
    usaTitle: "የአሜሪካ ቅርንጫፍ — Andro Technologies LLC",
    usaAddress: "Lemma Hundessa, Street 21, USA",
    usaPhone: "+1 347 838 7048 (ማኔጂንግ ፓርትነር)",
    formSuccessTitle: "ጥያቄዎ ደርሶናል",
    formSuccessDesc:
      "አንድሮ ቴክኖሎጂስን ስላነጋገሩ እናመሰግናለን። የሚመለከተው ክፍል በቅርቡ ምላሽ ይሰጣል።",
    formSendAnother: "ሌላ ጥያቄ ይላኩ",
    labelName: "ሙሉ ስም *",
    placeholderName: "ስምዎን ያስገቡ",
    labelOrg: "ድርጅት / ተቋም",
    placeholderOrg: "የድርጅት ወይም የተቋም ስም",
    labelEmail: "ኢሜይል አድራሻ *",
    placeholderEmail: "you@company.com",
    labelDept: "የሚመለከተው ክፍል",
    labelMessage: "የፕሮጀክት / የዋጋ ዝርዝር *",
    placeholderMessage:
      "የፕሮጀክቱን ወሰን፣ የመሳሪያ አቅርቦት ፍላጎት ወይም የጨረታ መስፈርት ይግለጹ...",
    submitBtn: "ጥያቄ / የዋጋ ማመልከቻ ይላኩ",
    footerCompany: "አንድሮ ቴክኖሎጂስ ኃላ/ የተ/ የግ/ ማህበር (Andro Technologies PLC)",
    footerSuffix: "በ2021 የተመሰረተ፣ አዲስ አበባ፣ ኢትዮጵያ።",
    modalExpertise: "የልዩነት መስኮች",
    modalProjects: "ዋና ፕሮጀክቶች እና ሃላፊነቶች",
  },
} satisfies Record<Lang, unknown>;

export default function AndroWebsite() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [activeDeptId, setActiveDeptId] = useState(DEPARTMENTS[0].id);
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [year, setYear] = useState("2026");
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    department: DEPARTMENTS[0].shortName.en,
    message: "",
  });

  const t = UI_TEXT[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  const activeDept =
    DEPARTMENTS.find((d) => d.id === activeDeptId) || DEPARTMENTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: "",
        organization: "",
        email: "",
        department: DEPARTMENTS[0].shortName[lang],
        message: "",
      });
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            {logoError ? (
              <div className="flex h-9 w-9 items-center justify-center bg-slate-900 text-sm font-black tracking-tighter text-white dark:bg-blue-600">
                AT
              </div>
            ) : (
              <img
                src={LOGO_IMAGE}
                alt={t.brandName}
                onError={() => setLogoError(true)}
                className="h-9 w-auto max-w-[120px] object-contain"
              />
            )}
            <div className="leading-none">
              <div className="text-sm font-black tracking-tight text-slate-900 dark:text-white">
                ANDRO<span className="text-red-600">TECH</span>
              </div>
              <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.brandName}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-600 md:flex dark:text-slate-300">
            <a href="#departments" className="transition hover:text-blue-600 dark:hover:text-blue-400">
              {t.nav.departments}
            </a>
            <a href="#about" className="transition hover:text-blue-600 dark:hover:text-blue-400">
              {t.nav.about}
            </a>
            <a href="#methodology" className="transition hover:text-blue-600 dark:hover:text-blue-400">
              {t.nav.methodology}
            </a>
            <a href="#leadership" className="transition hover:text-blue-600 dark:hover:text-blue-400">
              {t.nav.leadership}
            </a>
            <a href="#contact" className="transition hover:text-blue-600 dark:hover:text-blue-400">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "am" : "en")}
              className="border border-slate-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {lang === "en" ? "አማርኛ" : "EN"}
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="border border-slate-300 p-1.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden bg-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-slate-900 sm:inline-flex dark:hover:bg-blue-500"
            >
              {t.requestQuote}
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 md:hidden dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex flex-col gap-3 text-xs font-bold uppercase tracking-wider">
                {(["departments", "about", "methodology", "leadership", "contact"] as const).map(
                  (id) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-slate-700 hover:text-blue-600 dark:text-slate-200"
                    >
                      {t.nav[id]}
                    </a>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section className="relative border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="flex flex-col justify-between px-4 py-14 sm:px-6 lg:col-span-7 lg:py-20 lg:pr-12">
            <div>
              <div className="inline-flex items-center gap-2 border-l-2 border-red-600 pl-3 text-[11px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">
                <Globe2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                {t.heroBadge}
              </div>

              <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                {t.heroTitlePrefix}{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  {t.heroTitleHighlight}
                </span>{" "}
                {t.heroTitleSuffix}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {t.heroDesc}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#departments"
                  className="inline-flex items-center gap-2 bg-slate-900 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  {t.exploreDepartments}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#leadership"
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-900 transition hover:border-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
                >
                  {t.meetLeadership}
                </a>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden bg-slate-950 p-8 text-white sm:p-10 lg:col-span-5">
            <img
              src={HERO_IMAGE}
              alt="Data center and engineering infrastructure"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400">
                {t.panelTitle}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {t.panelEst}
              </span>
            </div>

            <div className="relative z-10 my-8 divide-y divide-slate-800">
              {DEPARTMENTS.map((dept, idx) => (
                <a
                  key={dept.id}
                  href="#departments"
                  onClick={() => setActiveDeptId(dept.id)}
                  className="group flex items-center justify-between py-4 transition hover:pl-2"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs text-slate-400">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-bold text-slate-100 group-hover:text-blue-400">
                      {dept.shortName[lang]}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-blue-400" />
                </a>
              ))}
            </div>

            <div className="relative z-10 flex items-start gap-3 border-t border-slate-800 pt-5 text-xs leading-relaxed text-slate-300">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span>{t.panelNote}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-slate-200 lg:grid-cols-4 lg:divide-y-0 dark:divide-slate-800">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label.en} className="px-6 py-6 sm:px-8">
                <div className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="departments"
        className="border-b border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  {t.deptEyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                  {t.deptHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.deptSub}
                </p>

                <div className="mt-8 border-t border-slate-200 dark:border-slate-800">
                  {DEPARTMENTS.map((dept, index) => {
                    const isActive = dept.id === activeDeptId;
                    return (
                      <button
                        key={dept.id}
                        onClick={() => setActiveDeptId(dept.id)}
                        className={`flex w-full items-center justify-between border-b border-slate-200 py-4 text-left transition dark:border-slate-800 ${
                          isActive
                            ? "border-l-2 border-l-blue-600 bg-blue-50/60 pl-4 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300"
                            : "pl-1 text-slate-700 hover:pl-3 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs opacity-60">
                            0{index + 1}
                          </span>
                          <span className="text-sm font-bold">
                            {dept.shortName[lang]}
                          </span>
                        </div>
                        <span className="pr-2">{DEPT_ICONS[dept.id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDept.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeDept.bannerImage && (
                    <div className="mb-6 overflow-hidden border border-slate-200 dark:border-slate-800">
                      <img
                        src={activeDept.bannerImage}
                        alt={activeDept.fullName[lang]}
                        className="h-48 w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="border-b-2 border-slate-900 pb-6 dark:border-slate-100">
                    <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                      {activeDept.shortName[lang]} {t.divisionSuffix}
                    </span>
                    <h3 className="mt-1.5 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      {activeDept.fullName[lang]}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {activeDept.description[lang]}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {activeDept.services.map((service) => (
                      <div
                        key={service.id}
                        className="grid gap-4 py-7 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-5">
                          <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                            {t.servicePrefix} {service.number}
                          </span>
                          <h4 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                            {service.title[lang]}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {service.summary[lang]}
                          </p>
                        </div>
                        <div className="sm:col-span-7 sm:pl-6">
                          <ul className="grid gap-2.5 sm:grid-cols-1">
                            {service.capabilities[lang].map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex justify-end border-t border-slate-200 pt-6 dark:border-slate-800">
                    <a
                      href="#contact"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          department: activeDept.shortName[lang],
                        }))
                      }
                      className="inline-flex items-center gap-2 bg-slate-900 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      {t.requestQuoteFor} {activeDept.shortName[lang]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-b border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-slate-300 border-y border-slate-300 lg:grid-cols-2 lg:divide-x lg:divide-y-0 dark:divide-slate-700 dark:border-slate-700">
            <div className="py-10 lg:pr-12">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                {t.missionLabel}
              </p>
              <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                {t.missionTitle}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.missionDesc}
              </p>
            </div>
            <div className="py-10 lg:pl-12">
              <p className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                {t.visionLabel}
              </p>
              <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                {t.visionTitle}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.visionDesc}
              </p>
            </div>
          </div>

          <div className="mt-16">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {t.coreValuesLabel}
            </p>
            <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.title.en}
                  className="border-t border-slate-300 pt-4 dark:border-slate-700"
                >
                  <span className="font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {val.title[lang]}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {val.desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="methodology" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-800 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {t.methodEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                {t.methodHeading}
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">{t.methodSub}</p>
          </div>

          <div className="mt-10 grid gap-px bg-slate-800 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-slate-950 p-6 transition hover:bg-slate-900"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-black text-blue-400">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-slate-800" />
                </div>
                <h4 className="mt-4 text-base font-bold text-white">
                  {item.title[lang]}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-8">
            <span className="mr-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              {t.sectorsLabel}
            </span>
            {SECTORS.map((sector) => (
              <span
                key={sector.en}
                className="inline-flex items-center gap-1.5 border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                <Building2 className="h-3.5 w-3.5 text-blue-400" />
                {sector[lang]}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        id="leadership"
        className="border-b border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {t.leaderEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {t.leaderHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {t.leaderSub}
            </p>
          </div>

          <div className="mt-10 grid border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            {LEADERS.map((leader) => {
              const initials = leader.name.en
                .split(" ")
                .filter((w) => !["Eng.", "Dr.", "Mr.", "Miss"].includes(w))
                .slice(0, 2)
                .map((w) => w[0])
                .join("");
              return (
                <button
                  key={leader.id}
                  onClick={() => setSelectedLeader(leader)}
                  className="group flex flex-col border-b border-slate-200 p-6 text-left transition hover:bg-slate-50 sm:border-r dark:border-slate-800 dark:hover:bg-slate-900/60"
                >
                  <div className="flex w-full items-center justify-between">
                    {leader.portraitUrl ? (
                      <img
                        src={leader.portraitUrl}
                        alt={leader.name[lang]}
                        className="h-11 w-11 object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center bg-slate-900 text-xs font-black tracking-wider text-white transition group-hover:bg-blue-600 dark:bg-slate-800">
                        {initials}
                      </div>
                    )}
                    <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-blue-600 dark:text-slate-600" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-900 dark:text-white">
                    {leader.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                    {leader.role[lang]}
                  </p>
                  <div className="mt-auto pt-5 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {leader.experience[lang]} {t.experienceSuffix}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-50 py-20 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                {t.contactEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                {t.contactHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.contactSub}
              </p>

              <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                <div className="py-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    {t.hqTitle}
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{t.hqAddress}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                      <span>{t.hqPhone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                      <span>info@androtech-ict.com</span>
                    </div>
                  </div>
                </div>

                <div className="py-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    {t.usaTitle}
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{t.usaAddress}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-red-600" />
                      <span>{t.usaPhone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-950">
                {formSubmitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
                    <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                      {t.formSuccessTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {t.formSuccessDesc}
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-6 bg-slate-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-600 dark:bg-blue-600"
                    >
                      {t.formSendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {t.labelName}
                        </label>
                        <input
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder={t.placeholderName}
                          className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-700 dark:bg-slate-900"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {t.labelOrg}
                        </label>
                        <input
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organization: e.target.value,
                            })
                          }
                          placeholder={t.placeholderOrg}
                          className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-700 dark:bg-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {t.labelEmail}
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder={t.placeholderEmail}
                          className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-700 dark:bg-slate-900"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {t.labelDept}
                        </label>
                        <select
                          value={formData.department}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              department: e.target.value,
                            })
                          }
                          className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-700 dark:bg-slate-900"
                        >
                          {DEPARTMENTS.map((d) => (
                            <option key={d.id} value={d.shortName[lang]}>
                              {d.shortName[lang]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        {t.labelMessage}
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder={t.placeholderMessage}
                        className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 bg-blue-600 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-slate-900 dark:hover:bg-blue-500"
                    >
                      <Send className="h-4 w-4" />
                      {t.submitBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-bold text-slate-900 dark:text-white">
            {t.footerCompany}
          </p>
          <p>
            © {year} {t.footerSuffix}
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {selectedLeader && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLeader(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700 dark:bg-slate-950"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
                <div className="flex items-start gap-4">
                  {selectedLeader.portraitUrl && (
                    <img
                      src={selectedLeader.portraitUrl}
                      alt={selectedLeader.name[lang]}
                      className="h-16 w-16 shrink-0 object-cover"
                    />
                  )}
                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                      {selectedLeader.name[lang]}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {selectedLeader.role[lang]}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {selectedLeader.education[lang]} •{" "}
                      {selectedLeader.experience[lang]}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selectedLeader.highlight && (
                <div className="mt-4 flex items-center gap-2 border-l-2 border-amber-500 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>{selectedLeader.highlight[lang]}</span>
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedLeader.bio[lang]}
              </p>

              <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    {t.modalExpertise}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {selectedLeader.expertise[lang].map((e) => (
                      <li key={e} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    {t.modalProjects}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {selectedLeader.projects[lang].map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}