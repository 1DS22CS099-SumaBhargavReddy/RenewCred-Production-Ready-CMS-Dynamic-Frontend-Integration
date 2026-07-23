const Page = require('../models/Page');
const { getIsInMemoryFallback } = require('../config/db.js');

// Seed sample dynamic blocks for RenewCred CMS
const defaultSamplePages = [
  {
    _id: 'page_home_demo',
    id: 'page_home_demo',
    title: 'RenewCred Decoupled CMS Documentation & Architecture Guide',
    slug: 'home',
    description: 'Overview of block-based rich text rendering, math formulas, tables, and nested structures.',
    status: 'published',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    blocks: [
      {
        _id: 'blk_1',
        type: 'header',
        order: 0,
        data: {
          level: 1,
          text: 'Enterprise Headless Content Management System'
        }
      },
      {
        _id: 'blk_2',
        type: 'paragraph',
        order: 1,
        data: {
          text: 'Welcome to the RenewCred production-ready Content Management System. This architecture decouples content storage and block-based JSON serialization from frontend layout rendering.'
        }
      },
      {
        _id: 'blk_3',
        type: 'header',
        order: 2,
        data: {
          level: 2,
          text: 'Key Platform Specifications'
        }
      },
      {
        _id: 'blk_4',
        type: 'list',
        order: 3,
        data: {
          style: 'bullet',
          items: [
            'Decoupled RESTful API with express middleware guards',
            'Structured block-based JSON content model instead of brittle raw HTML',
            'Full support for complex tables with dynamic headers and rows',
            'Integrated LaTeX mathematical typesetting parsed via KaTeX',
            'Redux Toolkit state management on Admin Panel with JWT persistence'
          ]
        }
      },
      {
        _id: 'blk_5',
        type: 'header',
        order: 4,
        data: {
          level: 2,
          text: 'Performance Metrics & Benchmark Bench'
        }
      },
      {
        _id: 'blk_6',
        type: 'table',
        order: 5,
        data: {
          headers: ['Metric Parameter', 'Target Benchmark', 'Measured Performance', 'Status'],
          rows: [
            ['API Endpoint Latency', '< 100 ms', '24 ms', 'Optimal'],
            ['KaTeX Math Render Time', '< 15 ms', '3 ms', 'Passed'],
            ['CMS Payload Size', '< 50 KB', '4.2 KB', 'Optimal'],
            ['Authentication Guard', 'JWT Verification', '256-bit Signature', 'Secured']
          ]
        }
      },
      {
        _id: 'blk_7',
        type: 'header',
        order: 6,
        data: {
          level: 2,
          text: 'Mathematical Equations & Theoretical Formulations'
        }
      },
      {
        _id: 'blk_8',
        type: 'equation',
        order: 7,
        data: {
          equation: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)',
          displayMode: true,
          caption: 'Fundamental Theorem of Calculus'
        }
      },
      {
        _id: 'blk_9',
        type: 'equation',
        order: 8,
        data: {
          equation: 'E = m c^2 \\quad \\text{and} \\quad i\\hbar \\frac{\\partial}{\\partial t}\\Psi(\\mathbf{r},t) = \\hat{H}\\Psi(\\mathbf{r},t)',
          displayMode: true,
          caption: 'Mass-Energy Equivalence & Schrödinger Time-Dependent Wave Equation'
        }
      },
      {
        _id: 'blk_10',
        type: 'documentation',
        order: 9,
        data: {
          title: 'System Deployment & Docker Integration',
          content: 'Run `docker-compose up --build` from the root monorepo folder. The service orchestrates MongoDB on port 27017, Node Express backend on port 5000, Admin Dashboard on port 3001, and Public Web Frontend on port 3000.'
        }
      }
    ]
  }
];

let inMemoryPages = [...defaultSamplePages];

// Helper to seed Mongo DB if empty
const ensureMongoSeeded = async () => {
  const count = await Page.countDocuments();
  if (count === 0) {
    await Page.insertMany(defaultSamplePages.map(p => ({
      title: p.title,
      slug: p.slug,
      description: p.description,
      status: p.status,
      blocks: p.blocks
    })));
  }
};

