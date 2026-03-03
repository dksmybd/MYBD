import { db } from "./db";
import {
  adminUsers, services, products, corporateGifts,
  testimonials, coreValues, blogPosts, faqs, siteSettings, pageContent, pageSeo
} from "@shared/schema";
import { eq } from "drizzle-orm";

export async function seedDatabase() {
  // Always ensure social/analytics settings and page SEO exist
  await ensureSettingsAndSeo();

  // Check if already seeded
  const existing = await db.select().from(adminUsers);
  if (existing.length > 0) return;

  console.log("Seeding database...");

  // Admin user
  await db.insert(adminUsers).values({
    username: "Admin",
    password: "Varanasi@123",
  });

  // Site Settings
  await db.insert(siteSettings).values([
    { key: "company_name", value: "MYBD", label: "Company Name", group: "general" },
    { key: "phone", value: "+91 8287308878", label: "Phone", group: "contact" },
    { key: "email", value: "Info@mybd.in", label: "Email", group: "contact" },
    { key: "website", value: "www.mybd.in", label: "Website", group: "contact" },
    { key: "address", value: "Plot 704, 92, Aashirwad Apartments, IP Extension, Delhi - 110 092", label: "Address", group: "contact" },
    { key: "meta_title", value: "MYBD - Premium Corporate Gifting", label: "Meta Title", group: "seo" },
    { key: "meta_description", value: "Your one-stop solution for printing, designing, and corporate gifting.", label: "Meta Description", group: "seo" },
  ]);

  // Services
  await db.insert(services).values([
    { title: "Premium Printing", description: "From business cards and brochures to large format banners and packaging, we deliver vibrant, high-resolution prints that demand attention.", icon: "Printer", link: "/products", sortOrder: 1, isActive: true },
    { title: "Graphic Design", description: "Our creative team transforms your ideas into visually stunning assets. We handle brand identity, layout design, and bespoke illustrations.", icon: "PenTool", link: "/about", sortOrder: 2, isActive: true },
    { title: "Corporate Gifting", description: "Build lasting relationships with curated, branded merchandise. Mugs, premium pens, tech gadgets, and luxurious custom gift boxes.", icon: "Gift", link: "/corporate-gifts", sortOrder: 3, isActive: true },
  ]);

  // Products
  await db.insert(products).values([
    { title: "Premium Business Cards", description: "Make a lasting first impression with our high-quality, custom-finished business cards. Available in matte, gloss, textured, and foil finishes.", icon: "Layout", category: "printing", sortOrder: 1, isActive: true },
    { title: "Marketing Brochures & Flyers", description: "Tell your brand's story clearly. We offer vibrant trifold, bifold, and flat flyers in various paper weights to suit your marketing campaigns.", icon: "FileText", category: "printing", sortOrder: 2, isActive: true },
    { title: "Custom Retail Packaging", description: "Elevate the unboxing experience. From mailer boxes to custom product sleeves, we print packaging that stands out on the shelf.", icon: "Package", category: "packaging", sortOrder: 3, isActive: true },
    { title: "Large Format & Banners", description: "Get noticed from a distance. High-resolution vinyl banners, rollup stands, and trade show displays built for durability and impact.", icon: "Frame", category: "printing", sortOrder: 4, isActive: true },
  ]);

  // Corporate Gifts
  await db.insert(corporateGifts).values([
    { title: "Premium Drinkware", description: "Ceramic mugs, insulated tumblers, and elegant water bottles with precise logo engraving or printing. Perfect for daily brand exposure.", icon: "Coffee", category: "drinkware", sortOrder: 1, isActive: true },
    { title: "Luxury Executive Pens", description: "High-end rollerball, fountain, and ballpoint pens. Presented in custom gift boxes, these make excellent executive and milestone gifts.", icon: "PenTool", category: "stationery", sortOrder: 2, isActive: true },
    { title: "Tech & Accessories", description: "Modern, useful gadgets including wireless chargers, bluetooth speakers, and premium power banks—all customized with your branding.", icon: "Smartphone", category: "tech", sortOrder: 3, isActive: true },
    { title: "Leather Bound Notebooks", description: "Elegant embossed or foil-stamped notebooks and journals. The perfect companion for meetings, onboarding kits, and executive retreats.", icon: "BookOpen", category: "stationery", sortOrder: 4, isActive: true },
  ]);

  // Testimonials
  await db.insert(testimonials).values([
    { name: "Sarah Jenkins", role: "Marketing Director", company: "TechFlow Solutions", content: "MYBD transformed our corporate gifting strategy. The quality of the merchandise and the custom packaging exceeded our expectations. Highly recommended!", rating: 5, sortOrder: 1, isActive: true },
    { name: "Michael Chen", role: "Founder & CEO", company: "Innovate Inc", content: "The printing quality for our large format banners was spectacular. They delivered exactly on time for our big industry tradeshow. Fantastic partner to work with.", rating: 5, sortOrder: 2, isActive: true },
    { name: "Emily Rodriguez", role: "Event Coordinator", company: "Summit Events", content: "I've worked with many print shops, but MYBD's attention to detail and customer service sets them apart. They are my go-to for all our event materials.", rating: 5, sortOrder: 3, isActive: true },
    { name: "David Kim", role: "Operations Manager", company: "Global Logistics", content: "Fast, reliable, and exceptional quality. The bespoke graphic design work they did for our rebranding was fresh and exactly what we were looking for.", rating: 5, sortOrder: 4, isActive: true },
  ]);

  // Core Values
  await db.insert(coreValues).values([
    { title: "Uncompromising Quality", description: "We utilize state-of-the-art technology and premium materials to ensure every project meets our rigorous standards.", icon: "ShieldCheck", sortOrder: 1, isActive: true },
    { title: "Speed & Efficiency", description: "We understand business moves fast. Our optimized workflows allow us to meet tight deadlines without sacrificing quality.", icon: "Zap", sortOrder: 2, isActive: true },
    { title: "Precision", description: "From color matching to die-cutting, we obsess over the details so your brand is represented exactly as intended.", icon: "Target", sortOrder: 3, isActive: true },
    { title: "Client Partnership", description: "We view our clients as long-term partners, providing dedicated support and expert advice at every step.", icon: "Users", sortOrder: 4, isActive: true },
  ]);

  // Blog Posts
  await db.insert(blogPosts).values([
    { title: "The Impact of Print Marketing in a Digital World", excerpt: "Why tangible marketing materials still hold massive value for your brand identity and how to leverage them effectively.", content: "Full blog content goes here...", category: "Printing", author: "Sarah Jenkins", isPublished: true, publishedAt: new Date("2024-10-24") },
    { title: "Choosing the Right Paper Stock for Business Cards", excerpt: "A comprehensive guide to understanding paper weights, finishes, and textures to make the best first impression.", content: "Full blog content goes here...", category: "Design", author: "Mike Torres", isPublished: true, publishedAt: new Date("2024-10-18") },
    { title: "Top 5 Corporate Gifting Trends for the Holidays", excerpt: "Discover what companies are gifting this year to stand out, show appreciation, and boost employee morale.", content: "Full blog content goes here...", category: "Gifting", author: "Emily Chen", isPublished: true, publishedAt: new Date("2024-10-12") },
    { title: "How to Design for Large Format Prints", excerpt: "Tips and tricks for ensuring your banners and trade show displays look crisp and professional from a distance.", content: "Full blog content goes here...", category: "Design", author: "Alex Wong", isPublished: true, publishedAt: new Date("2024-10-05") },
  ]);

  // FAQs
  await db.insert(faqs).values([
    { question: "What is the typical turnaround time for printing?", answer: "Standard turnaround is 3-5 business days. Rush services are available for an additional fee, with next-day options for select products.", category: "Printing", sortOrder: 1, isActive: true },
    { question: "Do you offer graphic design services?", answer: "Yes! Our in-house design team can create everything from logos and brand assets to complete marketing collateral. We offer both standalone design projects and integrated print+design packages.", category: "Design", sortOrder: 2, isActive: true },
    { question: "What file formats do you accept for printing?", answer: "We accept PDF (preferred), AI, EPS, PSD, and high-resolution TIFF/PNG files. All files should be at least 300 DPI for optimal print quality. We provide templates for common products.", category: "Printing", sortOrder: 3, isActive: true },
    { question: "What is the minimum order quantity for corporate gifts?", answer: "Minimum order quantities vary by product. Most items start at 25 units, while some premium or custom-made items may require a minimum of 50 or 100 units.", category: "Gifting", sortOrder: 4, isActive: true },
    { question: "Can I get a sample before placing a bulk order?", answer: "Absolutely. We offer sample packs for most of our products so you can evaluate the quality, finish, and color accuracy before committing to a large order.", category: "General", sortOrder: 5, isActive: true },
  ]);

  // Page Content - Hero section
  await db.insert(pageContent).values([
    { page: "home", section: "hero", heading: "Elevate your brand with expert printing & gifting.", subheading: "Premium Corporate Solutions", body: "We provide end-to-end solutions for all your corporate needs—from high-quality commercial printing to bespoke graphic design and premium corporate gifts.", buttonText: "Explore Products", buttonLink: "/products", sortOrder: 1, isVisible: true },
    { page: "about", section: "hero", heading: "More than just a printing company.", subheading: "Our Story", body: "MYBD was founded with a simple mission: to help businesses communicate their brand identity flawlessly through exceptional physical materials.", sortOrder: 1, isVisible: true },
  ]);

  console.log("Database seeded successfully!");
}

