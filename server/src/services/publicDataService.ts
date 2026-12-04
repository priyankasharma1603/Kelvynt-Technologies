import { InsightModel } from '../models/InsightModel';
import { PortfolioModel } from '../models/PortfolioModel';
import { ProgramModel } from '../models/ProgramModel';
import { ServiceModel } from '../models/ServiceModel';
import { SitePageModel, SiteSettingsModel } from '../models/SiteConfigModels';
import type {
  InsightArticleDTO,
  PortfolioProjectDTO,
  ProgramDTO,
  ServiceDTO,
  SitePageDTO,
  SiteSettingsDTO,
} from '@/types';

function toPlainJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function sanitizePortfolioForPublic(doc: PortfolioProjectDTO): PortfolioProjectDTO {
  return {
    ...doc,
    clientName: doc.clientPermissionVerified ? doc.clientName : undefined,
    clientLogoUrl: doc.clientPermissionVerified ? doc.clientLogoUrl : undefined,
    clientLogoAlt: doc.clientPermissionVerified ? doc.clientLogoAlt : undefined,
    liveWebsiteUrl: doc.liveWebsiteAuthorized ? doc.liveWebsiteUrl : undefined,
    measurableOutcomes: doc.outcomesVerified ? doc.measurableOutcomes : doc.measurableOutcomes,
    testimonial:
      doc.testimonial && doc.testimonial.permissionVerified ? doc.testimonial : undefined,
  };
}

export async function queryPublicSettings(): Promise<SiteSettingsDTO | null> {
  const settings = await SiteSettingsModel.findOne({ singletonKey: 'corporate_settings' }).lean();
  if (!settings) return null;
  const plain = toPlainJson(settings) as unknown as SiteSettingsDTO;
  return {
    ...plain,
    formOptions: {
      ...plain.formOptions,
      // Never expose internal staff recipient emails publicly
      notificationRecipients: [],
    },
  };
}

export async function queryPublicServices(): Promise<ServiceDTO[]> {
  const services = await ServiceModel.find({ status: 'published' })
    .sort({ displayOrder: 1, title: 1 })
    .lean();
  return toPlainJson(services) as unknown as ServiceDTO[];
}

export async function queryPublicServiceBySlug(slug: string): Promise<ServiceDTO | null> {
  const service = await ServiceModel.findOne({
    slug: slug.toLowerCase(),
    status: 'published',
  }).lean();
  return service ? (toPlainJson(service) as unknown as ServiceDTO) : null;
}

export async function queryPublicPortfolio(): Promise<PortfolioProjectDTO[]> {
  const items = await PortfolioModel.find({ status: 'published' })
    .sort({ featured: -1, completionDate: -1 })
    .lean();
  return toPlainJson(items).map((item) =>
    sanitizePortfolioForPublic(item as unknown as PortfolioProjectDTO)
  );
}

export async function queryPublicPortfolioBySlug(
  slug: string
): Promise<PortfolioProjectDTO | null> {
  const item = await PortfolioModel.findOne({
    slug: slug.toLowerCase(),
    status: 'published',
  }).lean();
  return item
    ? sanitizePortfolioForPublic(toPlainJson(item) as unknown as PortfolioProjectDTO)
    : null;
}

export async function queryPublicPrograms(): Promise<ProgramDTO[]> {
  const programs = await ProgramModel.find({ status: 'published' })
    .sort({ featured: -1, title: 1 })
    .lean();
  return toPlainJson(programs) as unknown as ProgramDTO[];
}

export async function queryPublicProgramBySlug(slug: string): Promise<ProgramDTO | null> {
  const program = await ProgramModel.findOne({
    slug: slug.toLowerCase(),
    status: 'published',
  }).lean();
  return program ? (toPlainJson(program) as unknown as ProgramDTO) : null;
}

export async function queryPublicInsights(
  category?: string,
  queryText?: string
): Promise<InsightArticleDTO[]> {
  const cleanCategory = typeof category === 'string' ? category.trim() : '';
  const cleanQuery = typeof queryText === 'string' ? queryText.trim() : '';

  const filter: Record<string, unknown> = { status: 'published' };
  if (cleanCategory && cleanCategory !== 'All') {
    filter.category = cleanCategory;
  }
  if (cleanQuery) {
    const escaped = cleanQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    filter.$or = [{ title: regex }, { excerpt: regex }, { tags: regex }];
  }

  const articles = await InsightModel.find(filter).sort({ publishedDate: -1 }).lean();
  return toPlainJson(articles) as unknown as InsightArticleDTO[];
}

export async function queryPublicInsightBySlug(
  slug: string
): Promise<{ article: InsightArticleDTO; related: InsightArticleDTO[] } | null> {
  const article = await InsightModel.findOne({
    slug: slug.toLowerCase(),
    status: 'published',
  }).lean();
  if (!article) return null;

  const related = await InsightModel.find({
    slug: { $in: article.relatedSlugs || [], $ne: article.slug },
    status: 'published',
  })
    .limit(3)
    .lean();

  return {
    article: toPlainJson(article) as unknown as InsightArticleDTO,
    related: toPlainJson(related) as unknown as InsightArticleDTO[],
  };
}

export async function queryPublicPage(slug: string): Promise<SitePageDTO | null> {
  const page = await SitePageModel.findOne({
    slug: slug.toLowerCase(),
    status: 'published',
  }).lean();
  if (!page) return null;
  const plain = toPlainJson(page) as unknown as SitePageDTO;
  return {
    ...plain,
    teamMembers: (plain.teamMembers || []).filter((m) => m.approvedForPublic === true),
  };
}
