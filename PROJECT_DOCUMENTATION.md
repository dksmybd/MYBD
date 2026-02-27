# MYBD - Project Memory and Development Tracking

## 1. Project Overview
MYBD is a modern, clean, user-friendly corporate website offering printing, graphic design, and corporate gifting services. The platform is currently built as a high-fidelity frontend prototype using React, Tailwind CSS, and Framer Motion. 

The ultimate goal is to transition this into a fully dynamic, full-stack application with a backend (planned for PHP/MySQL based on client preferences) that will serve both the website and a future Android Mobile App via REST APIs.

## 2. Current State (Frontend Prototype)
We have successfully developed the frontend UI and navigation structure.
- **Framework:** React + Vite
- **Styling:** Tailwind CSS + custom CSS variables for branding
- **Routing:** `wouter` for lightweight client-side routing
- **Design System:** Custom color palette (Primary: `#214cad`, Secondary: `#f19b3b`, Dark: `#1f1e1c`), utilizing `Inter` and `Poppins` fonts.
- **Pages Completed:**
  - **Home:** Hero section, core services, scrollable core values, scrollable testimonials, scrollable blog insights, CTA.
  - **About Us:** Company story, core values grid, team section.
  - **Products:** Grid of premium printing products.
  - **Corporate Gifts:** Grid of luxury gifting items and custom kits.
  - **FAQs:** Interactive accordion with common questions.
  - **Blog:** Featured article and recent posts grid.
  - **Contact Us:** Contact details and a mockup contact form.
  - **Admin Panel (Mockup):** Static frontend prototype of the dashboard, content editor, and gallery manager, with a mockup login screen.

## 3. Planned Full-Stack Features
The user has requested to convert this frontend prototype into a full-stack application with the following capabilities:
- **Backend Technology:** PHP (as requested by user, to be hosted on cPanel eventually). *Note: The Replit automated upgrade typically provisions Node.js/PostgreSQL, but the architecture will be designed to support the user's data structures.*
- **Comprehensive Admin Panel:**
  - Password-protected single-user access (Mockup credentials: `Admin` / `Varanasi@123`).
  - Dynamic content management for all pages, sliders, sections, and blocks.
  - Ability to add, remove, reorder, and format text for services, FAQs, testimonials, and gallery.
  - Image upload capabilities (with a 2MB file size limit for gallery images).
  - SEO settings, social media links, and analytics integration.
- **REST API:**
  - The backend database will serve JSON data to both the website and a future Android application.
- **Contact Form Integration:**
  - Integrate a free-tier email API (e.g., Resend, SendGrid) to route contact form submissions directly to `Info@mybd.in` / `dks.mybd@gmail.com`.
- **Database:**
  - Structured to store all dynamic content, allowing real-time updates from the admin panel to reflect on the live website and mobile app.

## 4. Changelog
*This section tracks the chronological development of the project.*

- **[2026-02-27] Frontend Prototype Initialization:** Created foundational HTML, CSS, and Tailwind configurations matching the MYBD brand colors.
- **[2026-02-27] Core Layout:** Implemented `Navbar` and `Footer` with navigation links and social icons.
- **[2026-02-27] Page Development (Batch 1):** Built the `Home` page with hero section, services, and CTA. Created placeholder pages for all other routes.
- **[2026-02-27] Content & Imagery:** Generated high-quality AI images for printing, designing, and corporate gifts.
- **[2026-02-27] Page Development (Batch 2):** Built out `Products` and `CorporateGifts` pages with specific item grids and descriptions.
- **[2026-02-27] Page Development (Batch 3):** Developed `AboutUs` (story, values, team) and `ContactUs` (info, mockup form) pages.
- **[2026-02-27] Page Development (Batch 4):** Completed `FAQs` (accordion) and `Blog` (featured and recent grids).
- **[2026-02-27] Brand Update:** Updated company name from "Print & Gift Co." to "MYBD", and updated address, phone, email, and website across the app.
- **[2026-02-27] UI Enhancements:** Added scrollable carousels (`embla-carousel`) to the Home page for Core Values, Testimonials, and Latest Insights. Relocated the "View All Articles" button below the blog carousel.
- **[2026-02-27] Admin Mockup:** Created a frontend-only mockup of the Admin Dashboard (`/admin/dashboard`) and Login page (`/admin/login`).
- **[2026-02-27] Project Memory Created:** Established this document to track project state, planned backend architecture, and changelog.