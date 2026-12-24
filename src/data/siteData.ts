export type PageRoute =
  | 'home'
  | 'solutions'
  | 'applications'
  | 'portfolio'
  | 'technology'
  | 'about'
  | 'insights'
  | 'contact'
  | 'brand';

export interface NavItem {
  id: PageRoute;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'applications', label: 'Applications' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'technology', label: 'Technology' },
  { id: 'about', label: 'About' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
];

export const ASSETS = {
  founderPortrait: '/src/assets/images/founder_portrait_1798112071158.jpg',
  caseItsmPortal: '/src/assets/images/case_itsm_portal_1798112071814.jpg',
  caseManufacturingMes: '/src/assets/images/case_manufacturing_mes_1798112073574.jpg',
  caseWarehouseWms: '/src/assets/images/case_warehouse_wms_1798112072191.jpg',
} as const;

export type IconKey =
  | 'domain'
  | 'manufacturing'
  | 'warehouse'
  | 'science'
  | 'support'
  | 'code'
  | 'terminal'
  | 'hub'
  | 'rocket'
  | 'pos'
  | 'storefront'
  | 'calendar'
  | 'inventory'
  | 'database'
  | 'trending'
  | 'web'
  | 'bolt'
  | 'storage'
  | 'smartphone'
  | 'api'
  | 'shield'
  | 'layers';

export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  bullets: string[];
  icon: IconKey;
  accentStyle: 'blue' | 'cyan' | 'green' | 'slate' | 'amber';
  targetRoute: PageRoute;
}

export const SOLUTION_HIGHLIGHTS: SolutionItem[] = [
  {
    id: 'sap-erp',
    index: '01',
    title: 'SAP & ERP Solutions',
    shortDescription: 'Cross-module alignment across PP, PM, QM, MM, SD, FI, and CO.',
    bullets: ['Order & variance automation', 'Master data governance', 'ERP-to-plant sync'],
    icon: 'domain',
    accentStyle: 'blue',
    targetRoute: 'portfolio',
  },
  {
    id: 'manufacturing',
    index: '02',
    title: 'Manufacturing Systems',
    shortDescription: 'MES telemetry, OEE tracking, and real-time shop-floor synchronization.',
    bullets: ['Real-time OEE analytics', 'Line shift confirmation', 'Downtime root-cause logs'],
    icon: 'manufacturing',
    accentStyle: 'cyan',
    targetRoute: 'applications',
  },
  {
    id: 'warehouse-lims',
    index: '03',
    title: 'Warehouse & LIMS',
    shortDescription: 'Barcode WMS traceability and laboratory batch release workflows.',
    bullets: ['Mobile barcode scanning', 'Bin-level stock control', 'Goods movement audit'],
    icon: 'warehouse',
    accentStyle: 'slate',
    targetRoute: 'portfolio',
  },
  {
    id: 'business-app-dev',
    index: '04',
    title: 'Business App Dev',
    shortDescription: 'Full-stack enterprise web apps, APIs, and workflow automation.',
    bullets: ['React & Next.js frontends', 'FastAPI & Python services', 'SQL Server / PostgreSQL'],
    icon: 'code',
    accentStyle: 'slate',
    targetRoute: 'applications',
  },
];

