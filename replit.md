# MYBD Corporate Website

## Overview
Full-stack corporate website for MYBD (printing, graphic design, and corporate gifting). Features 7 public-facing pages, a comprehensive admin panel, and a REST API for a future Android mobile app.

## Tech Stack
- **Frontend:** React + Vite, Tailwind CSS v4, wouter (routing), framer-motion, @tanstack/react-query
- **Backend:** Node.js + Express
- **Database:** PostgreSQL with Drizzle ORM
- **Fonts:** Inter + Poppins (Google Fonts)
- **Brand Colors:** Primary `#214cad`, Secondary `#f19b3b`, Dark `#1f1e1c`

## Project Structure
```
├── client/src/
│   ├── pages/           # 7 public pages + admin panel
│   │   ├── Home.tsx, AboutUs.tsx, Products.tsx, CorporateGifts.tsx
│   │   ├── FAQs.tsx, Blog.tsx, ContactUs.tsx
│   │   └── admin/       # Login, Dashboard, CrudPage, ContactPage, SeoPage
│   ├── components/      # Shared UI (Layout, Navbar, Footer, SeoHead, GoogleAnalytics)
│   ├── lib/             # adminApi.ts, queryClient.ts
│   └── assets/images/   # AI-generated images
├── server/
│   ├── index.ts         # Express server entry
│   ├── routes.ts        # Public + Admin API routes
│   ├── storage.ts       # DatabaseStorage implementation
│   ├── db.ts            # Drizzle + pg pool
│   └── seed.ts          # Initial data seeding
└── shared/
    └── schema.ts        # Drizzle ORM schema (14 tables)
```

## Database Tables
admin_users, site_settings, page_content, sliders, services, products, corporate_gifts, testimonials, core_values, blog_posts, faqs, gallery_images, contact_submissions, page_seo

## Features
- **Social Media Links:** Dynamic links (Facebook, Twitter/X, Instagram, LinkedIn, YouTube, WhatsApp) stored in site_settings, rendered in footer, editable via admin
- **Google Analytics:** GA4 Measurement ID and GTM ID stored in site_settings, dynamically injected into page head
- **Per-Page SEO:** page_seo table stores meta title, description, keywords, OG tags, canonical URL for each page; SeoHead component applies them dynamically
- **Contact Form:** Saves to database, viewable in admin panel

## API Routes
- **Public:** `/api/sliders`, `/api/services`, `/api/products`, `/api/corporate-gifts`, `/api/testimonials`, `/api/core-values`, `/api/blog-posts`, `/api/faqs`, `/api/gallery`, `/api/page-content/:page`, `/api/page-seo/:page`, `/api/settings`, `POST /api/contact`
- **Auth:** `POST /api/auth/login`
- **Admin (Bearer token):** `/api/admin/{resource}` for full CRUD on all content types + `/api/admin/page-seo`

## Admin Panel
- URL: `/admin/login` → `/admin/dashboard`
- Credentials: Username `Admin`, Password `Varanasi@123`
- Token-based auth via `Authorization: Bearer admin-session-token`
- Full CRUD for: Page Content, Sliders, Services, Products, Corporate Gifts, Testimonials, Core Values, Blog Posts, FAQs, Gallery, Contact Inquiries, SEO Settings, Site Settings (including social media & analytics)

## Company Info
- Name: MYBD
- Address: Plot 704, 92, Aashirwad Apartments, IP Extension, Delhi - 110 092
- Phone: +91 8287308878
- Email: Info@mybd.in
- Web: www.mybd.in