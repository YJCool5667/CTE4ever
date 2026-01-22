# CTE Website - Next.js Multilingual CMS

> Modern, multilingual website for Climate-Tech Energy with easy content management

## 🌟 Features

- ✅ **Multilingual Support**: Korean, English, Lao (3 languages)
- ✅ **CMS-like Management**: JSON-based content management
- ✅ **Modern Stack**: Next.js 16 + TypeScript + Tailwind CSS
- ✅ **Responsive Design**: Mobile, tablet, desktop optimized
- ✅ **Easy Updates**: Admin panel for project management
- ✅ **SEO Optimized**: Built-in SEO best practices
- ✅ **Fast Performance**: Server-side rendering + static generation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

### Build for Production

```bash
# Create optimized build
npm run build

# Start production server
npm run start
```

## 📁 Project Structure

```
cte-website-new/
├── app/                    # Application pages
│   ├── [locale]/          # Localized routes
│   │   ├── page.tsx       # Home page
│   │   ├── about/         # About us
│   │   ├── business/      # Business areas
│   │   ├── projects/      # Projects
│   │   ├── impact/        # Impact
│   │   ├── actions/       # Activities
│   │   ├── contact/       # Contact
│   │   └── admin/         # Admin panel
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Header.tsx         # Header component
│   └── Footer.tsx         # Footer component
├── locales/              # Translation files
│   ├── ko/               # Korean
│   ├── en/               # English
│   └── lo/               # Lao
├── public/               # Static assets
│   ├── images/           # Images
│   ├── projects/         # Project images
│   └── data/             # JSON data files
├── middleware.ts         # i18n middleware
└── i18n.ts              # i18n configuration
```

## 📝 Content Management

### Text Content

Edit translation files in `/locales` folder:

```json
// locales/ko/common.json
{
  "nav": {
    "home": "홈",
    "about": "회사소개"
  }
}
```

### Projects

Manage projects via admin panel or edit JSON files:

1. **Via Admin Panel**:
   - Visit `/ko/admin` (or `/en/admin`, `/lo/admin`)
   - Add, edit, or delete projects
   - Download updated JSON file
   - Replace file in `/public/data/`

2. **Direct JSON Edit**:
   - Edit `/public/data/projects-{locale}.json`
   - Restart dev server

## 🌐 Language Management

### Supported Languages

- 🇰🇷 Korean (ko) - Default
- 🇺🇸 English (en)
- 🇱🇦 Lao (lo)

### URL Structure

```
/ or /ko              → Korean homepage
/en                   → English homepage
/lo                   → Lao homepage
/ko/about            → Korean about page
/en/about            → English about page
```

### Adding New Language

1. Create folder in `/locales/{new-locale}/`
2. Copy `common.json` from existing locale
3. Translate content
4. Update `middleware.ts`:
   ```typescript
   locales: ['ko', 'en', 'lo', 'new-locale']
   ```
5. Create project data: `/public/data/projects-{new-locale}.json`

## 🎨 Styling

### Tailwind CSS

This project uses Tailwind CSS for styling:

```tsx
<div className="bg-green-600 text-white px-8 py-3 rounded-lg">
  Button
</div>
```

### Custom Colors

Defined in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#22c55e',
        600: '#16a34a',
        // ...
      }
    }
  }
}
```

## 🖼️ Image Management

### Adding Images

1. Place image in `/public/images/` or `/public/projects/`
2. Reference in code:
   ```tsx
   <Image src="/images/logo.png" alt="Logo" width={120} height={24} />
   ```

### Image Optimization

- Use WebP format when possible
- Recommended max size: 2MB
- Next.js automatically optimizes images

## 📱 Responsive Design

Breakpoints (Tailwind):

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Example:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  {/* Responsive grid */}
</div>
```

## 🔧 Configuration

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### Next.js Config

Edit `next.config.js` for custom settings:

```javascript
module.exports = {
  images: {
    domains: ['yourdomain.com'],
  },
}
```

## 📊 SEO

### Meta Tags

Defined in each page:

```tsx
export const metadata = {
  title: 'Page Title',
  description: 'Page description',
}
```

### Sitemap

Generate sitemap for production:

```bash
npm run build
# Sitemap available at /sitemap.xml
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect to Vercel
3. Deploy automatically

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

- **Netlify**: Connect GitHub repo
- **AWS**: Use AWS Amplify
- **Self-hosted**: Use PM2 or Docker

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build and test
npm run build
npm run start
```

## 📚 Documentation

- **Full Manual**: See [MANUAL.md](./MANUAL.md) (Korean)
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **next-intl**: https://next-intl-docs.vercel.app

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

Copyright © 2025 CTE Co., Ltd. All rights reserved.

## 📞 Support

- Email: paulyang@ctoe.co.kr
- Office: NH Digital Innovation Campus, Room 509, Yangjae, Seoul

---

**Made with ❤️ by CTE Development Team**
