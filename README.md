# AETHER Robotics Website

A modern, high-performance website for AETHER Robotics - a cutting-edge robotics company specializing in autonomous humanoid robots for manufacturing, warehousing, logistics, and quality inspection.

## 🌟 Features

- **Modern UI/UX** - Built with Next.js 14, React, and Tailwind CSS
- **Smooth Animations** - Powered by Framer Motion for engaging user experiences
- **Responsive Design** - Fully responsive across all devices
- **Type-Safe** - Built with TypeScript for better developer experience
- **Performance Optimized** - Fast page loads and smooth transitions
- **SEO Friendly** - Optimized for search engines
- **Dark Mode Ready** - Built with shadcn/ui theming system

## 🚀 Tech Stack

| Technology | Version | Description |
|------------|---------|-------------|
| [Next.js](https://nextjs.org/) | 14.2.15 | React framework for production |
| [React](https://react.dev/) | 18.x | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 3.x | Utility-first CSS |
| [Framer Motion](https://www.framer.com/motion/) | 11.x | Animation library |
| [shadcn/ui](https://ui.shadcn.com/) | Latest | UI components |
| [Lucide Icons](https://lucide.dev/) | Latest | Icon library |


## 📄 Pages

### Home (`/`)
Landing page featuring:
- Hero section with 3D robot visualization
- Technology demo
- Features showcase
- Logo cloud (trusted companies)
- Interactive world map
- Customer testimonials
- FAQ section
- Call-to-action

### Product (`/product`)
Product information page with:
- Product overview
- Technical specifications
- Feature highlights
- Safety information
- Pricing details

### Solutions (`/solutions`)
Industry solutions including:
- Manufacturing automation
- Warehouse operations
- Logistics & distribution
- Quality inspection
- Industry-specific use cases

### Company (`/company`)
About the company:
- Mission and values
- Company statistics
- Leadership team
- Investors
- Careers preview
- Office locations

### Resources (`/resources`)
Documentation and support:
- Developer documentation
- API reference
- Video tutorials
- Downloadable resources
- Support options
- FAQ

### API Docs (`/api-docs`)
API documentation:
- Authentication guide
- REST API endpoints
- SDK examples (JavaScript, Python, C++)
- Rate limits
- Response formats

### Careers (`/careers`)
Job board with:
- Open positions
- Search and filter
- Department categories
- Benefits overview
- Application links

### Contact Sales (`/contact-sales`)
Contact form for:
- Sales inquiries
- Demo requests
- Partnership opportunities
- Custom solutions

### Pilot Access (`/pilot-access`)
Pilot program enrollment:
- Program overview
- Eligibility criteria
- Application form
- Timeline information

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: "hsl(var(--primary))",
        foreground: "hsl(var(--primary-foreground))",
      },
      // ... other colors
    },
  },
}
```

### Adding New Pages

1. Create a new folder in `app/`
2. Add `page.tsx` with your component
3. Update navigation in `components/ui/navbar-1.tsx`

### Modifying Components

- **UI Components**: Located in `components/ui/`
- **Page Sections**: Located in `components/blocks/`
- **Magic Effects**: Located in `components/magicui/`


## 📱 Responsive Breakpoints

| Breakpoint | Size | Target |
|------------|------|--------|
| sm | 640px | Mobile landscape |
| md | 768px | Tablets |
| lg | 1024px | Laptops |
| xl | 1280px | Desktops |
| 2xl | 1536px | Large screens |

## 🔧 Configuration Files

### `next.config.mjs`
```javascript
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};
```

### `tailwind.config.ts`
Configures Tailwind CSS with custom colors, fonts, and animations.

### `tsconfig.json`
TypeScript configuration with Next.js-specific settings.

## 📄 License

This project is proprietary software. All rights reserved.

## 📞 Support

For support and inquiries:
- Email: support@aetherrobotics.com
- Phone: +1 (555) 123-4567
- Website: [aetherrobotics.com]((https://aether-claude-one.vercel.app/))

---

