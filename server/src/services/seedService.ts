import bcrypt from 'bcryptjs';
import {
  initialInsights,
  initialPages,
  initialPortfolioProjects,
  initialPrograms,
  initialServices,
  initialSettings,
} from '@/content/initial-data';
import { env } from '../config/env';
import { AdminUserModel } from '../models/AdminModels';
import { InsightModel } from '../models/InsightModel';
import { PortfolioModel } from '../models/PortfolioModel';
import { ProgramModel } from '../models/ProgramModel';
import { ServiceModel } from '../models/ServiceModel';
import { SitePageModel, SiteSettingsModel } from '../models/SiteConfigModels';

export async function seedInitialData(): Promise<void> {
  const existingSettings = await SiteSettingsModel.findOne({ singletonKey: 'corporate_settings' });
  if (!existingSettings) {
    await SiteSettingsModel.create({
      singletonKey: 'corporate_settings',
      ...initialSettings,
      updatedBy: 'seed',
    });
  }

  for (const service of initialServices) {
    await ServiceModel.updateOne(
      { slug: service.slug },
      { $setOnInsert: { ...service, publishedAt: new Date().toISOString(), updatedBy: 'seed' } },
      { upsert: true }
    );
  }

  for (const project of initialPortfolioProjects) {
    await PortfolioModel.updateOne(
      { slug: project.slug },
      { $setOnInsert: { ...project, publishedAt: new Date().toISOString(), updatedBy: 'seed' } },
      { upsert: true }
    );
  }

  for (const program of initialPrograms) {
    await ProgramModel.updateOne(
      { slug: program.slug },
      { $setOnInsert: { ...program, publishedAt: new Date().toISOString(), updatedBy: 'seed' } },
      { upsert: true }
    );
  }

  for (const article of initialInsights) {
    await InsightModel.updateOne(
      { slug: article.slug },
      { $setOnInsert: { ...article, publishedAt: new Date().toISOString(), updatedBy: 'seed' } },
      { upsert: true }
    );
  }

  for (const page of initialPages) {
    await SitePageModel.updateOne(
      { slug: page.slug },
      { $setOnInsert: { ...page, updatedBy: 'seed' } },
      { upsert: true }
    );
  }

  const adminCount = await AdminUserModel.countDocuments();
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash(env.adminSeedPassword, 12);
    await AdminUserModel.create({
      name: env.adminSeedName,
      email: env.adminSeedEmail.toLowerCase(),
      passwordHash,
      role: 'Super Admin',
      active: true,
    });
    if (env.nodeEnv !== 'test') {
      console.info(`[Seed] Initialized Super Admin account (${env.adminSeedEmail}).`);
    }
  }
}