export const ALL_SOLUTIONS: SolutionItem[] = [
  {
    id: 'sap-erp',
    index: '01',
    title: 'SAP & ERP Solutions',
    shortDescription:
      'Cross-module SAP ERP process optimization and operational alignment across PP, PM, QM, MM, SD, FI, and CO.',
    bullets: ['Order & variance automation', 'Master data governance', 'ERP-to-plant sync'],
    icon: 'domain',
    accentStyle: 'blue',
    targetRoute: 'portfolio',
  },
  {
    id: 'manufacturing',
    index: '02',
    title: 'Manufacturing Systems',
    shortDescription:
      'MES and Manufacturing Management Systems delivering real-time OEE, downtime tracking, and production telemetry.',
    bullets: ['Real-time OEE analytics', 'Line shift confirmation', 'Downtime root-cause logs'],
    icon: 'manufacturing',
    accentStyle: 'cyan',
    targetRoute: 'applications',
  },
  {
    id: 'wms',
    index: '03',
    title: 'Warehouse Management',
    shortDescription:
      'Barcode-driven WMS workflows for bin transfers, goods receiving, cycle counting, and lot traceability.',
    bullets: ['Mobile barcode scanning', 'Bin-level stock control', 'Goods movement audit'],
    icon: 'warehouse',
    accentStyle: 'green',
    targetRoute: 'portfolio',
  },
  {
    id: 'lims',
    index: '04',
    title: 'Laboratory Systems (LIMS)',
    shortDescription:
      'Quality sample lifecycle tracking, COA verification, and SAP QM inspection lot synchronization.',
    bullets: ['Sample & batch release', 'Spec threshold checks', 'QM record integration'],
    icon: 'science',
    accentStyle: 'slate',
    targetRoute: 'technology',
  },
  {
    id: 'itsm',
    index: '05',
    title: 'IT Service Management',
    shortDescription:
      'Enterprise ITSM portals with incident intake, SLA timers, change approvals, and CMDB asset tracking.',
    bullets: ['Automated SLA escalation', 'CMDB hardware registry', 'Microsoft Entra ID SSO'],
    icon: 'support',
    accentStyle: 'blue',
    targetRoute: 'portfolio',
  },
  {
    id: 'app-dev',
    index: '06',
    title: 'Business App Development',
    shortDescription:
      'Full-stack web portals, retail POS platforms, and rapid AppSheet tools tailored to business operations.',
    bullets: ['React & Next.js frontends', 'FastAPI & Python services', 'SQL Server / PostgreSQL'],
    icon: 'terminal',
    accentStyle: 'cyan',
    targetRoute: 'applications',
  },
  {
    id: 'integration',
    index: '07',
    title: 'System Integration',
    shortDescription:
      'REST API middleware and automated data pipelines bridging ERP cores, plant floor devices, and web apps.',
    bullets: ['REST API orchestration', 'Automated ETL workflows', 'Identity & RBAC sync'],
    icon: 'hub',
    accentStyle: 'slate',
    targetRoute: 'technology',
  },
  {
    id: 'digital-transformation',
    index: '08',
    title: 'Digital Transformation',
    shortDescription:
      'Replacing manual spreadsheets and paper logs with structured, auditable enterprise digital platforms.',
    bullets: ['Process gap discovery', 'Phased modernization', 'Operational adoption'],
    icon: 'rocket',
    accentStyle: 'amber',
    targetRoute: 'contact',
  },
];

export type AppStatus = 'Production' | 'Testing' | 'Development' | 'Prototype';
export type AppCategory =
  | 'ITSM'
  | 'Manufacturing'
  | 'WMS'
  | 'SAP ERP'
  | 'POS'
  | 'E-Commerce';

export interface ApplicationItem {
  id: string;
  name: string;
  category: AppCategory;
  categoryBadge: string;
  status: AppStatus;
  summary: string;
  stackLabel: string;
  stackTags: string[];
  icon: IconKey;
  accentStyle: 'blue' | 'cyan' | 'green' | 'slate' | 'amber' | 'red';
  ctaLabel: 'View Details' | 'Inquire';
  contactTopic: string;
  relatedCaseStudyId?: string;
  architectureOverview: string;
  keyCapabilities: string[];
  roleScope: string;
}

