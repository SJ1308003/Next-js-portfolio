// lib/data/projects.ts
// Sourced from Sahil Harish Jadwani's Resume PDF (Selected Projects + Product/SaaS Showcase).

export type ProjectCategory =
  | "All"
  | "UI/UX"
  | "Web Design"
  | "Mobile Apps"
  | "SaaS"
  | "Dashboard"
  | "Branding";

export interface PersonaData {
  name: string;
  age: number;
  role: string;
  goals: string[];
  painPoints: string[];
}

export interface VisualSwatch {
  name: string;
  hex: string;
}

export interface VisualSystemData {
  colors: string;
  typography: string;
  components: string;
  swatches: VisualSwatch[];
}

export interface CaseStudySection {
  overview: string;
  problem: string;
  objectives: string[];
  research: string;
  personas: PersonaData[];
  userJourney: string;
  journeyStages: string[];
  informationArchitecture: string;
  iaNodes: string[];
  wireframes: string;
  wireframeFrames: string[];
  designExploration: string;
  visualSystem: VisualSystemData;
  hiFiScreens: string[];
  interactionDesign: string;
  finalSolution: string;
  outcomes: string;
  learnings: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory[];
  year: string;
  duration: string;
  role: string;
  clientType: string;
  description: string;
  shortDescription: string;
  coverImage: string;
  heroImage: string;
  tags: string[];
  tools: string[];
  link?: string;
  featured: boolean;
  color: string;
  previewType: "fintrack" | "healpath" | "orbit" | "nova" | "pulse" | "verde";
  caseStudy: CaseStudySection;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "football-scouting-ai",
    title: "Football Scouting Platform with AI Compatibility",
    shortTitle: "Scouting AI",
    category: ["UI/UX", "Dashboard", "SaaS", "Mobile Apps"],
    year: "2025",
    duration: "Product Design",
    role: "Product Designer | UI/UX",
    clientType: "AI-Integrated Web & Mobile Platform",
    description:
      "Designed a scouting platform for tracking player performance data with AI-driven compatibility scoring, side-by-side player comparison, and clear data visualization dashboards across web and mobile.",
    shortDescription:
      "AI-integrated scouting platform for player tracking, comparison & compatibility insights.",
    coverImage: "/images/projects/pulse-cover.jpg",
    heroImage: "/images/projects/pulse-cover.jpg",
    tags: ["Product Design", "AI Compatibility", "Sports Analytics", "Dashboard"],
    tools: ["Figma", "Figma AI", "UX Pilot", "FigJam"],
    featured: true,
    color: "#c8ff00",
    previewType: "pulse",
    caseStudy: {
      overview:
        "Designed an end-to-end football scouting platform for tracking player performance data across web and mobile, combining AI-driven compatibility scoring with intuitive evaluation tools to help scouts and clubs assess player fit.",
      problem:
        "Football scouts and recruitment analysts juggle fragmented match video notes, raw statistical spreadsheets, and subjective reports—making fast player discovery and side-by-side tactical fit comparison slow and error-prone.",
      objectives: [
        "Design a scouting platform for tracking comprehensive player performance data.",
        "Build clear user flows for player search, side-by-side comparison, and AI-generated compatibility insights.",
        "Design dashboards and data visualizations presenting performance metrics in a clear, scannable format.",
        "Maintain responsive parity across desktop scouting workspaces and pitch-side mobile screens.",
      ],
      research:
        "Mapped core evaluation workflows for club scouts and recruitment analysts, focusing on how tactical system compatibility, positional metrics, and shortlist comparisons are reviewed under transfer deadlines.",
      personas: [
        {
          name: "Rohan K.",
          age: 32,
          role: "Head Football Scout",
          goals: [
            "Filter global talent rapidly by tactical role, age profile, and AI fit score",
            "Compare shortlisted candidates side by side before presenting to coaching staff",
          ],
          painPoints: [
            "Switching across multiple spreadsheet tabs to compare two wingers",
            "Dense statistical tables without clear visual hierarchy on mobile",
          ],
        },
        {
          name: "Arjun M.",
          age: 28,
          role: "Performance Data Analyst",
          goals: [
            "Surface AI-generated compatibility insights alongside historical match telemetry",
            "Export scannable player metric snapshots cleanly",
          ],
          painPoints: [
            "Manual metric normalization across different leagues",
            "Cluttered dashboard charts hiding key performance deltas",
          ],
        },
      ],
      userJourney:
        "Structured the core scouting flow from multi-criteria player search and AI compatibility ranking into detailed performance dashboards and side-by-side comparison.",
      journeyStages: [
        "01. Talent Search",
        "02. AI Fit Score",
        "03. Side-by-Side Compare",
        "04. Shortlist Brief",
      ],
      informationArchitecture:
        "Organized the platform around four focused hubs: Player Discovery, AI Compatibility Insights, Comparison Studio, and Club Shortlists.",
      iaNodes: ["Player Search", "AI Fit Engine", "Compare Studio", "Match Dashboards"],
      wireframes:
        "Explored early-stage wireframes rapidly using Figma and AI-assisted layout tools to validate comparison card density across web and mobile viewports.",
      wireframeFrames: ["Search & Filter Bar", "AI Compatibility Card", "Comparison Matrix"],
      designExploration:
        "Tested high-contrast dark analytical surfaces paired with scannable metric bars and clear compatibility score badges so dense match data remains effortless to read.",
      visualSystem: {
        colors:
          "High-contrast obsidian analytical surfaces paired with electric lime (#c8ff00) compatibility highlights and muted violet (#7b5ea7) secondary telemetry lines.",
        typography:
          "Tabular monospace numerals for match statistics paired with bold geometric sans headings for instant player-profile scanning.",
        components:
          "AI compatibility score rings, dual-player comparison tables, radar/line performance charts, and filter chip bars.",
        swatches: [
          { name: "Pitch Void", hex: "#0a0a0a" },
          { name: "Telemetry Card", hex: "#111111" },
          { name: "Fit Score Lime", hex: "#c8ff00" },
          { name: "Baseline Iris", hex: "#7b5ea7" },
        ],
      },
      hiFiScreens: [
        "Player Discovery & Smart Filtering — Instant positional search paired with AI compatibility scores.",
        "Side-by-Side Player Comparison — Synchronized metric bars and tactical fit indicators.",
        "Performance Analytics Dashboard — Scannable match output trends and workload graphs.",
        "Mobile Pitch-Side Companion — Quick player lookup and shortlist tagging on the move.",
      ],
      interactionDesign:
        "Crafted fluid side-by-side swap transitions, interactive metric chart hover tooltips, and instant filter-pill refinement.",
      finalSolution:
        "An AI-integrated web and mobile scouting experience turning complex player statistics into actionable recruitment clarity.",
      outcomes:
        "Delivered complete web and mobile UI flows covering player search, AI compatibility scoring views, side-by-side comparison, and reusable dashboard components.",
      learnings:
        "AI compatibility scores are most trustworthy when paired directly with transparent underlying performance visualizations rather than shown as black-box numbers.",
    },
  },
  {
    id: "2",
    slug: "business-directory-website",
    title: "Business Directory Website",
    shortTitle: "Directory Web",
    category: ["Web Design", "UI/UX"],
    year: "2025",
    duration: "Product Design",
    role: "Product Designer | UI/UX",
    clientType: "Web Platform",
    description:
      "Designed a local business directory web platform for discovering and comparing businesses by category and location—featuring structured listing submission, smart filtering, and clean responsive profile pages.",
    shortDescription:
      "Responsive web directory for discovering, filtering & comparing local businesses.",
    coverImage: "/images/projects/orbit-cover.jpg",
    heroImage: "/images/projects/orbit-cover.jpg",
    tags: ["Product Design", "Web Platform", "Search & Filtering", "Responsive UI"],
    tools: ["Figma", "Adobe XD", "HTML / CSS", "FigJam"],
    featured: true,
    color: "#7b5ea7",
    previewType: "orbit",
    caseStudy: {
      overview:
        "Designed a responsive web platform connecting everyday searchers with local service providers and storefronts—enabling effortless discovery and comparison by category and location alongside streamlined owner onboarding.",
      problem:
        "Existing local directory sites overwhelm users with cluttered ads, inconsistent category hierarchies, and confusing listing submission forms that discourage small business owners from keeping profiles updated.",
      objectives: [
        "Design a business directory site for discovering and comparing local businesses by category and location.",
        "Build clear user flows for business listing submission, search/filtering, and business profile pages.",
        "Deliver a clean, responsive interface serving both business owners and everyday searchers.",
      ],
      research:
        "Mapped dual-audience journeys—separating rapid location/category discovery for searchers from guided, step-by-step profile publishing for local business owners.",
      personas: [
        {
          name: "Meera P.",
          age: 29,
          role: "Local Searcher",
          goals: [
            "Filter trusted businesses cleanly by neighborhood, rating, and service category",
            "Compare contact details, hours, and offerings without popup clutter",
          ],
          painPoints: [
            "Outdated listing cards with broken phone numbers or missing locations",
            "Slow mobile pages crowded with intrusive banners",
          ],
        },
        {
          name: "Vikram T.",
          age: 36,
          role: "Small Business Owner",
          goals: [
            "Submit and verify a business profile in minutes without technical help",
            "Showcase services, location map, and photos cleanly",
          ],
          painPoints: [
            "Long, confusing multi-tab submission forms with unclear required fields",
            "No live preview of how the published business page will look",
          ],
        },
      ],
      userJourney:
        "Mapped both searcher discovery (Location -> Category Filter -> Profile Comparison) and owner onboarding (Claim/Submit -> Category & Media -> Publish Preview).",
      journeyStages: [
        "01. Category Search",
        "02. Location Filter",
        "03. Profile Compare",
        "04. Listing Submit",
      ],
      informationArchitecture:
        "Organized navigation around Explore Categories, Location Directory, Submit Listing, and Business Owner Dashboard.",
      iaNodes: ["Explore Hub", "Category Filters", "Business Profiles", "Submit Flow"],
      wireframes:
        "Designed responsive grid wireframes prioritizing sticky search/filter bars above scannable directory cards across desktop and mobile.",
      wireframeFrames: ["Search Results Grid", "Business Profile Page", "Listing Submission Flow"],
      designExploration:
        "Balanced structured card density with generous whitespace so verified badges, operating hours, and location tags stand out immediately.",
      visualSystem: {
        colors:
          "Clean dark-surface cards with clear contrast hierarchy, muted violet (#7b5ea7) category tags, and electric lime (#c8ff00) primary actions.",
        typography:
          "Scannable geometric sans headings paired with crisp monospaced category/location tags and verified contact labels.",
        components:
          "Location-category search bar, multi-facet filter drawer, business comparison cards, and stepped listing submission form.",
        swatches: [
          { name: "Canvas Base", hex: "#0a0a0a" },
          { name: "Listing Card", hex: "#111111" },
          { name: "Category Iris", hex: "#7b5ea7" },
          { name: "Action Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Directory Discovery Home — Unified category + location search with featured local hubs.",
        "Filtered Search Results — Scannable business cards with instant category & distance filters.",
        "Business Profile Page — Services, hours, location details, and direct inquiry actions.",
        "Guided Listing Submission — Multi-step owner flow with clear validation.",
      ],
      interactionDesign:
        "Built smooth category filter chip transitions, instant mobile filter drawers, and clear step-by-step progress indicators for listing submissions.",
      finalSolution:
        "A clean, responsive web directory serving both everyday local searchers and business owners with equal clarity.",
      outcomes:
        "Delivered responsive desktop and mobile UI flows for search/filtering, business profiles, and listing submission ready for frontend development.",
      learnings:
        "Two-sided platforms succeed when the discovery UI stays ultra-clean for searchers while making onboarding effortless for non-technical business owners.",
    },
  },
  {
    id: "3",
    slug: "saas-analytics-dashboard",
    title: "Multi-Tenant SaaS Admin & Dashboard UI",
    shortTitle: "SaaS Dashboard",
    category: ["UI/UX", "Dashboard", "SaaS"],
    year: "2025",
    duration: "Product Suite",
    role: "Associate UI/UX Designer",
    clientType: "B2B SaaS Platform",
    description:
      "End-to-end SaaS administration dashboard and reusable component library built for multi-role product teams—streamlining complex operational workflows, reporting tables, and developer handoff.",
    shortDescription: "Scalable SaaS dashboard architecture & reusable UI component system.",
    coverImage: "/images/projects/fintrack-cover.jpg",
    heroImage: "/images/projects/fintrack-cover.jpg",
    tags: ["SaaS", "Dashboard", "Design Systems", "Design QA"],
    tools: ["Figma", "Figma AI", "Storybook", "HTML / CSS"],
    featured: true,
    color: "#c8ff00",
    previewType: "fintrack",
    caseStudy: {
      overview:
        "Designed a modular SaaS dashboard and reusable component library supporting multi-role product teams across analytics, user management, and operational reporting.",
      problem:
        "Rapidly growing web and SaaS features introduced inconsistent navigation structures, unnecessary workflow steps, and duplicated UI widgets across screens.",
      objectives: [
        "Simplify navigation and eliminate unnecessary steps across critical user journeys.",
        "Build and maintain reusable UI components ensuring cross-screen consistency.",
        "Partner closely with developers through structured specs and design QA.",
      ],
      research:
        "Synthesized client feedback and usability walkthroughs across multi-role workflows to pinpoint navigation bottlenecks and component inconsistencies.",
      personas: [
        {
          name: "Priya S.",
          age: 29,
          role: "Product Operations Manager",
          goals: [
            "Review live operational KPIs and user permissions in minimal clicks",
            "Filter and export clean weekly reports without nested menus",
          ],
          painPoints: [
            "Inconsistent table filters across different product sections",
            "Extra confirmation steps slowing routine admin tasks",
          ],
        },
        {
          name: "Karan R.",
          age: 27,
          role: "Frontend Developer",
          goals: [
            "Implement reusable UI components directly from clean Figma specs",
            "Maintain visual parity during design QA",
          ],
          painPoints: [
            "One-off spacing overrides between adjacent screens",
            "Missing empty, loading, and validation states",
          ],
        },
      ],
      userJourney:
        "Streamlined high-frequency SaaS admin workflows from login overview into filtered operational drill-downs and bulk actions.",
      journeyStages: ["01. Role Overview", "02. Smart Filter", "03. Bulk Action", "04. Export Report"],
      informationArchitecture:
        "Consolidated deep sub-menus into clear role-based primary navigation with contextual side drawers.",
      iaNodes: ["KPI Overview", "Operations Grid", "Role Settings", "Component Kit"],
      wireframes:
        "Iterated rapidly on dashboard grid density and side-drawer patterns before high-fidelity visual polish.",
      wireframeFrames: ["KPI Bento Top", "Filterable Data Table", "Contextual Drawer"],
      designExploration:
        "Explored high-clarity card spacing and modular table controls designed for effortless future updates.",
      visualSystem: {
        colors:
          "Consistent dark/light token ladder with electric lime (#c8ff00) primary actions and violet (#7b5ea7) accent indicators.",
        typography:
          "Aligned geometric headings paired with tabular monospaced table figures.",
        components:
          "Reusable buttons, inputs, modals, drawers, filter pills, and responsive data tables.",
        swatches: [
          { name: "Canvas Base", hex: "#0a0a0a" },
          { name: "Surface Card", hex: "#111111" },
          { name: "Primary Lime", hex: "#c8ff00" },
          { name: "Secondary Iris", hex: "#7b5ea7" },
        ],
      },
      hiFiScreens: [
        "Executive SaaS Overview — Core KPIs and activity stream.",
        "Operations Data Grid — Multi-filter toolbar and inline status badges.",
        "Reusable Component Library — Variant matrix for rapid screen assembly.",
        "Design QA Spec Sheets — Annotated spacing, states, and responsive breakpoints.",
      ],
      interactionDesign:
        "Standardized hover states, drawer slide transitions, and toast confirmation patterns across every screen.",
      finalSolution:
        "A cohesive SaaS dashboard experience backed by a maintainable Figma component library and developer-aligned design QA.",
      outcomes:
        "Reduced unnecessary navigation steps in critical user journeys and delivered a reusable UI component library enabling faster future screen updates.",
      learnings:
        "Collaborating early with developers and building reusable components up front keeps shipped products faithful to design intent.",
    },
  },
  {
    id: "4",
    slug: "ecommerce-growth-experience",
    title: "eCommerce Platform & Conversion UX",
    shortTitle: "eCommerce UX",
    category: ["Web Design", "UI/UX"],
    year: "2024",
    duration: "Client Sprint",
    role: "UI/UX Designer",
    clientType: "eCommerce Web Platform",
    description:
      "Research-led eCommerce storefront redesign focused on information architecture, clear product discovery, and streamlined checkout flows—crafted to lift repeat campaign engagement.",
    shortDescription: "Research-led eCommerce storefront & journey optimization.",
    coverImage: "/images/projects/nova-cover.jpg",
    heroImage: "/images/projects/nova-cover.jpg",
    tags: ["eCommerce", "Information Architecture", "Journey Mapping", "Web Design"],
    tools: ["Figma", "Adobe XD", "Adobe Photoshop"],
    featured: true,
    color: "#f0ede8",
    previewType: "nova",
    caseStudy: {
      overview:
        "Led UX research, information architecture, personas, and journey mapping for a digital eCommerce platform—turning client campaign goals into intuitive shopping and checkout experiences.",
      problem:
        "Returning campaign visitors struggled with disjointed category navigation and friction-heavy product pages that slowed discovery on mobile.",
      objectives: [
        "Restructure product information architecture and category flows from UX research.",
        "Map end-to-end customer journeys to eliminate friction between landing pages and cart.",
        "Deliver a cohesive responsive storefront aligned with brand identity.",
      ],
      research:
        "Conducted UX audits, personas, and customer journey mapping across client eCommerce funnels to pinpoint drop-off triggers.",
      personas: [
        {
          name: "Neha R.",
          age: 26,
          role: "Mobile Shopper",
          goals: [
            "Browse curated collections smoothly from social campaign links",
            "Check product details and checkout in minimal taps",
          ],
          painPoints: [
            "Confusing category menus on mobile",
            "Cluttered product pages hiding key sizing and delivery info",
          ],
        },
        {
          name: "Siddharth V.",
          age: 34,
          role: "Repeat Customer",
          goals: [
            "Discover seasonal drops quickly without searching from scratch",
            "Complete fast repeat orders cleanly",
          ],
          painPoints: [
            "Disconnected campaign landing pages",
            "Slow cart drawer interactions",
          ],
        },
      ],
      userJourney:
        "Mapped campaign-to-checkout journeys aligning landing hero hooks with instant category filtering and quick-bag actions.",
      journeyStages: ["01. Campaign Entry", "02. Guided Browse", "03. Quick Spec", "04. Smooth Bag"],
      informationArchitecture:
        "Simplified storefront navigation into clear top-level collections paired with contextual attribute filters.",
      iaNodes: ["Campaign Drops", "Collections", "Product Detail", "Quick Bag"],
      wireframes:
        "Prototyped responsive mobile-first product cards and slide-over bag layouts.",
      wireframeFrames: ["Campaign Hero", "Collection Grid", "Slide-Over Bag"],
      designExploration:
        "Paired editorial product framing with crisp pricing and variant selection controls.",
      visualSystem: {
        colors:
          "Warm neutral editorial palette framing product photography with crisp high-contrast actions.",
        typography:
          "Clean geometric display titles paired with clear specification labels.",
        components:
          "Product cards, variant swatches, filter chips, and slide-over cart drawer.",
        swatches: [
          { name: "Atelier Dark", hex: "#0a0a0a" },
          { name: "Card Surface", hex: "#161616" },
          { name: "Warm Bone", hex: "#f0ede8" },
          { name: "Accent Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Campaign Landing Hero — Direct narrative entry into featured collections.",
        "Mobile-First Collection Grid — Clean filtering and instant variant preview.",
        "Product Detail & Quick Bag — Uncluttered sizing, specs, and checkout flow.",
        "Responsive Storefront System — Consistent web and mobile templates.",
      ],
      interactionDesign:
        "Designed smooth hover image previews, instant variant chips, and friction-free cart drawer animations.",
      finalSolution:
        "A user-centered eCommerce experience bridging brand storytelling with structured conversion flows.",
      outcomes:
        "Contributed to stronger campaign engagement (~25% lift across repeat client initiatives) through research-backed IA and journey refinement.",
      learnings:
        "Aligning landing page structure directly with user mental models removes friction before shoppers ever reach checkout.",
    },
  },
  {
    id: "5",
    slug: "mobile-wellness-experience",
    title: "Mobile Product & Guided UX Concept",
    shortTitle: "Mobile UX",
    category: ["UI/UX", "Mobile Apps"],
    year: "2024",
    duration: "Google UX & Practice",
    role: "UI/UX Designer",
    clientType: "Mobile Application",
    description:
      "End-to-end mobile application design rooted in user-centered design thinking, interactive Figma prototyping, accessibility standards, and responsive mobile ergonomics.",
    shortDescription: "Accessible mobile interface design with interactive Figma prototypes.",
    coverImage: "/images/projects/healpath-cover.jpg",
    heroImage: "/images/projects/healpath-cover.jpg",
    tags: ["Mobile App", "Accessibility", "Prototyping", "Usability Testing"],
    tools: ["Figma", "Adobe XD", "User Research"],
    featured: true,
    color: "#7b5ea7",
    previewType: "healpath",
    caseStudy: {
      overview:
        "Designed a calm, accessible mobile application applying end-to-end UX research, wireframing, usability testing, and interactive Figma prototyping.",
      problem:
        "Many mobile utilities overwhelm first-time users with multi-step onboarding forms and cramped tap targets that fail basic accessibility checks.",
      objectives: [
        "Apply user-centered design thinking across research, wireframing, and validation.",
        "Create high-fidelity interactive prototypes in Figma focused on accessibility and responsive ergonomics.",
        "Simplify daily user flows into intuitive one-handed mobile interactions.",
      ],
      research:
        "Conducted foundational user interviews, persona mapping, and iterative usability testing rounds to validate navigation labels and touch ergonomics.",
      personas: [
        {
          name: "Ananya S.",
          age: 25,
          role: "Young Professional",
          goals: [
            "Complete daily check-ins in seconds on mobile",
            "Navigate effortlessly without deciphering complex menus",
          ],
          painPoints: [
            "Tiny touch targets and low-contrast labels",
            "Exhausting onboarding questionnaires",
          ],
        },
        {
          name: "Dev P.",
          age: 30,
          role: "Remote Engineer",
          goals: [
            "Track weekly habits calmly at a glance",
            "Use clean dark-mode mobile flows in the evening",
          ],
          painPoints: [
            "Cluttered home tabs competing for attention",
            "Inconsistent back-navigation patterns",
          ],
        },
      ],
      userJourney:
        "Mapped onboarding through daily habit completion and weekly progress review with clear feedback at each step.",
      journeyStages: ["01. Quick Onboard", "02. Daily Action", "03. Guided Flow", "04. Weekly Review"],
      informationArchitecture:
        "Streamlined bottom tab navigation into three clear destinations for effortless thumb reach.",
      iaNodes: ["Today Hub", "Guided Action", "Progress View", "Preferences"],
      wireframes:
        "Sketched paper and low-fidelity digital wireframes validated through clickable prototype testing.",
      wireframeFrames: ["Thumb-Zone Home", "Action Sheet", "Progress Summary"],
      designExploration:
        "Explored accessible typography sizing, soothing color contrast, and generous card spacing.",
      visualSystem: {
        colors:
          "Dark charcoal base paired with muted violet (#7b5ea7) atmospheric surfaces and WCAG-checked off-white text.",
        typography:
          "Clear mobile typographic scale ensuring effortless legibility across small screens.",
        components:
          "Bottom navigation bar, accessible pill buttons, interactive check-in sliders, and progress cards.",
        swatches: [
          { name: "Night Void", hex: "#0a0a0a" },
          { name: "Sheet Dark", hex: "#111111" },
          { name: "Calm Violet", hex: "#7b5ea7" },
          { name: "Warm Ivory", hex: "#f0ede8" },
        ],
      },
      hiFiScreens: [
        "Personalized Mobile Home — Single focused daily prompt and clean hierarchy.",
        "Interactive Check-In Flow — Smooth step transitions and accessible controls.",
        "Weekly Insights Card — Scannable visual rhythm without cognitive clutter.",
        "Accessibility Spec — Verified touch targets and contrast pairings.",
      ],
      interactionDesign:
        "Built interactive Figma prototypes testing screen transitions, bottom sheet reveals, and micro-feedback.",
      finalSolution:
        "An accessible, user-validated mobile product experience built from research through high-fidelity prototype.",
      outcomes:
        "Completed usability validation iterations, interactive Figma prototype flows, and accessible mobile design specs.",
      learnings:
        "Early usability testing on low-fidelity prototypes uncovers navigation confusion long before visual polish begins.",
    },
  },
  {
    id: "6",
    slug: "brand-digital-identity",
    title: "Service Platform Brand & Web Identity",
    shortTitle: "Brand & Web",
    category: ["Branding", "Web Design"],
    year: "2024",
    duration: "Client Engagement",
    role: "UI/UX & Brand Designer",
    clientType: "Service-Based Platform",
    description:
      "Complete visual identity, brand guidelines, and responsive marketing website created for a growing service platform—uniting brand storytelling with clear digital lead flows.",
    shortDescription: "Cohesive brand identity system & responsive service web platform.",
    coverImage: "/images/projects/verde-cover.jpg",
    heroImage: "/images/projects/verde-cover.jpg",
    tags: ["Branding", "Web Design", "Visual Design", "UI/UX"],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
    featured: true,
    color: "#7b5ea7",
    previewType: "verde",
    caseStudy: {
      overview:
        "Crafted a cohesive visual brand identity and responsive marketing website for a service-based business—turning fragmented collateral into one unified digital presence.",
      problem:
        "Service businesses often suffer from mismatched presentation decks, inconsistent social graphics, and dated websites that fail to communicate trust.",
      objectives: [
        "Define a unified visual identity spanning typography, color tokens, and brand assets.",
        "Design a clean responsive website guiding visitors smoothly toward service inquiries.",
        "Ensure straightforward handover for web implementation.",
      ],
      research:
        "Conducted competitive visual audits across service platforms and stakeholder discovery sessions to align positioning and audience tone.",
      personas: [
        {
          name: "Aarav G.",
          age: 35,
          role: "Business Decision Maker",
          goals: [
            "Evaluate service credibility and offerings within 30 seconds",
            "Reach out quickly via an intuitive contact flow",
          ],
          painPoints: [
            "Unclear service breakdowns buried in walls of text",
            "Dated mobile websites with broken layouts",
          ],
        },
        {
          name: "Kavya N.",
          age: 28,
          role: "Marketing Coordinator",
          goals: [
            "Reuse brand typography, colors, and templates consistently across campaigns",
            "Keep service landing pages visually cohesive",
          ],
          painPoints: [
            "Lack of documented brand guidelines",
            "Inconsistent button and card styles across pages",
          ],
        },
      ],
      userJourney:
        "Structured visitor discovery from brand value proposition and service breakdown directly into proof points and inquiry submission.",
      journeyStages: ["01. Brand Hook", "02. Service Clarity", "03. Trust Proof", "04. Inquiry CTA"],
      informationArchitecture:
        "Organized pages cleanly around Home, Services, Case Highlights, About, and Contact.",
      iaNodes: ["Brand Hero", "Services Hub", "Identity System", "Contact Flow"],
      wireframes:
        "Laid out a clean 12-column responsive web grid adapting cleanly across desktop, tablet, and mobile.",
      wireframeFrames: ["Hero & Value Prop", "Service Cards Grid", "Inquiry Banner"],
      designExploration:
        "Combined strong typographic hierarchy with clean packaging/collateral mockups and modular web components.",
      visualSystem: {
        colors:
          "Deep architectural charcoal paired with crisp off-white editorial type and subtle brand accent highlights.",
        typography:
          "Confident geometric headings paired with clear body copy and monospaced section indices.",
        components:
          "Brand mark system, responsive service cards, testimonial blocks, and inquiry forms.",
        swatches: [
          { name: "Slate Base", hex: "#0a0a0a" },
          { name: "Surface Dark", hex: "#161616" },
          { name: "Accent Lime", hex: "#c8ff00" },
          { name: "Mineral Bone", hex: "#f0ede8" },
        ],
      },
      hiFiScreens: [
        "Responsive Brand Web Hero — Immediate positioning and clear primary CTA.",
        "Services & Capabilities Grid — Scannable breakdown of core offerings.",
        "Brand Identity Guidelines — Logo usage, typography, and color rules.",
        "Mobile Experience — Fast, uncluttered navigation and contact flow.",
      ],
      interactionDesign:
        "Subtle scroll reveals, hover card accents, and clear form feedback states.",
      finalSolution:
        "A cohesive brand identity and responsive website aligning visual storytelling with everyday business clarity.",
      outcomes:
        "Delivered full brand guidelines, Illustrator/Photoshop visual assets, and responsive Figma website designs.",
      learnings:
        "Strong grid and token discipline keeps brand identity feeling unified across marketing collateral and live web products.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.category.includes(category));
}
