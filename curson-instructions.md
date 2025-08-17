# Curson Instructions – Ashish Personal Website

## Project Overview

We are building a **high-quality, modern personal website** to showcase:

- About me (introduction, photo, journey)
- Personal projects (with timeline view)
- Blogs (modern technical blog style)
- "Buy Me a Coffee" support button

The website should be professional, responsive, appealing, and optimized for SEO with smooth animations and effects.

---

## Tech Stack

- **Frontend:** TypeScript, Next.js, Tailwind CSS, shadcn/ui
- **Database/Backend:** Supabase (future use, not in initial scope)
- **Deployment:** Vercel
- **Analytics:** Sentry
- **Payments:** Buy Me a Coffee
- **Blogs:** Vercel Blog Starter Kit
- **State Management:** (not needed initially, but can use Zustand if required later)

---

## Pages & Requirements

### 1. Home Page

- Sections:
  - Introduction (with photo, journey)
  - Recent Projects (from JSON data)
  - Recent Blogs
  - Buy Me a Coffee section (embedded button)
- Layout: clean, minimal, professional.
- Add subtle animations (fade-in, slide-up) for each section.

### 2. Projects Page

- Display projects in **descending order of creation date**.
- Show project thumbnail, description, tech stack used.
- Display as **timeline with a cool effect** (e.g., alternating sides or vertical timeline).
- Data loaded from a **JSON file** (easy to update).

### 3. Blogs Page

- Show blogs in a clean, modern technical blog layout.
- When a blog is clicked, **open in a new tab**.
- Integrate **Vercel Blog Starter Kit**.

---

## Global UI Components

- **Navbar**:
  - Transparent background
  - Right-aligned navigation: Home, Projects, Blogs, Buy Me a Coffee logo, Dark/Light toggle
  - Responsive: hamburger menu for mobile
- **Footer**:
  - Text: `Made with love. Support via buying me a coffee <button>`
  - Center-aligned
- **Theme**:
  - Light/Dark mode support
  - Default font: **Poppins**
  - Backup font: **Inter**
- **Animations**:
  - Use Tailwind CSS + any suitable animation library for smooth transitions.

---

## Performance, SEO & Responsiveness

- Fully responsive on all screen sizes.
- Optimized for performance (lazy load images, optimized assets).
- Track analytics via **Sentry**.
- **SEO-friendly**:
  - Use semantic HTML and Next.js SEO best practices.
  - Add meta tags, Open Graph tags, and structured data.
  - Optimize for fast load times and mobile usability.
  - Use descriptive alt tags for all images.
  - Configure sitemap and robots.txt.

---

## Data & Sample Content

- Store **project details** in `/data/projects.json`.
- Store **blog metadata** in `/data/blogs.json` (if not fetched dynamically).
- Create **sample data** for testing.
- Ensure JSON changes reflect instantly in UI (no rebuild needed for dev).

---

## Development Guidelines for Copilot

1. **File Structure**:
   ```
   /components
   /pages
   /styles
   /data
   /lib
   /public
   ```
2. Always use **TypeScript** for all files.
3. Always style using **Tailwind CSS** and **shadcn/ui** components.
4. Use **Next.js Image component** for optimized images.
5. Ensure **ARIA labels** for accessibility.
6. When creating navigation, ensure **mobile-first** responsive design.
7. Use **dynamic imports** for large components if possible to improve performance.
8. Follow **SEO-friendly practices** in all components and pages.

---

## Deployment

- Deploy to Vercel
- Environment variables: SENTRY_DSN, BUY_ME_A_COFFEE_ID (if needed for API integration)
- Test on multiple devices before deployment.

---

## Example Prompts for Cursor

- "Create a responsive transparent navbar with right-aligned navigation and dark/light mode toggle using Next.js, Tailwind CSS, and shadcn/ui."
- "Generate a projects timeline component with alternating sides using data from `/data/projects.json`."
- "Add a fade-up animation to sections using Framer Motion."
- "Implement a blogs listing page using Vercel Blog Starter Kit that opens each blog in a new tab."
- "Create a footer with centered text and Buy Me a Coffee button."
- "Add SEO-friendly meta tags, Open Graph tags, and structured data for a Next.js page."

---

## Notes

- Code should be clean, maintainable, and DRY.
- Follow modern UI/UX principles.
- Prioritize simplicity + elegance over clutter.
- Ensure all pages and components are **SEO optimized**.