export const APPLICATIONS: ApplicationItem[] = [
  {
    id: 'enterprise-itsm',
    name: 'Enterprise ITSM Portal',
    category: 'ITSM',
    categoryBadge: 'ITSM',
    status: 'Production',
    summary:
      'Enterprise IT service desk, SLA tracking, change workflow, and CMDB asset management with Microsoft Entra ID SSO.',
    stackLabel: 'Next.js · FastAPI',
    stackTags: ['Next.js', 'FastAPI', 'SQL Server', 'Microsoft Entra ID', 'REST API'],
    icon: 'support',
    accentStyle: 'blue',
    ctaLabel: 'View Details',
    contactTopic: 'IT Service Management / Operations',
    relatedCaseStudyId: 'cs-itsm',
    architectureOverview:
      'Centralized incident triage and change-approval platform integrating single sign-on via Microsoft Entra ID, normalized SQL Server CMDB tables, and automated SLA escalation timers across corporate and plant IT teams.',
    keyCapabilities: [
      'Role-based ticket queues with automated SLA response and resolution clocks',
      'CMDB hardware, software license, and SAP role dependency linkage',
      'Change request approval gates with full audit trails',
      'Single sign-on and directory group synchronization via Entra ID',
    ],
    roleScope: 'Full-stack architecture, database modeling, RBAC security design, and rollout',
  },
  {
    id: 'manufacturing-mes',
    name: 'Manufacturing & MES',
    category: 'Manufacturing',
    categoryBadge: 'MES / MMS',
    status: 'Testing',
    summary:
      'Manufacturing monitoring, OEE efficiency analytics, downtime logging, and SAP PP production order synchronization.',
    stackLabel: 'React · SQL Server',
    stackTags: ['React', 'SQL Server', 'SAP PP', 'REST API'],
    icon: 'manufacturing',
    accentStyle: 'cyan',
    ctaLabel: 'View Details',
    contactTopic: 'SAP ERP & Process Integration',
    relatedCaseStudyId: 'cs-sap-mes',
    architectureOverview:
      'Tablet-ready shop-floor execution dashboard capturing real-time availability, performance, and quality indicators while synchronizing confirmed production quantities directly with SAP PP order tables.',
    keyCapabilities: [
      'Shift-level OEE calculation (Availability × Performance × Quality)',
      'Structured downtime reason codes with root-cause categorization',
      'Bi-directional validation against SAP PP work orders',
      'Live line utilization views for supervisors and plant leadership',
    ],
    roleScope: 'Process mapping, SQL Server schema design, API integration, and UAT lead',
  },
  {
    id: 'wms-inventory',
    name: 'WMS Inventory',
    category: 'WMS',
    categoryBadge: 'WMS',
    status: 'Development',
    summary:
      'Barcode-driven warehouse stock movements, bin transfers, receiving validation, and real-time lot traceability.',
    stackLabel: 'AppSheet · PostgreSQL',
    stackTags: ['AppSheet', 'PostgreSQL', 'REST API', 'SAP MM'],
    icon: 'warehouse',
    accentStyle: 'green',
    ctaLabel: 'View Details',
    contactTopic: 'SAP ERP & Process Integration',
    relatedCaseStudyId: 'cs-wms',
    architectureOverview:
      'Mobile-first barcode workflow application backed by PostgreSQL audit logs and REST middleware, guiding warehouse operators through goods receipt, put-away, bin-to-bin transfer, and cycle count reconciliation.',
    keyCapabilities: [
      'Camera and handheld scanner barcode verification per storage bin',
      'Lot and batch traceability from receiving dock to production issue',
      'Exception alerts for quantity variance or blocked quality stock',
      'Automated movement ledger aligned with SAP MM inventory posts',
    ],
    roleScope: 'End-to-end AppSheet + REST API workflow design, PostgreSQL schema, and rollout',
  },
  {
    id: 'sap-lims-sync',
    name: 'SAP Process & LIMS Sync',
    category: 'SAP ERP',
    categoryBadge: 'SAP ERP',
    status: 'Production',
    summary:
      'ERP workflow optimization and REST API integration bridging SAP QM/PP/MM with laboratory quality records.',
    stackLabel: 'Python · REST API',
    stackTags: ['Python', 'REST API', 'SAP QM', 'SAP PP', 'SAP MM'],
    icon: 'hub',
    accentStyle: 'slate',
    ctaLabel: 'View Details',
    contactTopic: 'SAP ERP & Process Integration',
    relatedCaseStudyId: 'cs-sap-mes',
    architectureOverview:
      'Automated middleware layer harmonizing inspection lot creation, test parameter validation, and Certificate of Analysis (COA) batch release signals between laboratory systems and core SAP ERP modules.',
    keyCapabilities: [
      'Automated inspection lot triggering upon goods receipt or production completion',
      'Specification threshold checks with out-of-spec escalation alerts',
      'Idempotent retry queue ensuring zero dropped ERP-to-LIMS messages',
      'Complete audit trail linking lab approvals to batch usage decisions',
    ],
    roleScope: 'Integration architecture, Python middleware services, and process alignment',
  },
  {
    id: 'cafe-pos',
    name: 'Cafe POS System',
    category: 'POS',
    categoryBadge: 'Retail POS',
    status: 'Prototype',
    summary:
      'Multi-branch Point of Sale with shift reconciliation, recipe ingredient deduction, and daily sales reporting.',
    stackLabel: 'Next.js · PostgreSQL',
    stackTags: ['Next.js', 'PostgreSQL', 'TypeScript', 'Tailwind CSS'],
    icon: 'pos',
    accentStyle: 'amber',
    ctaLabel: 'Inquire',
    contactTopic: 'Business Application Development',
    architectureOverview:
      'Touch-friendly hospitality point-of-sale prototype connecting counter order entry directly with bill-of-materials recipe deductions, cash drawer shift closeouts, and multi-outlet margin summaries.',
    keyCapabilities: [
      'Fast modifier-aware order entry optimized for tablet touch screens',
      'Automatic raw-ingredient inventory deduction per menu item sold',
      'Cashier shift open/close reconciliation with variance flagging',
      'Branch-level daily revenue and product mix reporting',
    ],
    roleScope: 'Product concept, relational schema modeling, and full-stack prototype',
  },
  {
    id: 'pokemon-tcg-store',
    name: 'Pokémon TCG Store',
    category: 'E-Commerce',
    categoryBadge: 'E-Commerce',
    status: 'Prototype',
    summary:
      'Online trading card marketplace with set-number indexing, condition grading filters, and inventory cart sync.',
    stackLabel: 'React · FastAPI',
    stackTags: ['React', 'FastAPI', 'PostgreSQL', 'REST API'],
    icon: 'storefront',
    accentStyle: 'red',
    ctaLabel: 'Inquire',
    contactTopic: 'Business Application Development',
    architectureOverview:
      'Specialty collectibles commerce platform prototype engineered around structured catalog indexing (expansion set, card number, rarity, finish, and condition grade) with real-time stock locking during checkout.',
    keyCapabilities: [
      'Structured multi-facet filtering by set, rarity, language, and grade',
      'Per-condition SKU inventory tracking with atomic cart reservation',
      'High-speed catalog search built on indexed FastAPI endpoints',
      'Order status tracking and seller inventory batch import',
    ],
    roleScope: 'Catalog data modeling, REST API design, and frontend prototype',
  },
];

