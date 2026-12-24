export type ProjectCategory =
  | 'Solar Pumping'
  | 'Deep Wells'
  | 'Electromechanical'
  | 'Solar Systems';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  wellDepth: string;
  capacity: string;
  client: string;
  year: string;
  image: string;
  summary: string;
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  tagline: string;
  headline: string;
  subheadline: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  telegram: string;
  email: string;
  address: string;
  contractorGrade: string;
  licenseNo: string;
  businessLicenseImage: string;
}

export interface KeyFigure {
  id: string;
  value: string;
  label: string;
}

export interface MainServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  path: string;
  image: string;
  tag: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
}

export interface LicenseItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  detail: string;
}

export interface ImageSlot {
  src: string;
  alt: string;
}

export interface CapabilityBar {
  id: string;
  label: string;
  pct: number;
}

export interface HomePageContent {
  heroTitle: string;
  heroBadgeTag: string;
  heroBadgeText: string;
  heroPrimaryBtn: string;
  heroSecondaryBtn: string;
  heroImages: [ImageSlot, ImageSlot, ImageSlot, ImageSlot];
  tickerItems: string[];
  aboutImages: [ImageSlot, ImageSlot];
  aboutBadgeTop: string;
  aboutBadgeBottom: string;
  aboutEyebrow: string;
  aboutTitle: string;
  aboutDescription: string;
  capabilityBars: CapabilityBar[];
  aboutButtonLabel: string;
  servicesEyebrow: string;
  servicesTitle: string;
  servicesButtonLabel: string;
  ctaTitle: string;
}

export interface ShowcaseMetric {
  value: string;
  label: string;
}

export interface FeatureCardItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
  highlight: boolean;
}

export interface WorkflowStepItem {
  id: string;
  step: string;
  title: string;
  desc: string;
}

export interface SolarPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  showcaseLabel: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcaseMetrics: [ShowcaseMetric, ShowcaseMetric, ShowcaseMetric];
  introEyebrow: string;
  introTitle: string;
  introDescription: string;
  highlights: string[];
  cards: FeatureCardItem[];
  workflowTitle: string;
  workflowSteps: WorkflowStepItem[];
  ctaTitle: string;
}

export interface WaterPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  introEyebrow: string;
  introTitle: string;
  introDescription: string;
  highlights: string[];
  showcaseLabel: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcaseMetrics: [ShowcaseMetric, ShowcaseMetric, ShowcaseMetric];
  cards: FeatureCardItem[];
  ctaTitle: string;
}

export interface ConsultancyServiceItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface ConsultancyPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  showcaseLabel: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcaseMetrics: [ShowcaseMetric, ShowcaseMetric, ShowcaseMetric];
  introEyebrow: string;
  introTitle: string;
  introDescription: string;
  services: ConsultancyServiceItem[];
  ctaTitle: string;
}

export interface SupportPhaseItem {
  id: string;
  icon: string;
  tag: string;
  title: string;
  points: string[];
}

export interface SupportPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  phases: SupportPhaseItem[];
  ctaTitle: string;
}

export interface AboutPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  storyEyebrow: string;
  storyTitle: string;
  storyParagraphs: string[];
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  ctaTitle: string;
}

export interface SectorItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  desc: string;
  deliverables: string[];
  highlight: boolean;
}

export interface WhoWeServePageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  sectors: SectorItem[];
  ctaTitle: string;
}

export interface ProjectsPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaTitle: string;
}

export interface ContactPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  formEyebrow: string;
  formTitle: string;
  recipientEmail: string;
  serviceOptions: string[];
  channelsEyebrow: string;
  channelsTitle: string;
  mapCoordinatesLabel: string;
  mapUrl: string;
}

export interface CTAContent {
  eyebrow: string;
  defaultTitle: string;
  description: string;
  defaultButtonLabel: string;
  image: string;
  imageAlt: string;
}

export interface SiteContent {
  companyInfo: CompanyInfo;
  keyFigures: KeyFigure[];
  mainServices: MainServiceItem[];
  teamMembers: TeamMember[];
  licenses: LicenseItem[];
  projects: ProjectItem[];
  homePage: HomePageContent;
  solarPage: SolarPageContent;
  waterPage: WaterPageContent;
  consultancyPage: ConsultancyPageContent;
  supportPage: SupportPageContent;
  aboutPage: AboutPageContent;
  whoWeServePage: WhoWeServePageContent;
  projectsPage: ProjectsPageContent;
  contactPage: ContactPageContent;
  ctaSection: CTAContent;
}

export type LeadStatus =
  | 'New'
  | 'Survey Scheduled'
  | 'BoQ / Quote Sent'
  | 'Won'
  | 'Archived';

export interface LeadInquiry {
  id: string;
  createdAt: string;
  name: string;
  organization: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  capacityOrDepth: string;
  notes: string;
  status: LeadStatus;
  internalNotes: string;
  source: 'Website Form' | 'Manual Entry' | 'Sample Lead';
  emailRelayStatus?: 'delivered' | 'local-only';
}
