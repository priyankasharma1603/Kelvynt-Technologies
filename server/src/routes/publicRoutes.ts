import { Router } from 'express';
import {
  queryPublicInsightBySlug,
  queryPublicInsights,
  queryPublicPage,
  queryPublicPortfolio,
  queryPublicPortfolioBySlug,
  queryPublicProgramBySlug,
  queryPublicPrograms,
  queryPublicServiceBySlug,
  queryPublicServices,
  queryPublicSettings,
} from '../services/publicDataService';

const router = Router();

router.get('/settings', async (_req, res, next) => {
  try {
    const settings = await queryPublicSettings();
    if (!settings) {
      res.status(404).json({ error: 'Site settings not configured.' });
      return;
    }
    res.json(settings);
  } catch (err) {
    next(err);
  }
});

router.get('/services', async (_req, res, next) => {
  try {
    res.json(await queryPublicServices());
  } catch (err) {
    next(err);
  }
});

router.get('/services/:slug', async (req, res, next) => {
  try {
    const service = await queryPublicServiceBySlug(req.params.slug);
    if (!service) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    res.json(service);
  } catch (err) {
    next(err);
  }
});

router.get('/portfolio', async (_req, res, next) => {
  try {
    res.json(await queryPublicPortfolio());
  } catch (err) {
    next(err);
  }
});

router.get('/portfolio/:slug', async (req, res, next) => {
  try {
    const item = await queryPublicPortfolioBySlug(req.params.slug);
    if (!item) {
      res.status(404).json({ error: 'Portfolio entry not found.' });
      return;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

router.get('/programs', async (_req, res, next) => {
  try {
    res.json(await queryPublicPrograms());
  } catch (err) {
    next(err);
  }
});

router.get('/programs/:slug', async (req, res, next) => {
  try {
    const program = await queryPublicProgramBySlug(req.params.slug);
    if (!program) {
      res.status(404).json({ error: 'Program not found.' });
      return;
    }
    res.json(program);
  } catch (err) {
    next(err);
  }
});

router.get('/insights', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : '';
    const queryText = typeof req.query.q === 'string' ? req.query.q : '';
    res.json(await queryPublicInsights(category, queryText));
  } catch (err) {
    next(err);
  }
});

router.get('/insights/:slug', async (req, res, next) => {
  try {
    const result = await queryPublicInsightBySlug(req.params.slug);
    if (!result) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get('/pages/:slug', async (req, res, next) => {
  try {
    const page = await queryPublicPage(req.params.slug);
    if (!page) {
      res.status(404).json({ error: 'Page not found.' });
      return;
    }
    res.json(page);
  } catch (err) {
    next(err);
  }
});

export default router;