export interface CaseStudy {
  id: string;
  domain: string;
  subtitle: string;
  title: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  contribution: string;
  outcome: string;
  tags: string[];
  featuredWide?: boolean;
  actionLabel: string;
  actionRoute: PageRoute;
  contactTopic?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-itsm',
    domain: 'IT Service Management',
    subtitle: 'Next.js · FastAPI',
    title: 'Enterprise ITSM Portal & SLA Governance',
    image: ASSETS.caseItsmPortal,
    imageAlt: 'Enterprise IT operations command center representing the ITSM Portal and SLA governance system',
    problem:
      'Fragmented email and spreadsheet support requests caused inconsistent SLA tracking and limited visibility into recurring infrastructure or SAP ERP incidents.',
    solution:
      'Architected a modular web portal with FastAPI, SQL Server, and Microsoft Entra ID SSO for centralized ticket triage, escalation alerts, and CMDB asset linkage.',
    contribution:
      'Full-stack architecture, relational database modeling, RBAC security design, and operational rollout.',
    outcome:
      'Standardized incident intake and real-time SLA visibility across plant and corporate IT teams.',
    tags: ['ITSM', 'SQL Server', 'Entra ID'],
    actionLabel: 'Explore App',
    actionRoute: 'applications',
  },
  {
    id: 'cs-sap-mes',
    domain: 'ERP & Manufacturing',
    subtitle: 'SAP PP / PM / QM',
    title: 'SAP Production & Quality Workflow Automation',
    image: ASSETS.caseManufacturingMes,
    imageAlt: 'Precision automated manufacturing facility representing SAP production and MES integration',
    problem:
      'Manual paper-based shop-floor confirmations delayed SAP PP order variance reporting by 24 hours.',
    solution:
      'Designed a REST API middleware and tablet-ready dashboard syncing production confirmations, OEE metrics, and QM inspection lots.',
    contribution:
      'Process mapping, SQL Server schema design, API integration, and user training.',
    outcome:
      'Eliminated manual re-entry errors and delivered real-time shift visibility across production lines.',
    tags: ['SAP ERP', 'React', 'SQL Server'],
    actionLabel: 'Explore App',
    actionRoute: 'applications',
  },
  {
    id: 'cs-wms',
    domain: 'Warehouse & Logistics',
    subtitle: 'SAP MM Integration',
    title: 'WMS Stock Movement & Barcode Scanning',
    image: ASSETS.caseWarehouseWms,
    imageAlt: 'Modern automated smart warehouse racking aisles representing WMS barcode scanning workflow',
    problem:
      'Warehouse bin transfers relied on spreadsheets, causing stock discrepancies during monthly cycle counts.',
    solution:
      'Architected a mobile barcode scanning app with bin-level validation and automated goods movement logs.',
    contribution:
      'End-to-end AppSheet + REST API workflow design, database modeling, and UAT rollout.',
    outcome:
      'Faster receiving and put-away cycles with traceable bin-to-bin movement history.',
    tags: ['AppSheet', 'REST API', 'PostgreSQL'],
    featuredWide: true,
    actionLabel: 'Discuss Similar Project',
    actionRoute: 'contact',
    contactTopic: 'SAP ERP & Process Integration',
  },
];

