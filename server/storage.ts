import { db } from "./db";
import { eq, asc, desc } from "drizzle-orm";
import {
  adminUsers, type AdminUser, type InsertAdminUser,
  siteSettings, type SiteSetting, type InsertSiteSetting,
  pageContent, type PageContent, type InsertPageContent,
  sliders, type Slider, type InsertSlider,
  services, type Service, type InsertService,
  products, type Product, type InsertProduct,
  corporateGifts, type CorporateGift, type InsertCorporateGift,
  testimonials, type Testimonial, type InsertTestimonial,
  coreValues, type CoreValue, type InsertCoreValue,
  blogPosts, type BlogPost, type InsertBlogPost,
  faqs, type Faq, type InsertFaq,
  galleryImages, type GalleryImage, type InsertGalleryImage,
  contactSubmissions, type ContactSubmission, type InsertContactSubmission,
  pageSeo, type PageSeo, type InsertPageSeo,
} from "@shared/schema";

export interface IStorage {
  // Admin Users
  getAdminByUsername(username: string): Promise<AdminUser | undefined>;
  createAdminUser(user: InsertAdminUser): Promise<AdminUser>;

  // Site Settings
  getAllSettings(): Promise<SiteSetting[]>;
  getSettingByKey(key: string): Promise<SiteSetting | undefined>;
  upsertSetting(setting: InsertSiteSetting): Promise<SiteSetting>;

  // Page Content
  getPageContent(page: string): Promise<PageContent[]>;
  getContentById(id: number): Promise<PageContent | undefined>;
  createContent(content: InsertPageContent): Promise<PageContent>;
  updateContent(id: number, content: Partial<InsertPageContent>): Promise<PageContent | undefined>;
  deleteContent(id: number): Promise<void>;

  // Sliders
  getAllSliders(): Promise<Slider[]>;
  getActiveSliders(): Promise<Slider[]>;
  getSliderById(id: number): Promise<Slider | undefined>;
  createSlider(slider: InsertSlider): Promise<Slider>;
  updateSlider(id: number, slider: Partial<InsertSlider>): Promise<Slider | undefined>;
  deleteSlider(id: number): Promise<void>;

