export type PublishStatus = 'draft' | 'published' | 'archived';

export type UserRole = 'Super Admin' | 'Content Editor' | 'Enquiry Manager';

export type EnquiryType = 'project' | 'general' | 'college' | 'program';

export type EnquiryStatus =
  | 'New'
  | 'Under Review'
  | 'Contacted'
  | 'Proposal / Details Sent'
  | 'Closed';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DeliveryStage {
  stage: string;
  description: string;
}

export interface ServiceDTO {
  _id?: string;
  slug: string;
  title: string;
  category: string;
  shortSummary: string;
  valueProposition: string;
  customerProblem: string;
  solutionApproach: string;
  whatWeDeliver: string[];
  outsideScope: string[];
  deliveryStages: DeliveryStage[];
  technologies: string[];
  deliverables: string[];
  clientInputsRequired: string[];
  faqs: FaqItem[];
  relatedCaseStudySlugs: string[];
  displayOrder: number;
  featured: boolean;
  status: PublishStatus;
  seoTitle: string;
  metaDescription: string;
  updatedBy?: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface PortfolioScreenshot {
  url: string;
  alt: string;
  caption?: string;
}

export interface PortfolioTestimonial {
  quote: string;
  author: string;
  role: string;
  permissionVerified: boolean;
}

export interface PortfolioProjectDTO {
  _id?: string;
  slug: string;
  title: string;
  category: string;
  industry: string;
  shortSummary: string;
  challenge: string;
  objectives: string[];
  solution: string;
  deliveredScope: string[];
  technologies: string[];
  projectStatus: string;
  completionDate: string;
  entryType: 'client_case_study' | 'capability_blueprint';
  clientPermissionVerified: boolean;
  clientName?: string;
  clientLogoUrl?: string;
  clientLogoAlt?: string;
  liveWebsiteUrl?: string;
  liveWebsiteAuthorized: boolean;
  screenshots: PortfolioScreenshot[];
  measurableOutcomes: string[];
  outcomesVerified: boolean;
  testimonial?: PortfolioTestimonial;
  featured: boolean;
  status: PublishStatus;
  seoTitle: string;
  metaDescription: string;
  updatedBy?: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface CareerDomainGroup {
  group: 'Technology' | 'Business and Other Careers';
  domains: string[];
}

export interface ProgramSessionItem {
  title: string;
  focus: string;
}

export interface ProgramCommercials {
  feeDisplay: string;
  exclusionsNote?: string;
  taxesNote: string;
  paymentSchedule: string;
  scholarshipsNote: string;
  refundPolicy: string;
  approvedForPublic: boolean;
}

export interface ProgramDTO {
  _id?: string;
  slug: string;
  title: string;
  programKind: 'career_discovery' | 'course';
  tagline: string;
  overview: string;
  objectives: string[];
  suitableAudience: string[];
  careerDomains: CareerDomainGroup[];
  duration: string;
  deliveryFormat: string;
  schedule: string;
  cohortDates: string;
  sessionPlan: ProgramSessionItem[];
  activities: string[];
  expertInteractionNote: string;
  sampleExercise: string;
  inclusions: string[];
  prerequisites: string;
  eligibility: string;
  capacity: string;
  enquirySteps: string[];
  commercials: ProgramCommercials;
  faqs: FaqItem[];
  responsibleDisclaimer: string;
  futurePortalUrl?: string;
  featured: boolean;
  status: PublishStatus;
  seoTitle: string;
  metaDescription: string;
  updatedBy?: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface TechnicalTrackSpec {
  id: string;
  track: string;
  coreTopics: string;
  practicalOutcome: string;
  tools: string[];
}

export interface CareerReadinessModuleSpec {
  module: string;
  coverage: string;
  expectedOutput: string;
}

export interface ProgramStageSpec {
  step: string;
  stage: string;
  focus: string;
  experience: string;
}

export interface StudentPricingTierSpec {
  slug: string;
  offer: string;
  suggestedFee: string;
  pilotHighlight?: string;
  structure: string;
  bestSuitedFor: string;
}

export interface InsightArticleDTO {
  _id?: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string[];
  authorName: string;
  authorRole: string;
  publishedDate: string;
  readingTime: string;
  coverImageUrl: string;
  coverImageAlt: string;
  tags: string[];
  relatedSlugs: string[];
  status: PublishStatus;
  seoTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  socialImageUrl?: string;
  updatedBy?: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface TeamMemberDTO {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  photoAlt: string;
  approvedForPublic: boolean;
}

export interface SitePageDTO {
  _id?: string;
  slug: string;
  title: string;
  heroHeadline: string;
  heroSubheadline: string;
  bodySections: {
    heading: string;
    content: string;
    bullets?: string[];
  }[];
  teamMembers?: TeamMemberDTO[];
  seoTitle: string;
  metaDescription: string;
  status: PublishStatus;
  updatedBy?: string;
  updatedAt?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  enabled: boolean;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export interface SiteSettingsDTO {
  _id?: string;
  companyName: string;
  tagline: string;
  brandNarrative: string;
  navigationLinks: NavLinkItem[];
  footerQuickLinks: NavLinkItem[];
  contactInfo: {
    publicEmail: string;
    publicPhone: string;
    publicWhatsApp: string;
    businessAddress: string;
    serviceArea: string;
    operatingHours: string;
    socialLinks: SocialLinkItem[];
  };
  formOptions: {
    serviceTypes: string[];
    budgetRanges: string[];
    expectedTimelines: string[];
    collaborationTypes: string[];
    requirePhoneOnProjectForm: boolean;
    requirePhoneOnProgramForm: boolean;
    notificationRecipients: string[];
    futureStudentPortalUrl: string;
  };
  seoDefaults: {
    siteTitleSuffix: string;
    defaultDescription: string;
    ogImageUrl: string;
  };
  updatedBy?: string;
  updatedAt?: string;
}

export interface EnquiryAttachmentMeta {
  originalName: string;
  storedFileName: string;
  mimeType: string;
  sizeBytes: number;
  data?: Buffer;
}

export interface EnquiryDTO {
  _id: string;
  enquiryType: EnquiryType;
  status: EnquiryStatus;
  closedReason?: string;
  assignedTo?: string;
  internalNotes?: string;
  sourcePage: string;
  fullName: string;
  email: string;
  phone?: string;
  countryCode?: string;
  organization?: string;
  subject?: string;
  serviceType?: string;
  budgetRange?: string;
  expectedTimeline?: string;
  projectBrief?: string;
  attachment?: EnquiryAttachmentMeta;
  collaborationType?: string;
  audienceGroup?: string;
  estimatedScale?: string;
  programSlug?: string;
  programTitle?: string;
  educationLevel?: string;
  city?: string;
  message: string;
  privacyConsent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserDTO {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  lastLoginAt?: string;
  createdAt: string;
}

export interface ActivityLogDTO {
  _id: string;
  actorId?: string;
  actorEmail: string;
  actorRole: UserRole | 'System';
  action: string;
  targetType: string;
  targetId?: string;
  summary: string;
  ipAddress?: string;
  createdAt: string;
}
