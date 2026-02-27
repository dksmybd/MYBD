import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertSliderSchema, insertServiceSchema, insertProductSchema,
  insertCorporateGiftSchema, insertTestimonialSchema, insertCoreValueSchema,
  insertBlogPostSchema, insertFaqSchema, insertGalleryImageSchema,
  insertContactSubmissionSchema, insertPageContentSchema, insertSiteSettingSchema,
  insertPageSeoSchema,
} from "@shared/schema";
import { z } from "zod";

function requireAdmin(req: any, res: any, next: any) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (token !== process.env.ADMIN_TOKEN && token !== "admin-session-token") {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // ============= PUBLIC API (for website & mobile app) =============

  // Auth - Admin Login
  app.post("/api/auth/login", async (req, res) => {
    const { username, password } = req.body;
    const admin = await storage.getAdminByUsername(username);
    if (!admin || admin.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({ token: "admin-session-token", user: { username: admin.username } });
  });

  // Public - Sliders
  app.get("/api/sliders", async (_req, res) => {
    const data = await storage.getActiveSliders();
    res.json(data);
  });

  // Public - Services
  app.get("/api/services", async (_req, res) => {
    const data = await storage.getActiveServices();
    res.json(data);
  });

  // Public - Products
  app.get("/api/products", async (_req, res) => {
    const data = await storage.getActiveProducts();
    res.json(data);
  });

  // Public - Corporate Gifts
  app.get("/api/corporate-gifts", async (_req, res) => {
    const data = await storage.getActiveCorporateGifts();
    res.json(data);
  });

  // Public - Testimonials
  app.get("/api/testimonials", async (_req, res) => {
    const data = await storage.getActiveTestimonials();
    res.json(data);
  });

  // Public - Core Values
  app.get("/api/core-values", async (_req, res) => {
    const data = await storage.getActiveCoreValues();
    res.json(data);
  });

  // Public - Blog Posts
  app.get("/api/blog-posts", async (_req, res) => {
    const data = await storage.getPublishedBlogPosts();
    res.json(data);
  });

  app.get("/api/blog-posts/:id", async (req, res) => {
    const post = await storage.getBlogPostById(parseInt(req.params.id));
    if (!post) return res.status(404).json({ message: "Not found" });
    res.json(post);
  });

  // Public - FAQs
  app.get("/api/faqs", async (_req, res) => {
    const data = await storage.getActiveFaqs();
    res.json(data);
  });

  // Public - Gallery
  app.get("/api/gallery", async (_req, res) => {
    const data = await storage.getActiveGalleryImages();
    res.json(data);
  });

  // Public - Page Content
  app.get("/api/page-content/:page", async (req, res) => {
    const data = await storage.getPageContent(req.params.page);
    res.json(data);
  });

  // Public - Site Settings
  app.get("/api/settings", async (_req, res) => {
    const data = await storage.getAllSettings();
    res.json(data);
  });

  // Public - Contact Form Submission
  app.post("/api/contact", async (req, res) => {
    const parsed = insertContactSubmissionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    const submission = await storage.createContactSubmission(parsed.data);
    res.status(201).json(submission);
  });

  // ============= ADMIN API (protected) =============

  // Admin - Get all (includes inactive)
  app.get("/api/admin/sliders", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllSliders());
  });
  app.get("/api/admin/services", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllServices());
  });
  app.get("/api/admin/products", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllProducts());
  });
  app.get("/api/admin/corporate-gifts", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllCorporateGifts());
  });
  app.get("/api/admin/testimonials", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllTestimonials());
  });
  app.get("/api/admin/core-values", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllCoreValues());
  });
  app.get("/api/admin/blog-posts", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllBlogPosts());
  });
  app.get("/api/admin/faqs", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllFaqs());
  });
  app.get("/api/admin/gallery", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllGalleryImages());
  });
  app.get("/api/admin/contact-submissions", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllContactSubmissions());
  });
  app.get("/api/admin/page-content", requireAdmin, async (_req, res) => {
    const pages = ["home", "about", "products", "corporate-gifts", "faqs", "blog", "contact"];
    const allContent: any[] = [];
    for (const page of pages) {
      const content = await storage.getPageContent(page);
      allContent.push(...content);
    }
    res.json(allContent);
  });

  // Admin - CRUD for Sliders
  app.post("/api/admin/sliders", requireAdmin, async (req, res) => {
    const parsed = insertSliderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createSlider(parsed.data));
  });
  app.put("/api/admin/sliders/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateSlider(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/sliders/:id", requireAdmin, async (req, res) => {
    await storage.deleteSlider(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Services
  app.post("/api/admin/services", requireAdmin, async (req, res) => {
    const parsed = insertServiceSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createService(parsed.data));
  });
  app.put("/api/admin/services/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateService(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/services/:id", requireAdmin, async (req, res) => {
    await storage.deleteService(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Products
  app.post("/api/admin/products", requireAdmin, async (req, res) => {
    const parsed = insertProductSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createProduct(parsed.data));
  });
  app.put("/api/admin/products/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateProduct(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/products/:id", requireAdmin, async (req, res) => {
    await storage.deleteProduct(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Corporate Gifts
  app.post("/api/admin/corporate-gifts", requireAdmin, async (req, res) => {
    const parsed = insertCorporateGiftSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createCorporateGift(parsed.data));
  });
  app.put("/api/admin/corporate-gifts/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateCorporateGift(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/corporate-gifts/:id", requireAdmin, async (req, res) => {
    await storage.deleteCorporateGift(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Testimonials
  app.post("/api/admin/testimonials", requireAdmin, async (req, res) => {
    const parsed = insertTestimonialSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createTestimonial(parsed.data));
  });
  app.put("/api/admin/testimonials/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateTestimonial(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/testimonials/:id", requireAdmin, async (req, res) => {
    await storage.deleteTestimonial(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Core Values
  app.post("/api/admin/core-values", requireAdmin, async (req, res) => {
    const parsed = insertCoreValueSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createCoreValue(parsed.data));
  });
  app.put("/api/admin/core-values/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateCoreValue(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/core-values/:id", requireAdmin, async (req, res) => {
    await storage.deleteCoreValue(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Blog Posts
  app.post("/api/admin/blog-posts", requireAdmin, async (req, res) => {
    const parsed = insertBlogPostSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createBlogPost(parsed.data));
  });
  app.put("/api/admin/blog-posts/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateBlogPost(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/blog-posts/:id", requireAdmin, async (req, res) => {
    await storage.deleteBlogPost(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for FAQs
  app.post("/api/admin/faqs", requireAdmin, async (req, res) => {
    const parsed = insertFaqSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createFaq(parsed.data));
  });
  app.put("/api/admin/faqs/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateFaq(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/faqs/:id", requireAdmin, async (req, res) => {
    await storage.deleteFaq(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - CRUD for Gallery
  app.post("/api/admin/gallery", requireAdmin, async (req, res) => {
    const parsed = insertGalleryImageSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createGalleryImage(parsed.data));
  });
  app.put("/api/admin/gallery/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateGalleryImage(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/gallery/:id", requireAdmin, async (req, res) => {
    await storage.deleteGalleryImage(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - Page Content CRUD
  app.post("/api/admin/page-content", requireAdmin, async (req, res) => {
    const parsed = insertPageContentSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.status(201).json(await storage.createContent(parsed.data));
  });
  app.put("/api/admin/page-content/:id", requireAdmin, async (req, res) => {
    const updated = await storage.updateContent(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  });
  app.delete("/api/admin/page-content/:id", requireAdmin, async (req, res) => {
    await storage.deleteContent(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Admin - Site Settings
  app.put("/api/admin/settings", requireAdmin, async (req, res) => {
    const parsed = insertSiteSettingSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.json(await storage.upsertSetting(parsed.data));
  });

  // Admin - Contact Submissions
  app.put("/api/admin/contact-submissions/:id/read", requireAdmin, async (req, res) => {
    await storage.markContactAsRead(parseInt(req.params.id));
    res.json({ message: "Marked as read" });
  });
  app.delete("/api/admin/contact-submissions/:id", requireAdmin, async (req, res) => {
    await storage.deleteContactSubmission(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  // Public - Page SEO
  app.get("/api/page-seo/:page", async (req, res) => {
    const seo = await storage.getPageSeo(req.params.page);
    res.json(seo || {});
  });

  // Admin - Page SEO CRUD
  app.get("/api/admin/page-seo", requireAdmin, async (_req, res) => {
    res.json(await storage.getAllPageSeo());
  });
  app.put("/api/admin/page-seo", requireAdmin, async (req, res) => {
    const parsed = insertPageSeoSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
    res.json(await storage.upsertPageSeo(parsed.data));
  });
  app.delete("/api/admin/page-seo/:id", requireAdmin, async (req, res) => {
    await storage.deletePageSeo(parseInt(req.params.id));
    res.json({ message: "Deleted" });
  });

  return httpServer;
}