export interface ExpertiseDomain {
  title: string;
  description: string;
  icon: IconKey;
}

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    title: 'SAP ERP & Enterprise Systems',
    description: 'Functional & integration support across PP, PM, QM, MM, SD, FI, and CO modules.',
    icon: 'domain',
  },
  {
    title: 'Manufacturing Execution & MMS',
    description: 'Shop-floor MES telemetry, OEE tracking, downtime logging, and manufacturing management dashboards.',
    icon: 'manufacturing',
  },
  {
    title: 'Warehouse Management System (WMS)',
    description: 'Barcode-driven stock movement, bin transfers, receiving validation, and cycle counting.',
    icon: 'warehouse',
  },
  {
    title: 'Laboratory Information (LIMS)',
    description: 'Quality sample tracking, lab test workflows, COA verification, and batch release alignment.',
    icon: 'science',
  },
  {
    title: 'IT Service Management (ITSM)',
    description: 'Incident triage, SLA tracking, change management, and CMDB asset lifecycle workflows.',
    icon: 'support',
  },
  {
    title: 'Production Planning & Operations',
    description: 'Aligning work orders, capacity scheduling, and material availability with plant floor execution.',
    icon: 'calendar',
  },
  {
    title: 'Inventory & Material Management',
    description: 'Real-time stock visibility, lot traceability, and goods movement reconciliation.',
    icon: 'inventory',
  },
  {
    title: 'Business Application Development',
    description: 'Custom enterprise web portals, POS systems, and rapid low-code solutions using AppSheet.',
    icon: 'terminal',
  },
  {
    title: 'Database Design & Management',
    description: 'Normalized schema modeling, query tuning, and data integrity in SQL Server and PostgreSQL.',
    icon: 'database',
  },
  {
    title: 'System Integration & Automation',
    description: 'REST API bridges connecting ERP records, shop-floor telemetry, and web dashboards.',
    icon: 'hub',
  },
  {
    title: 'Business Process Improvement',
    description: 'Eliminating manual spreadsheet bottlenecks through structured digital workflows.',
    icon: 'trending',
  },
  {
    title: 'Digital Transformation',
    description: 'Modernizing legacy operations into cohesive, data-driven enterprise platforms.',
    icon: 'rocket',
  },
];

export interface TechSystemItem {
  name: string;
  role: string;
  icon: IconKey;
  highlight?: boolean;
}