  // Services
  getAllServices(): Promise<Service[]>;
  getActiveServices(): Promise<Service[]>;
  getServiceById(id: number): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: number, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: number): Promise<void>;

  // Products
  getAllProducts(): Promise<Product[]>;
  getActiveProducts(): Promise<Product[]>;
  getProductById(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<void>;

  // Corporate Gifts
  getAllCorporateGifts(): Promise<CorporateGift[]>;
  getActiveCorporateGifts(): Promise<CorporateGift[]>;
  getCorporateGiftById(id: number): Promise<CorporateGift | undefined>;
  createCorporateGift(gift: InsertCorporateGift): Promise<CorporateGift>;
  updateCorporateGift(id: number, gift: Partial<InsertCorporateGift>): Promise<CorporateGift | undefined>;
  deleteCorporateGift(id: number): Promise<void>;

  // Testimonials
  getAllTestimonials(): Promise<Testimonial[]>;
  getActiveTestimonials(): Promise<Testimonial[]>;
  getTestimonialById(id: number): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: number, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: number): Promise<void>;

  // Core Values
  getAllCoreValues(): Promise<CoreValue[]>;
  getActiveCoreValues(): Promise<CoreValue[]>;
  getCoreValueById(id: number): Promise<CoreValue | undefined>;
  createCoreValue(value: InsertCoreValue): Promise<CoreValue>;
  updateCoreValue(id: number, value: Partial<InsertCoreValue>): Promise<CoreValue | undefined>;
  deleteCoreValue(id: number): Promise<void>;

  // Blog Posts
  getAllBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getBlogPostById(id: number): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: number, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: number): Promise<void>;

  // FAQs
  getAllFaqs(): Promise<Faq[]>;
  getActiveFaqs(): Promise<Faq[]>;
  getFaqById(id: number): Promise<Faq | undefined>;
  createFaq(faq: InsertFaq): Promise<Faq>;
  updateFaq(id: number, faq: Partial<InsertFaq>): Promise<Faq | undefined>;
  deleteFaq(id: number): Promise<void>;

  // Gallery
  getAllGalleryImages(): Promise<GalleryImage[]>;
  getActiveGalleryImages(): Promise<GalleryImage[]>;
  getGalleryImageById(id: number): Promise<GalleryImage | undefined>;
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  updateGalleryImage(id: number, image: Partial<InsertGalleryImage>): Promise<GalleryImage | undefined>;
  deleteGalleryImage(id: number): Promise<void>;

  // Contact Submissions
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmissionById(id: number): Promise<ContactSubmission | undefined>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  markContactAsRead(id: number): Promise<void>;
  deleteContactSubmission(id: number): Promise<void>;

  // Page SEO
  getAllPageSeo(): Promise<PageSeo[]>;
  getPageSeo(page: string): Promise<PageSeo | undefined>;
  upsertPageSeo(seo: InsertPageSeo): Promise<PageSeo>;
  deletePageSeo(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Admin Users
  async getAdminByUsername(username: string) {
    const [user] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return user;
  }
  async createAdminUser(user: InsertAdminUser) {
    const [created] = await db.insert(adminUsers).values(user).returning();
    return created;
  }

  // Site Settings
  async getAllSettings() {
    return db.select().from(siteSettings);
  }
  async getSettingByKey(key: string) {
    const [setting] = await db.select().from(siteSettings).where(eq(siteSettings.key, key));
    return setting;
  }
  async upsertSetting(setting: InsertSiteSetting) {
    const existing = await this.getSettingByKey(setting.key);
    if (existing) {
      const [updated] = await db.update(siteSettings).set(setting).where(eq(siteSettings.key, setting.key)).returning();
      return updated;
    }
    const [created] = await db.insert(siteSettings).values(setting).returning();
    return created;
  }

  // Page Content
  async getPageContent(page: string) {
    return db.select().from(pageContent).where(eq(pageContent.page, page)).orderBy(asc(pageContent.sortOrder));
  }
  async getContentById(id: number) {
    const [content] = await db.select().from(pageContent).where(eq(pageContent.id, id));
    return content;
  }
  async createContent(content: InsertPageContent) {
    const [created] = await db.insert(pageContent).values(content).returning();
    return created;
  }
  async updateContent(id: number, content: Partial<InsertPageContent>) {
    const [updated] = await db.update(pageContent).set(content).where(eq(pageContent.id, id)).returning();
    return updated;
  }
  async deleteContent(id: number) {
    await db.delete(pageContent).where(eq(pageContent.id, id));
  }

  // Sliders
  async getAllSliders() {
    return db.select().from(sliders).orderBy(asc(sliders.sortOrder));
  }
  async getActiveSliders() {
    return db.select().from(sliders).where(eq(sliders.isActive, true)).orderBy(asc(sliders.sortOrder));
  }
  async getSliderById(id: number) {
    const [slider] = await db.select().from(sliders).where(eq(sliders.id, id));
    return slider;
  }
  async createSlider(slider: InsertSlider) {
    const [created] = await db.insert(sliders).values(slider).returning();
    return created;
  }
  async updateSlider(id: number, slider: Partial<InsertSlider>) {
    const [updated] = await db.update(sliders).set(slider).where(eq(sliders.id, id)).returning();
    return updated;
  }
  async deleteSlider(id: number) {
    await db.delete(sliders).where(eq(sliders.id, id));
  }

  // Services
  async getAllServices() {
    return db.select().from(services).orderBy(asc(services.sortOrder));
  }
  async getActiveServices() {
    return db.select().from(services).where(eq(services.isActive, true)).orderBy(asc(services.sortOrder));
  }
  async getServiceById(id: number) {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }
  async createService(service: InsertService) {
    const [created] = await db.insert(services).values(service).returning();
    return created;
  }
  async updateService(id: number, service: Partial<InsertService>) {
    const [updated] = await db.update(services).set(service).where(eq(services.id, id)).returning();
    return updated;
  }
  async deleteService(id: number) {
    await db.delete(services).where(eq(services.id, id));
  }

  // Products
  async getAllProducts() {
    return db.select().from(products).orderBy(asc(products.sortOrder));
  }
  async getActiveProducts() {
    return db.select().from(products).where(eq(products.isActive, true)).orderBy(asc(products.sortOrder));
  }
  async getProductById(id: number) {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }
  async createProduct(product: InsertProduct) {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }
  async updateProduct(id: number, product: Partial<InsertProduct>) {
    const [updated] = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return updated;
  }
  async deleteProduct(id: number) {
    await db.delete(products).where(eq(products.id, id));
  }

  // Corporate Gifts
  async getAllCorporateGifts() {
    return db.select().from(corporateGifts).orderBy(asc(corporateGifts.sortOrder));
  }
  async getActiveCorporateGifts() {
    return db.select().from(corporateGifts).where(eq(corporateGifts.isActive, true)).orderBy(asc(corporateGifts.sortOrder));
  }
  async getCorporateGiftById(id: number) {
    const [gift] = await db.select().from(corporateGifts).where(eq(corporateGifts.id, id));
    return gift;
  }
  async createCorporateGift(gift: InsertCorporateGift) {
    const [created] = await db.insert(corporateGifts).values(gift).returning();
    return created;
  }
  async updateCorporateGift(id: number, gift: Partial<InsertCorporateGift>) {
    const [updated] = await db.update(corporateGifts).set(gift).where(eq(corporateGifts.id, id)).returning();
    return updated;
  }
  async deleteCorporateGift(id: number) {
    await db.delete(corporateGifts).where(eq(corporateGifts.id, id));
  }

  // Testimonials
  async getAllTestimonials() {
    return db.select().from(testimonials).orderBy(asc(testimonials.sortOrder));
  }
  async getActiveTestimonials() {
    return db.select().from(testimonials).where(eq(testimonials.isActive, true)).orderBy(asc(testimonials.sortOrder));
  }
  async getTestimonialById(id: number) {
    const [t] = await db.select().from(testimonials).where(eq(testimonials.id, id));
    return t;
  }
  async createTestimonial(testimonial: InsertTestimonial) {
    const [created] = await db.insert(testimonials).values(testimonial).returning();
    return created;
  }
  async updateTestimonial(id: number, testimonial: Partial<InsertTestimonial>) {
    const [updated] = await db.update(testimonials).set(testimonial).where(eq(testimonials.id, id)).returning();
    return updated;
  }
  async deleteTestimonial(id: number) {
    await db.delete(testimonials).where(eq(testimonials.id, id));
  }

  // Core Values
  async getAllCoreValues() {
    return db.select().from(coreValues).orderBy(asc(coreValues.sortOrder));
  }
  async getActiveCoreValues() {
    return db.select().from(coreValues).where(eq(coreValues.isActive, true)).orderBy(asc(coreValues.sortOrder));
  }
  async getCoreValueById(id: number) {
    const [v] = await db.select().from(coreValues).where(eq(coreValues.id, id));
    return v;
  }
  async createCoreValue(value: InsertCoreValue) {
    const [created] = await db.insert(coreValues).values(value).returning();
    return created;
  }
  async updateCoreValue(id: number, value: Partial<InsertCoreValue>) {
    const [updated] = await db.update(coreValues).set(value).where(eq(coreValues.id, id)).returning();
    return updated;
  }
  async deleteCoreValue(id: number) {
    await db.delete(coreValues).where(eq(coreValues.id, id));
  }

  // Blog Posts
  async getAllBlogPosts() {
    return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  }
  async getPublishedBlogPosts() {
    return db.select().from(blogPosts).where(eq(blogPosts.isPublished, true)).orderBy(desc(blogPosts.publishedAt));
  }
  async getBlogPostById(id: number) {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post;
  }
  async createBlogPost(post: InsertBlogPost) {
    const [created] = await db.insert(blogPosts).values(post).returning();
    return created;
  }
  async updateBlogPost(id: number, post: Partial<InsertBlogPost>) {
    const [updated] = await db.update(blogPosts).set(post).where(eq(blogPosts.id, id)).returning();
    return updated;
  }
  async deleteBlogPost(id: number) {
    await db.delete(blogPosts).where(eq(blogPosts.id, id));
  }

  // FAQs
  async getAllFaqs() {
    return db.select().from(faqs).orderBy(asc(faqs.sortOrder));
  }
  async getActiveFaqs() {
    return db.select().from(faqs).where(eq(faqs.isActive, true)).orderBy(asc(faqs.sortOrder));
  }
  async getFaqById(id: number) {
    const [faq] = await db.select().from(faqs).where(eq(faqs.id, id));
    return faq;
  }
  async createFaq(faq: InsertFaq) {
    const [created] = await db.insert(faqs).values(faq).returning();
    return created;
  }
  async updateFaq(id: number, faq: Partial<InsertFaq>) {
    const [updated] = await db.update(faqs).set(faq).where(eq(faqs.id, id)).returning();
    return updated;
  }
  async deleteFaq(id: number) {
    await db.delete(faqs).where(eq(faqs.id, id));
  }

  // Gallery
  async getAllGalleryImages() {
    return db.select().from(galleryImages).orderBy(asc(galleryImages.sortOrder));
  }
  async getActiveGalleryImages() {
    return db.select().from(galleryImages).where(eq(galleryImages.isActive, true)).orderBy(asc(galleryImages.sortOrder));
  }
  async getGalleryImageById(id: number) {
    const [img] = await db.select().from(galleryImages).where(eq(galleryImages.id, id));
    return img;
  }
  async createGalleryImage(image: InsertGalleryImage) {
    const [created] = await db.insert(galleryImages).values(image).returning();
    return created;
  }
  async updateGalleryImage(id: number, image: Partial<InsertGalleryImage>) {
    const [updated] = await db.update(galleryImages).set(image).where(eq(galleryImages.id, id)).returning();
    return updated;
  }
  async deleteGalleryImage(id: number) {
    await db.delete(galleryImages).where(eq(galleryImages.id, id));
  }

  // Contact Submissions
  async getAllContactSubmissions() {
    return db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  }
  async getContactSubmissionById(id: number) {
    const [s] = await db.select().from(contactSubmissions).where(eq(contactSubmissions.id, id));
    return s;
  }
  async createContactSubmission(submission: InsertContactSubmission) {
    const [created] = await db.insert(contactSubmissions).values(submission).returning();
    return created;
  }
  async markContactAsRead(id: number) {
    await db.update(contactSubmissions).set({ isRead: true }).where(eq(contactSubmissions.id, id));
  }
  async deleteContactSubmission(id: number) {
    await db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
  }

  // Page SEO
  async getAllPageSeo() {
    return db.select().from(pageSeo);
  }
  async getPageSeo(page: string) {
    const [seo] = await db.select().from(pageSeo).where(eq(pageSeo.page, page));
    return seo;
  }
  async upsertPageSeo(seo: InsertPageSeo) {
    const existing = await this.getPageSeo(seo.page);
    if (existing) {
      const [updated] = await db.update(pageSeo).set(seo).where(eq(pageSeo.page, seo.page)).returning();
      return updated;
    }
    const [created] = await db.insert(pageSeo).values(seo).returning();
    return created;
  }
  async deletePageSeo(id: number) {
    await db.delete(pageSeo).where(eq(pageSeo.id, id));
  }
}

export const storage = new DatabaseStorage();