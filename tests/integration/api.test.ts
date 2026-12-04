import fs from 'fs';
import path from 'path';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createExpressApp } from '@/server/src/app';
import { connectDatabase, disconnectDatabase } from '@/server/src/config/db';
import { env } from '@/server/src/config/env';
import { getEmbeddedExpressUrl } from '@/server/src/embedded';
import { ActivityLogModel } from '@/server/src/models/AdminModels';
import { EnquiryModel } from '@/server/src/models/EnquiryModel';
import { PortfolioModel } from '@/server/src/models/PortfolioModel';
import { seedInitialData } from '@/server/src/services/seedService';

let mongoServer: MongoMemoryServer;
let app: ReturnType<typeof createExpressApp>;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({
    instance: { dbName: 'kelvynt_test_suite' },
  });
  await connectDatabase(mongoServer.getUri());
  await seedInitialData();
  app = createExpressApp();
});

afterAll(async () => {
  await disconnectDatabase();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Public Corporate API & Data Governance', () => {
  it('returns health status and seeded public catalogue without exposing staff recipients', async () => {
    const health = await request(app).get('/api/v1/health');
    expect(health.status).toBe(200);
    expect(health.body.status).toBe('ok');

    const settings = await request(app).get('/api/v1/public/settings');
    expect(settings.status).toBe(200);
    expect(settings.body.companyName).toBe('KELVYNT Technologies');
    expect(settings.body.formOptions.notificationRecipients).toEqual([]);

    const services = await request(app).get('/api/v1/public/services');
    expect(services.status).toBe(200);
    expect(services.body.length).toBe(8);

    const programs = await request(app).get('/api/v1/public/programs');
    expect(programs.status).toBe(200);
    expect(programs.body.length).toBeGreaterThanOrEqual(3);

    const insights = await request(app).get('/api/v1/public/insights?category=Career%20Development');
    expect(insights.status).toBe(200);
    expect(insights.body.length).toBeGreaterThanOrEqual(1);
  });

  it('strips unverified client metadata and hides draft portfolio items from public endpoints', async () => {
    await PortfolioModel.create({
      slug: 'draft-secret-project',
      title: 'Internal Draft Client Case',
      category: 'Software Development',
      industry: 'Logistics',
      shortSummary: 'Draft summary',
      challenge: 'Draft challenge',
      objectives: ['Objective'],
      solution: 'Draft solution',
      deliveredScope: ['Scope'],
      technologies: ['Next.js'],
      projectStatus: 'Draft',
      completionDate: '2026-12',
      entryType: 'client_case_study',
      clientPermissionVerified: false,
      clientName: 'Confidential Client Name',
      liveWebsiteAuthorized: false,
      liveWebsiteUrl: 'https://private.internal.example',
      screenshots: [{ url: '/images/blueprint-corporate-platform.svg', alt: 'Diagram' }],
      measurableOutcomes: ['Verified metric'],
      outcomesVerified: false,
      status: 'draft',
      seoTitle: 'Draft SEO',
      metaDescription: 'Draft Meta',
    });

    const publicList = await request(app).get('/api/v1/public/portfolio');
    expect(publicList.status).toBe(200);
    expect(
      publicList.body.some((item: { slug: string }) => item.slug === 'draft-secret-project')
    ).toBe(false);

    const draftFetch = await request(app).get('/api/v1/public/portfolio/draft-secret-project');
    expect(draftFetch.status).toBe(404);
  });

  it('does not expose any student portal registration or student data collections', async () => {
    const collections = await mongoose.connection.db!.listCollections().toArray();
    const names = collections.map((c) => c.name.toLowerCase());
    expect(names.some((n) => n.includes('student'))).toBe(false);

    const fakeStudentEndpoint = await request(app).post('/api/v1/students/register').send({});
    expect(fakeStudentEndpoint.status).toBe(404);
  });
});