export const TECH_SYSTEMS: TechSystemItem[] = [
  { name: 'SAP ERP', role: 'Enterprise Core', icon: 'domain' },
  { name: 'MES', role: 'Manufacturing', icon: 'manufacturing' },
  { name: 'WMS', role: 'Warehousing', icon: 'warehouse' },
  { name: 'LIMS', role: 'Lab Quality', icon: 'science' },
  { name: 'ITSM', role: 'IT Service', icon: 'support' },
  { name: 'React', role: 'Frontend UI', icon: 'code', highlight: true },
  { name: 'Next.js', role: 'Full-Stack Web', icon: 'web', highlight: true },
  { name: 'Python', role: 'Automation', icon: 'terminal', highlight: true },
  { name: 'FastAPI', role: 'Backend REST', icon: 'bolt', highlight: true },
  { name: 'SQL Server', role: 'Enterprise DB', icon: 'storage' },
  { name: 'PostgreSQL', role: 'Relational DB', icon: 'database' },
  { name: 'AppSheet', role: 'Mobile Apps', icon: 'smartphone' },
  { name: 'REST API', role: 'Integration', icon: 'api' },
  { name: 'Microsoft Entra ID', role: 'SSO & RBAC', icon: 'shield' },
];

export const HOME_STACK_PILLS: Array<{ label: string; highlight?: boolean }> = [
  { label: 'SAP ERP' },
  { label: 'MES' },
  { label: 'WMS' },
  { label: 'LIMS' },
  { label: 'ITSM' },
  { label: 'React', highlight: true },
  { label: 'Next.js', highlight: true },
  { label: 'Python', highlight: true },
  { label: 'FastAPI', highlight: true },
  { label: 'SQL Server' },
  { label: 'PostgreSQL' },
  { label: 'REST API' },
];

export type InsightTopic = 'all' | 'SAP' | 'Manufacturing' | 'WMS' | 'LIMS' | 'ITSM' | 'AppDev' | 'DX';

export interface InsightArticle {
  id: string;
  topic: Exclude<InsightTopic, 'all'>;
  topicLabel: string;
  readTime: string;
  title: string;
  summary: string;
  actionLabel: string;
  targetRoute: PageRoute;
  wide?: boolean;
  fullBrief: string[];
  keyTakeaways: string[];
}