// @desc    Get all pages
// @route   GET /api/v1/content/pages
// @access  Public
const getPages = async (req, res) => {
  try {
    if (getIsInMemoryFallback()) {
      return res.json({ success: true, count: inMemoryPages.length, data: inMemoryPages });
    }

    await ensureMongoSeeded();
    const pages = await Page.find().sort({ updatedAt: -1 });
    res.json({ success: true, count: pages.length, data: pages });
  } catch (error) {
    console.error('Error fetching pages:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving pages.' });
  }
};

// @desc    Get single page by slug
// @route   GET /api/v1/content/pages/:slug
// @access  Public
const getPageBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (getIsInMemoryFallback()) {
      const page = inMemoryPages.find(p => p.slug.toLowerCase() === slug.toLowerCase());
      if (!page) {
        return res.status(404).json({ success: false, message: `Page with slug '${slug}' not found.` });
      }
      return res.json({ success: true, data: page });
    }

    await ensureMongoSeeded();
    const page = await Page.findOne({ slug: slug.toLowerCase() });
    if (!page) {
      return res.status(404).json({ success: false, message: `Page with slug '${slug}' not found.` });
    }

    res.json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving page.' });
  }
};

// @desc    Create new page
// @route   POST /api/v1/content/pages
// @access  Private
const createPage = async (req, res) => {
  try {
    const { title, slug, description, status, blocks } = req.body;

    if (!title || !slug) {
      return res.status(400).json({ success: false, message: 'Title and slug are required fields.' });
    }

    const normalizedSlug = slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-');

    if (getIsInMemoryFallback()) {
      const existing = inMemoryPages.find(p => p.slug === normalizedSlug);
      if (existing) {
        return res.status(400).json({ success: false, message: 'A page with this slug already exists.' });
      }
      const newPage = {
        _id: 'page_' + Date.now(),
        id: 'page_' + Date.now(),
        title,
        slug: normalizedSlug,
        description: description || '',
        status: status || 'published',
        blocks: blocks || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      inMemoryPages.unshift(newPage);
      return res.status(201).json({ success: true, data: newPage });
    }

    const existingPage = await Page.findOne({ slug: normalizedSlug });
    if (existingPage) {
      return res.status(400).json({ success: false, message: 'A page with this slug already exists.' });
    }

    const newPage = await Page.create({
      title,
      slug: normalizedSlug,
      description,
      status: status || 'published',
      blocks: blocks || []
    });

    res.status(201).json({ success: true, data: newPage });
  } catch (error) {
    console.error('Create page error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update page
// @route   PUT /api/v1/content/pages/:id
// @access  Private
const updatePage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, description, status, blocks } = req.body;

    if (getIsInMemoryFallback()) {
      const index = inMemoryPages.findIndex(p => p._id === id || p.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Page not found.' });
      }
      inMemoryPages[index] = {
        ...inMemoryPages[index],
        title: title !== undefined ? title : inMemoryPages[index].title,
        slug: slug !== undefined ? slug.toLowerCase().trim() : inMemoryPages[index].slug,
        description: description !== undefined ? description : inMemoryPages[index].description,
        status: status !== undefined ? status : inMemoryPages[index].status,
        blocks: blocks !== undefined ? blocks : inMemoryPages[index].blocks,
        updatedAt: new Date().toISOString()
      };
      return res.json({ success: true, data: inMemoryPages[index] });
    }

    const page = await Page.findById(id);
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found.' });
    }

    if (title) page.title = title;
    if (slug) page.slug = slug.toLowerCase().trim();
    if (description !== undefined) page.description = description;
    if (status) page.status = status;
    if (blocks) page.blocks = blocks;

    await page.save();
    res.json({ success: true, data: page });
  } catch (error) {
    console.error('Update page error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete page
// @route   DELETE /api/v1/content/pages/:id
// @access  Private
const deletePage = async (req, res) => {
  try {
    const { id } = req.params;

    if (getIsInMemoryFallback()) {
      inMemoryPages = inMemoryPages.filter(p => p._id !== id && p.id !== id);
      return res.json({ success: true, message: 'Page deleted successfully.' });
    }

    const page = await Page.findByIdAndDelete(id);
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found.' });
    }

    res.json({ success: true, message: 'Page deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getPages,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
};
