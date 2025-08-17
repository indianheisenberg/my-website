# Ashish Personal Website

A modern, responsive personal website built with Next.js, TypeScript, and Tailwind CSS. Features dark/light mode, smooth animations, and SEO optimization.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Dark/Light Mode**: Toggle between dark and light themes
- **Responsive**: Fully responsive on all screen sizes
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Performance**: Optimized for fast load times
- **Accessibility**: ARIA labels and semantic HTML
- **Animations**: Smooth scroll animations with Framer Motion

## 📋 Pages

- **Home**: Introduction, recent projects, and recent blog posts
- **Projects**: Timeline view of all projects with alternating layout
- **Blogs**: Modern technical blog layout with categories

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **Styling**: Tailwind CSS with custom animations

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Home page
│   ├── projects/          # Projects page
│   └── blogs/             # Blogs page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── navbar.tsx        # Navigation component
│   ├── footer.tsx        # Footer component
│   ├── theme-toggle.tsx  # Theme toggle component
│   └── theme-provider.tsx # Theme provider
├── data/                 # Static data
│   ├── projects.json     # Project data
│   └── blogs.json        # Blog data
└── lib/                  # Utility functions
    └── utils.ts          # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd my-website
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Customization

### Adding Projects

Edit `src/data/projects.json` to add or modify projects:

```json
{
  "id": 1,
  "title": "Project Title",
  "description": "Project description",
  "image": "/project-image.jpg",
  "techStack": ["React", "TypeScript", "Tailwind"],
  "githubUrl": "https://github.com/username/project",
  "liveUrl": "https://project-demo.com",
  "createdAt": "2024-01-15",
  "category": "Web Development"
}
```

### Adding Blog Posts

Edit `src/data/blogs.json` to add or modify blog posts:

```json
{
  "id": 1,
  "title": "Blog Post Title",
  "description": "Blog post description",
  "url": "https://blog.example.com/post",
  "publishedAt": "2024-01-20",
  "readTime": "5 min read",
  "category": "Technology"
}
```

### Customizing Colors and Theme

Edit `src/app/globals.css` to customize the color scheme and theme variables.

## 🎨 Design System

The website uses a consistent design system with:

- **Colors**: Blue primary, gray neutrals, yellow accent
- **Typography**: Poppins (primary), Inter (fallback)
- **Spacing**: Consistent spacing scale
- **Components**: Reusable UI components
- **Animations**: Smooth transitions and micro-interactions

## 📱 Responsive Design

The website is fully responsive with breakpoints:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### SEO Configuration

Update metadata in `src/app/layout.tsx` and individual pages for SEO optimization.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The website can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, feel free to reach out or buy me a coffee! ☕

---

Made with ❤️ by Ashish
