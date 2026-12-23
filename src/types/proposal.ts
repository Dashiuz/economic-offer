export type CategoryId =
  | "biometria-acceso"
  | "lpr-videovigilancia"
  | "hikcentral-control"
  | "infraestructura-ups"
  | "ingenieria-implementacion";

export interface QuoteCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  tagline: string;
  accent: "gold" | "cyan" | "emerald";
}

export interface QuoteItem {
  id: number;
  ref: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  category: CategoryId;
  imagePath: string;
  datasheetLabel?: string;
  datasheetUrl?: string;
  highlight?: boolean;
}

export interface HeroMetric {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  displayOverride?: string;
  label: string;
  detail: string;
  accent: "gold" | "cyan" | "emerald";
}

export interface BeforeAfterCase {
  id: string;
  badge: string;
  title: string;
  location: string;
  beforeTitle: string;
  beforeSummary: string;
  afterTitle: string;
  afterSummary: string;
  impactMetric: string;
  addedValueNote?: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeBadge?: string;
  afterBadge?: string;
  mode: "slider" | "split";
}

export interface ScheduleWeek {
  weekNumber: number;
  title: string;
  phaseLabel: string;
  phaseAccent: "cyan" | "emerald" | "gold";
  startDayOffset: number;
  endDayOffset: number;
  deliverable: string;
  activities: string[];
}

export interface GanttActivity {
  id: string;
  label: string;
  phase: "infraestructura" | "instalacion" | "software";
  weeks: number[];
}

export interface ScheduleMilestone {
  dayOffset: number;
  label: string;
  percentage: number;
}

export interface FacialDistributionRow {
  location: string;
  quantity: number;
}

export interface BuildingZone {
  id: string;
  number: string;
  name: string;
  shortLabel: string;
  headline: string;
  description: string;
  currentPain: string;
  solutionFlow: string[];
  hardwareSummary: { label: string; quantity: string }[];
  gallery: {
    src: string;
    caption: string;
    alt: string;
  }[];
}

export interface EngineeringPillar {
  id: string;
  title: string;
  model: string;
  metric: string;
  description: string;
  accent: "gold" | "cyan" | "emerald";
}

export interface ProviderInfo {
  brandName: string;
  legalName: string;
  representative: string;
  role: string;
  address: string;
  phone: string;
  phoneFormatted: string;
  whatsappUrl: string;
  email: string;
  logoPath: string;
}

export interface BankAccountInfo {
  bank: string;
  accountType: string;
  accountNumber: string;
  holder: string;
  nit?: string;
}

export interface QuoteMetadata {
  quoteNumber: string;
  projectTitle: string;
  date: string;
  validityDays: number;
  client: {
    building: string;
    attention: string;
    audience: string;
    address: string;
    stratum: string;
  };
  provider: ProviderInfo;
}

export interface HeroContent {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  summary: string;
  highlights: string[];
  facadeImage: string;
  facadeAlt: string;
  facadeCaption: string;
}

export interface ZonesContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  zones: BuildingZone[];
  blueprint?: {
    image: string;
    alt: string;
    eyebrow: string;
    title: string;
    description: string;
  };
}

export interface FinancialSummary {
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  discountedSubtotal: number;
  ivaRate: number;
  ivaAmount: number;
  total: number;
  grossTotalWithoutDiscount: number;
  totalSavings: number;
  advance50Percent: number;
  balance50Percent: number;
}

export interface ClarificationsContent {
  priorityLabel: string;
  items: { number: number; text: string }[];
}

export interface PaymentPhase {
  step: string;
  percentage: string;
  title: string;
  amount: number;
  note: string;
}

export interface CommercialTermsContent {
  paymentScheme: {
    badge: string;
    title: string;
    subtitle: string;
    taxNote: string;
    bankAccount: BankAccountInfo;
    phases: PaymentPhase[];
  };
  warranty: {
    duration: string;
    description: string;
    exclusions: string;
  };
  validity: {
    days: number;
    description: string;
  };
  scopeDelimitation: {
    title: string;
    description: string;
  };
}

export interface ImplementationScheduleContent {
  totalWeeks: number;
  totalDays: number;
  defaultStartDate: string;
  introNote: string;
  storageNote: string;
  timeDistribution: {
    label: string;
    percentage: number;
    accent: "cyan" | "emerald" | "gold";
  }[];
  ganttActivities: GanttActivity[];
  milestones: ScheduleMilestone[];
  milestonesFootnote: string;
  facialDistribution?: FacialDistributionRow[];
  generalConsiderations: string[];
  startRequirements: string[];
  weeks: ScheduleWeek[];
  commitments: {
    enrollmentSessions: {
      title: string;
      description: string;
    };
    addedValueWindow: {
      title: string;
      description: string;
    };
    cybersecurity: {
      title: string;
      description: string;
    };
    postSaleSupport: {
      title: string;
      priceLabel: string;
      description: string;
    };
    projectCloseout: {
      title: string;
      description: string;
    };
    alertsAndSiren: {
      title: string;
      description: string;
    };
  };
}