describe('Enquiry Submission Workflows & Negative Validation Tests', () => {
  it('accepts project enquiry with valid PDF attachment and stores it securely', async () => {
    const res = await request(app)
      .post('/api/v1/enquiries/project')
      .field('fullName', 'Vikram Mehta')
      .field('email', 'vikram@business.example')
      .field('countryCode', '+91')
      .field('phone', '9811122233')
      .field('companyName', 'Mehta Systems')
      .field('serviceType', 'Web Development')
      .field('budgetRange', 'Mid-Scale Delivery')
      .field('expectedTimeline', 'Standard (1–2 months)')
      .field('projectBrief', 'Building a multi-region B2B corporate platform in Next.js.')
      .field('sourcePage', '/services/web-development')
      .field('privacyConsent', 'true')
      .field('websiteUrlHoneypot', '')
      .attach('attachment', Buffer.from('%PDF-1.4 valid rfp'), {
        filename: 'rfp-brief.pdf',
        contentType: 'application/pdf',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.referenceId).toBeTruthy();

    const stored = await EnquiryModel.findById(res.body.referenceId).lean();
    expect(stored?.status).toBe('New');
    expect(stored?.attachment?.originalName).toBe('rfp-brief.pdf');
  });

  it('rejects project enquiry with spoofed PDF attachment bytes', async () => {
    const res = await request(app)
      .post('/api/v1/enquiries/project')
      .field('fullName', 'Spoof Tester')
      .field('email', 'spoof@test.example')
      .field('serviceType', 'Web Development')
      .field('projectBrief', 'Testing strict magic-byte validation on uploaded files.')
      .field('privacyConsent', 'true')
      .attach('attachment', Buffer.from('MZ\x90\x00not-a-real-pdf'), {
        filename: 'malware.pdf',
        contentType: 'application/pdf',
      });

    expect(res.status).toBe(400);
    expect(res.body.fieldErrors.attachment).toBeTruthy();
  });

  it('accepts general, college, and program enquiries and rejects invalid inputs', async () => {
    const generalOk = await request(app).post('/api/v1/enquiries/general').send({
      fullName: 'Neha Verma',
      email: 'neha@example.com',
      subject: 'Advisory call request',
      message: 'Would like to discuss a potential technology consulting collaboration.',
      privacyConsent: true,
    });
    expect(generalOk.status).toBe(201);

    const collegeOk = await request(app).post('/api/v1/enquiries/college').send({
      contactPerson: 'Prof. Kulkarni',
      institutionName: 'National Institute Demo',
      officialEmail: 'placement@nid.edu',
      countryCode: '+91',
      phone: '9822001122',
      collaborationType: 'College Group Cohort (Technical + Career Readiness)',
      audienceGroup: '3rd Year B.Tech',
      estimatedScale: '150 students',
      message: 'Requesting workshop format and schedule options for January semester.',
      privacyConsent: true,
    });
    expect(collegeOk.status).toBe(201);

    const programBad = await request(app).post('/api/v1/enquiries/program').send({
      fullName: 'Ananya',
      email: 'ananya@example.com',
      programSlug: 'core-career-development-program',
      message: 'Looking for batch timings.',
      privacyConsent: true,
      enquiryAcknowledgement: false,
    });
    expect(programBad.status).toBe(400);

    const programOk = await request(app).post('/api/v1/enquiries/program').send({
      fullName: 'Ananya',
      email: 'ananya@example.com',
      programSlug: 'core-career-development-program',
      educationLevel: 'Second-Year Student',
      message: 'Please share upcoming weekend cohort details and confirmed fees.',
      privacyConsent: true,
      enquiryAcknowledgement: true,
    });
    expect(programOk.status).toBe(201);
  });
});

describe('Admin Authentication, Role-Based Access Control (RBAC) & Audit Logs', () => {
  it('blocks unauthenticated access to protected admin routes', async () => {
    const res = await request(app).get('/api/v1/admin/enquiries');
    expect(res.status).toBe(401);
  });

  it('enforces Super Admin, Content Editor, and Enquiry Manager RBAC boundaries', async () => {
    const superAgent = request.agent(app);
    const loginSuper = await superAgent.post('/api/v1/auth/login').send({
      email: process.env.ADMIN_SEED_EMAIL || 'admin@kelvynt.local',
      password: process.env.ADMIN_SEED_PASSWORD || 'ChangeMe!2026',
    });
    expect(loginSuper.status).toBe(200);
    expect(loginSuper.body.user.role).toBe('Super Admin');

    const createEditor = await superAgent.post('/api/v1/admin/users').send({
      name: 'Editor User',
      email: 'editor@kelvynt.local',
      password: 'EditorPass!2026',
      role: 'Content Editor',
    });
    expect(createEditor.status).toBe(201);

    const createEnquiryMgr = await superAgent.post('/api/v1/admin/users').send({
      name: 'Enquiry Lead',
      email: 'enquiries-mgr@kelvynt.local',
      password: 'EnquiryPass!2026',
      role: 'Enquiry Manager',
    });
    expect(createEnquiryMgr.status).toBe(201);

    const editorAgent = request.agent(app);
    await editorAgent.post('/api/v1/auth/login').send({
      email: 'editor@kelvynt.local',
      password: 'EditorPass!2026',
    });

    const createDraft = await editorAgent.post('/api/v1/admin/insights').send({
      slug: 'editor-draft-article',
      title: 'Draft Editorial Check',
      category: 'Web Engineering',
      excerpt: 'Testing editorial workflow.',
      body: ['Draft paragraph one.'],
      authorName: 'Editor User',
      publishedDate: '2026-12-03',
      coverImageUrl: '/images/insight-web-engineering.svg',
      coverImageAlt: 'Architecture diagram',
      status: 'draft',
      seoTitle: 'Draft SEO Title',
      metaDescription: 'Draft Meta Description',
    });
    expect(createDraft.status).toBe(201);

    const editorPreview = await editorAgent.get('/api/v1/admin/preview/insight/editor-draft-article');
    expect(editorPreview.status).toBe(200);

    const editorDeniedEnquiries = await editorAgent.get('/api/v1/admin/enquiries');
    expect(editorDeniedEnquiries.status).toBe(403);

    const editorDeniedUsers = await editorAgent.get('/api/v1/admin/users');
    expect(editorDeniedUsers.status).toBe(403);

    const mgrAgent = request.agent(app);
    await mgrAgent.post('/api/v1/auth/login').send({
      email: 'enquiries-mgr@kelvynt.local',
      password: 'EnquiryPass!2026',
    });

    const mgrList = await mgrAgent.get('/api/v1/admin/enquiries');
    expect(mgrList.status).toBe(200);
    expect(mgrList.body.length).toBeGreaterThanOrEqual(4);

    const firstEnquiryId = mgrList.body[0]._id;
    const mgrUpdate = await mgrAgent.patch(`/api/v1/admin/enquiries/${firstEnquiryId}`).send({
      status: 'Under Review',
      assignedTo: 'Enquiry Lead',
      internalNotes: 'Initial review started.',
    });
    expect(mgrUpdate.status).toBe(200);
    expect(mgrUpdate.body.status).toBe('Under Review');

    const mgrDeniedServices = await mgrAgent.get('/api/v1/admin/services');
    expect(mgrDeniedServices.status).toBe(403);

    const mgrDeniedSettings = await mgrAgent.get('/api/v1/admin/settings');
    expect(mgrDeniedSettings.status).toBe(403);

    const logs = await ActivityLogModel.find().lean();
    expect(logs.some((l) => l.action === 'CREATE_ADMIN_USER')).toBe(true);
    expect(logs.some((l) => l.action === 'CREATE_INSIGHT')).toBe(true);
    expect(logs.some((l) => l.action === 'UPDATE_ENQUIRY')).toBe(true);
  });

  it('downloads project enquiry attachments from MongoDB even without disk storage and supports embedded Express mode', async () => {
    const projectEnquiry = await EnquiryModel.findOne({ enquiryType: 'project' }).lean();
    expect(projectEnquiry?.attachment?.storedFileName).toBeTruthy();

    // Remove the local disk copy to simulate ephemeral serverless containers
    if (projectEnquiry?.attachment?.storedFileName) {
      const diskPath = path.resolve(env.uploadsDir, path.basename(projectEnquiry.attachment.storedFileName));
      if (fs.existsSync(diskPath)) {
        fs.unlinkSync(diskPath);
      }
    }

    const superAgent = request.agent(app);
    await superAgent.post('/api/v1/auth/login').send({
      email: process.env.ADMIN_SEED_EMAIL || 'admin@kelvynt.local',
      password: process.env.ADMIN_SEED_PASSWORD || 'ChangeMe!2026',
    });

    const listRes = await superAgent.get('/api/v1/admin/enquiries?type=project');
    expect(listRes.status).toBe(200);
    expect(listRes.body[0]?.attachment?.data).toBeUndefined();

    const dlRes = await superAgent.get(`/api/v1/admin/enquiries/${String(projectEnquiry!._id)}/attachment`);
    expect(dlRes.status).toBe(200);
    expect(dlRes.headers['content-disposition']).toContain('rfp-brief.pdf');

    const embeddedBaseUrl = await getEmbeddedExpressUrl();
    const healthRes = await fetch(`${embeddedBaseUrl}/api/v1/health`);
    expect(healthRes.status).toBe(200);
    const servicesRes = await fetch(`${embeddedBaseUrl}/api/v1/public/services`);
    expect(servicesRes.status).toBe(200);
    const servicesBody = (await servicesRes.json()) as unknown[];
    expect(servicesBody.length).toBe(8);
  });
});