async function ensureSettingsAndSeo() {
  // Social Media & Analytics settings - always insert if missing
  await db.insert(siteSettings).values([
    { key: "facebook_url", value: "", label: "Facebook URL", group: "social" },
    { key: "twitter_url", value: "", label: "Twitter / X URL", group: "social" },
    { key: "instagram_url", value: "", label: "Instagram URL", group: "social" },
    { key: "linkedin_url", value: "", label: "LinkedIn URL", group: "social" },
    { key: "youtube_url", value: "", label: "YouTube URL", group: "social" },
    { key: "whatsapp_number", value: "+91 8287308878", label: "WhatsApp Number", group: "social" },
    { key: "google_analytics_id", value: "", label: "Google Analytics Measurement ID (e.g. G-XXXXXXXXXX)", group: "analytics" },
    { key: "google_tag_manager_id", value: "", label: "Google Tag Manager ID (e.g. GTM-XXXXXXX)", group: "analytics" },
  ]).onConflictDoNothing();

  // Default Page SEO for all pages - always insert if missing
  const pages = [
    { page: "home", metaTitle: "MYBD - Premium Printing, Design & Corporate Gifting", metaDescription: "Your one-stop solution for professional printing, graphic design, and premium corporate gifting in Delhi. High-quality business cards, brochures, banners & more.", metaKeywords: "printing, graphic design, corporate gifting, business cards, brochures, Delhi" },
    { page: "about", metaTitle: "About MYBD - Our Story & Core Values", metaDescription: "Learn about MYBD's journey from a local print shop to a comprehensive corporate solutions provider. Our values of quality, speed, and precision guide everything we do.", metaKeywords: "about MYBD, printing company, corporate solutions, Delhi printer" },
    { page: "products", metaTitle: "Printing Products - Business Cards, Brochures, Banners | MYBD", metaDescription: "Explore our comprehensive range of premium print products including business cards, marketing brochures, custom packaging, and large format banners.", metaKeywords: "business cards, brochures, flyers, banners, packaging, printing products" },
    { page: "corporate-gifts", metaTitle: "Corporate Gifts - Premium Branded Merchandise | MYBD", metaDescription: "Discover our curated collection of premium corporate gifts including drinkware, executive pens, tech accessories, and leather notebooks with custom branding.", metaKeywords: "corporate gifts, branded merchandise, promotional items, gift boxes, executive gifts" },
    { page: "faqs", metaTitle: "FAQs - Frequently Asked Questions | MYBD", metaDescription: "Find answers to common questions about our printing processes, design services, turnaround times, and corporate gifting options.", metaKeywords: "FAQ, printing questions, corporate gifting FAQ, design services" },
    { page: "blog", metaTitle: "Blog - Printing & Design Insights | MYBD", metaDescription: "Stay updated with the latest trends, tips, and expert advice on commercial printing, graphic design, and corporate gifting strategies.", metaKeywords: "printing blog, design tips, corporate gifting trends, marketing materials" },
    { page: "contact", metaTitle: "Contact Us - Get a Quote | MYBD", metaDescription: "Get in touch with MYBD for custom quotes on printing, design, and corporate gifting. Visit our Delhi office or send us a message.", metaKeywords: "contact MYBD, get quote, printing quote, Delhi printing company" },
  ];
  for (const p of pages) {
    await db.insert(pageSeo).values(p).onConflictDoNothing();
  }
}