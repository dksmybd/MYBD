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
│   │   └── admin/       # Login.tsx, Dashboard.tsx, CrudPage.tsx, ContactPage.tsx
│   ├── components/      # Shared UI components (Layout, Navbar, Footer)
│   ├── lib/             # adminApi.ts, queryClient.ts
│   └── assets/images/   # AI-generated images
├── server/
│   ├── index.ts         # Express server entry
│   ├── routes.ts        # Public + Admin API routes
│   ├── storage.ts       # DatabaseStorage implementation
│   ├── db.ts            # Drizzle + pg pool
│   └── seed.ts          # Initial data seeding
└── shared/
    └── schema.ts        # Drizzle ORM schema (13 tables)
```

## Database Tables
admin_users, site_settings, page_content, sliders, services, products, corporate_gifts, testimonials, core_values, blog_posts, faqs, gallery_images, contact_submissions

## API Routes
- **Public:** `/api/sliders`, `/api/services`, `/api/products`, `/api/corporate-gifts`, `/api/testimonials`, `/api/core-values`, `/api/blog-posts`, `/api/faqs`, `/api/gallery`, `/api/page-content/:page`, `/api/settings`, `POST /api/contact`
- **Auth:** `POST /api/auth/login`
- **Admin (Bearer token):** `/api/admin/{resource}` for full CRUD on all content types

## Admin Panel
- URL: `/admin/login` → `/admin/dashboard`
- Credentials: Username `Admin`, Password `Varanasi@123`
- Token-based auth via `Authorization: Bearer admin-session-token`
- Full CRUD for: Page Content, Sliders, Services, Products, Corporate Gifts, Testimonials, Core Values, Blog Posts, FAQs, Gallery, Contact Inquiries, Site Settings

## Company Info
- Name: MYBD
- Address: Plot 704, 92, Aashirwad Apartments, IP Extension, Delhi - 110 092
- Phone: +91 8287308878
- Email: Info@mybd.in
- Web: www.mybd.in