export interface ClientCatalogEntry {
  slug: string;
  name: string;
  subtitle: string;
  quoteNumber: string;
  date: string;
  status: "active" | "draft";
  template: "luxury" | "integral-luxury" | "draft";
  totalAmount?: number;
  itemCount?: number;
  paymentSchemeLabel?: string;
  thumbnail?: string;
  address?: string;
}

export interface DiagnosticMonitorRow {
  monitor: string;
  active: string;
  activeTone: "ok" | "warn" | "fail";
  failures: string;
  finding: string;
}

export interface DiagnosticAlert {
  id: string;
  severity: "critical" | "warning" | "compliance";
  title: string;
  description: string;
}

export interface CctvDiagnosticData {
  totalReported: number;
  operationalCount: number;
  operationalPercent: number;
  stableCount: number;
  intermittentCount: number;
  intermittentNote: string;
  outOfServiceCount: number;
  outOfServicePercent: number;
  explicitFailures: number;
  missingOrBlack: number;
  monitors: DiagnosticMonitorRow[];
  alerts: DiagnosticAlert[];
  comparison: { current: string; proposed: string }[];
}

export interface TechnicalMediaMetric {
  label: string;
  value: string;
  tone?: "neutral" | "emerald" | "cyan" | "gold";
}

export interface TechnicalMediaItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  imagePath: string;
  width: number;
  height: number;
  metrics?: TechnicalMediaMetric[];
}

export interface VehicularFocusData {
  eyebrow: string;
  title: string;
  subtitle: string;
  problems: { title: string; detail: string }[];
  solutions: { title: string; detail: string }[];
  evidences: TechnicalMediaItem[];
}

export interface InvestmentSystemItem {
  id: string;
  name: string;
  category: "hw" | "obra";
  isTop3: boolean;
  subtotal: number;
  percentage: number;
  accentColor: string;
  bullets: string[];
}

export interface IntegralFinancialSummary {
  subtotal: number;
  ivaRate: number;
  ivaAmount: number;
  total: number;
  advance50Percent: number;
  balance50Percent: number;
  apartmentsCount: number;
  totalPerApartment: number;
  installmentPerApartment: number;
  top3Percentage: number;
}

export interface OverlappingGanttPhase {
  id: string;
  code: string;
  title: string;
  weeks: number[];
  accent: "emerald" | "cyan" | "gold";
  deliverables: string[];
}

export interface IntegralScheduleData {
  totalDays: number;
  totalWeeks: number;
  defaultStartDate: string;
  holidayNote: string;
  originalReferenceNote: string;
  phases: OverlappingGanttPhase[];
}

export interface FixedPriceGuaranteeData {
  title: string;
  statement: string;
  exclusionNote: string;
}

export interface IntegralCommercialTerms {
  paymentSchemeTitle: string;
  paymentSchemeSubtitle: string;
  taxNote: string;
  validityNote: string;
  bankAccount: BankAccountInfo;
  guarantee: FixedPriceGuaranteeData;
  phases: PaymentPhase[];
}

export interface IntegralLuxuryProposalData {
  slug: string;
  template: "integral-luxury";
  metadata: QuoteMetadata;
  clientLogoPath: string;
  propertyStats: string;
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroSummary: string;
  heroMetrics: HeroMetric[];
  cctvDiagnostic: CctvDiagnosticData;
  vehicularFocus: VehicularFocusData;
  blueprints: TechnicalMediaItem[];
  beforeAfterAnexos: TechnicalMediaItem[];
  investmentSystems: InvestmentSystemItem[];
  financialSummary: IntegralFinancialSummary;
  schedule: IntegralScheduleData;
  commercialTerms: IntegralCommercialTerms;
}

export interface LuxuryProposalData {
  slug: string;
  template: "luxury";
  metadata: QuoteMetadata;
  hero: HeroContent;
  heroMetrics: HeroMetric[];
  beforeAfter?: BeforeAfterCase[];
  zones?: ZonesContent;
  engineeringPillars?: EngineeringPillar[];
  categories: QuoteCategory[];
  items: QuoteItem[];
  financialSummary: FinancialSummary;
  clarifications?: ClarificationsContent;
  schedule?: ImplementationScheduleContent;
  commercialTerms: CommercialTermsContent;
}

export interface DraftProposalData {
  slug: string;
  template: "draft";
  name: string;
  subtitle: string;
  description: string;
  provider: ProviderInfo;
}

export type ClientProposal =
  | LuxuryProposalData
  | IntegralLuxuryProposalData
  | DraftProposalData;