export const INSIGHT_TOPICS: Array<{ id: InsightTopic; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'SAP', label: 'SAP & ERP' },
  { id: 'Manufacturing', label: 'Manufacturing' },
  { id: 'WMS', label: 'Warehouse' },
  { id: 'LIMS', label: 'Laboratory' },
  { id: 'ITSM', label: 'ITSM' },
  { id: 'AppDev', label: 'App Development' },
  { id: 'DX', label: 'Digital Transformation' },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'art-sap-pp',
    topic: 'SAP',
    topicLabel: 'SAP & ERP',
    readTime: '6 min read',
    title: 'Bridging SAP PP Order Confirmations with Shop-Floor APIs',
    summary:
      'Architectural patterns for validating production quantities and eliminating 24-hour spreadsheet lag between plant lines and ERP.',
    actionLabel: 'Read Summary',
    targetRoute: 'portfolio',
    fullBrief: [
      'When production lines record output on paper travelers and batch-key confirmations at the end of a shift or the next morning, SAP PP variance reporting, material backflushing, and ATP inventory figures always trail operational reality.',
      'A resilient integration architecture separates operator ergonomics from ERP transaction integrity. Shop-floor terminals submit structured confirmation events to a typed REST middleware backed by a staging queue, validating order status, unit-of-measure conversions, and scrap reason codes before posting into SAP.',
      'Dead-letter handling and idempotency keys ensure temporary network drops on the plant floor never create duplicate goods movements or stalled production orders.',
    ],
    keyTakeaways: [
      'Validate production order numbers, yield tolerances, and shift stamps at the edge before posting.',
      'Use an idempotent staging table so retries remain safe during network interruptions.',
      'Surface reconciliation exceptions in a dedicated supervisor queue instead of hiding them in batch logs.',
    ],
  },
  {
    id: 'art-oee',
    topic: 'Manufacturing',
    topicLabel: 'Manufacturing Technology',
    readTime: '5 min read',
    title: 'Designing Actionable OEE & Downtime Dashboards for Plant Teams',
    summary:
      'How to structure availability, performance, and quality metrics in MES interfaces so shift leads can act immediately.',
    actionLabel: 'Read Summary',
    targetRoute: 'solutions',
    fullBrief: [
      'Many OEE dashboards bury operators under composite percentages that explain what happened yesterday without clarifying what requires attention in the current hour.',
      'Effective MES screens pair the headline OEE score with immediate factor decomposition—separating planned changeover loss, unplanned micro-stops, speed derating, and scrap rejects—anchored to a consistent taxonomy of downtime reason codes.',
      'By keeping shift handoff views concise and touch-friendly, production teams log root causes consistently enough for maintenance and engineering to drive lasting improvements.',
    ],
    keyTakeaways: [
      'Display Availability, Performance, and Quality side-by-side with target variance thresholds.',
      'Limit top-level downtime reason codes to 8–12 unambiguous categories operators recognize instantly.',
      'Anchor every alert to a specific line, shift window, and active production order.',
    ],
  },
  {
    id: 'art-wms',
    topic: 'WMS',
    topicLabel: 'Warehouse Systems',
    readTime: '4 min read',
    title: 'Eliminating Cycle-Count Drift with Mobile Barcode Validation',
    summary:
      'Practical lessons from replacing manual bin-transfer spreadsheets with real-time barcode verification and PostgreSQL audit trails.',
    actionLabel: 'Read Summary',
    targetRoute: 'portfolio',
    fullBrief: [
      'Inventory drift rarely stems from a single major loss; it accumulates silently through skipped bin-transfer logs, transposed material codes, and delayed spreadsheet updates.',
      'Enforcing dual-scan validation (source bin + material lot + destination bin) inside a lightweight mobile workflow prevents transcription errors at the exact moment a pallet moves.',
      'Backing every physical movement with an append-only PostgreSQL ledger gives planners and auditors a clean, timestamped lineage compatible with SAP MM reconciliation.',
    ],
    keyTakeaways: [
      'Require both bin and lot barcode confirmation on every internal transfer.',
      'Store movements as immutable ledger entries rather than overwriting a single stock balance cell.',
      'Run rolling zone cycle counts directly from the mobile app to avoid disruptive annual freezes.',
    ],
  },
  {
    id: 'art-lims',
    topic: 'LIMS',
    topicLabel: 'Laboratory Systems',
    readTime: '5 min read',
    title: 'Aligning LIMS Batch Release Workflows with SAP QM',
    summary:
      'Structuring sample intake, test specification checks, and COA approval gates to keep quality assurance traceable.',
    actionLabel: 'Read Summary',
    targetRoute: 'solutions',
    fullBrief: [
      'Quality laboratories balance speed of batch release with strict specification compliance. Disconnected spreadsheets between lab benches and SAP QM force duplicated result transcription and lengthen quarantine holds.',
      'A structured LIMS integration links each inspection lot automatically to its sampling plan, numeric specification limits, and digital Certificate of Analysis (COA) sign-off workflow.',
      'Usage decisions flow back to ERP inventory status immediately upon approval, accelerating shipment readiness while preserving complete revision history.',
    ],
    keyTakeaways: [
      'Mirror SAP QM inspection characteristics and tolerance bounds directly in sample forms.',
      'Flag out-of-specification readings automatically for supervisor review before COA generation.',
      'Maintain immutable analyst timestamps and approval signatures for audit readiness.',
    ],
  },
  {
    id: 'art-itsm',
    topic: 'ITSM',
    topicLabel: 'IT Service Management',
    readTime: '6 min read',
    title: 'SLA Governance & CMDB Modeling for Plant & Enterprise IT',
    summary:
      'How unified ticket triage, Microsoft Entra ID RBAC, and normalized asset schemas bring clarity to IT operations.',
    actionLabel: 'Read Summary',
    targetRoute: 'portfolio',
    fullBrief: [
      'Enterprise IT teams supporting both office applications and 24/7 plant operations need clear priority separation between routine requests and line-stopping incidents.',
      'By unifying authentication through Microsoft Entra ID, mapping ticket categories to normalized CMDB configuration items, and attaching clear SLA timers, teams turn ad-hoc chat requests into measurable operational performance.',
      'Pattern analysis over linked CMDB assets quickly highlights aging hardware or recurring ERP authorization friction before outages escalate.',
    ],
    keyTakeaways: [
      'Separate incident severity definitions clearly between plant-critical systems and standard office requests.',
      'Use Entra ID groups for role-based queue access and approval delegation.',
      'Link tickets to actual CMDB asset records to expose recurring failure hotspots.',
    ],
  },
  {
    id: 'art-stack',
    topic: 'AppDev',
    topicLabel: 'Application Development',
    readTime: '5 min read',
    title: 'FastAPI + Next.js + SQL Server: A Pragmatic Enterprise Stack',
    summary:
      'Why typed Python APIs paired with modern React interfaces accelerate internal business tool delivery.',
    actionLabel: 'Read Summary',
    targetRoute: 'applications',
    fullBrief: [
      'Internal enterprise tools must coexist cleanly with existing SQL Server estates, corporate identity providers, and strict change-management cycles while still delivering modern usability.',
      'Pairing FastAPI (with Pydantic schema validation and automatic OpenAPI specs) with a strongly typed React/Next.js frontend minimizes integration ambiguity and streamlines handoffs across backend and UI contributors.',
      'Keeping business logic cleanly separated in relational views and versioned API endpoints ensures applications remain straightforward to maintain for years after rollout.',
    ],
    keyTakeaways: [
      'Generate TypeScript client types directly from OpenAPI schemas to prevent contract drift.',
      'Use strict relational foreign keys and indexed audit columns in SQL Server or PostgreSQL.',
      'Prioritize predictable, boring deployment pipelines tailored to internal IT operations teams.',
    ],
  },
  {
    id: 'art-dx',
    topic: 'DX',
    topicLabel: 'Digital Transformation',
    readTime: '7 min read',
    title: 'Connecting IT Architecture with Real Manufacturing & Business Requirements',
    summary:
      'Digital transformation succeeds when software mirrors operational reality. By mapping floor workflows before writing code, DWP Solutions delivers systems teams actually adopt.',
    actionLabel: 'Discuss With Founder',
    targetRoute: 'contact',
    wide: true,
    fullBrief: [
      'Technology initiatives rarely fail because of database engines or frontend frameworks—they stall when systems ignore the daily realities, exceptions, and shift constraints of the people using them.',
      'Every DWP Solutions engagement begins on the floor or beside the operations desk: documenting real handoffs, identifying manual reconciliation bottlenecks, and separating essential controls from unnecessary friction.',
      'Phased rollouts paired with transparent role attribution and concise training help teams move off fragile spreadsheets steadily without disrupting active production schedules.',
    ],
    keyTakeaways: [
      'Map actual operational exceptions before locking down database schemas or UI screens.',
      'Ship high-impact workflows in focused phases to earn trust and validate assumptions early.',
      'Measure success by adoption, reduced manual re-entry, and cleaner cross-system reconciliation.',
    ],
  },
];

export const CAREER_TIMELINE = [
  {
    period: 'Present · Founder & Principal Architect',
    title: 'DWP Solutions',
    description:
      'Leading enterprise application architecture, SAP ERP integration, and manufacturing digitalization initiatives.',
    highlight: true,
  },
  {
    period: 'Enterprise & Manufacturing IT',
    title: 'IT Operations & SAP Specialist',
    description:
      'Managed cross-module SAP ERP operations (PP, PM, QM, MM, SD, FI, CO), ITSM service governance, and plant-floor MES/WMS/LIMS integrations.',
    highlight: false,
  },
  {
    period: 'Application Engineering',
    title: 'Business Application Developer',
    description:
      'Designed and delivered custom internal web portals, REST APIs, and relational databases with React, Next.js, Python/FastAPI, SQL Server, and PostgreSQL.',
    highlight: false,
  },
];

export const CONTACT_TOPICS = [
  'Business Application Development',
  'SAP ERP & Process Integration',
  'IT Service Management / Operations',
  'General Collaboration',
];
