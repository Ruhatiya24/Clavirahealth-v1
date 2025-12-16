# CareNext

A production-ready health informational content platform built for **Google AdSense approval** and optimized for US traffic.

## 🎯 Project Overview

CareNext is a Next.js-based health content website designed from the ground up to meet:
- ✅ Google AdSense health content policies
- ✅ YMYL (Your Money Your Life) E-E-A-T requirements
- ✅ GDPR/CCPA privacy compliance
- ✅ Performance best practices (90+ Lighthouse score target)

## 🏗️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Static export (compatible with Vercel, Cloudflare Pages, Netlify, GitHub Pages)
- **Performance:** Optimized for fast loading and mobile-first experience

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# The static site will be generated in the /out directory
```

Visit `http://localhost:3000` to see your site.

## 📁 Project Structure

```
carenext/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with SEO
│   ├── page.tsx                 # Homepage
│   ├── article/[slug]/          # Dynamic article pages
│   ├── about/                   # About Us page
│   ├── privacy-policy/          # Privacy Policy (required for AdSense)
│   ├── terms-of-service/        # Terms of Service
│   ├── medical-disclaimer/      # Medical Disclaimer (required for health content)
│   ├── contact/                 # Contact page
│   └── affiliate-disclosure/    # Affiliate Disclosure
│
├── components/
│   ├── layout/                  # Header, Footer, Navigation
│   ├── article/                 # Article-specific components
│   ├── ads/                     # Ad slot placeholders
│   └── seo/                     # SEO utilities and structured data
│
├── lib/
│   ├── constants.ts             # Site-wide configuration
│   ├── schema.ts                # Schema.org generators
│   └── articles.ts              # Article data management
│
├── public/                      # Static assets
└── tailwind.config.ts          # Tailwind customization
```

## 🎨 Design Philosophy

### AdSense-Compliant Features

1. **Premium Editorial Design**
   - Clean, professional layout inspired by WebMD/Healthline
   - Generous white space and readable typography
   - Mobile-first, responsive design

2. **E-E-A-T Compliance**
   - Clear author attribution with credentials
   - Medical reviewer disclosure
   - Publication and update dates
   - Structured data (Schema.org) for all content

3. **Content Structure**
   - 800-1200+ word articles
   - Educational, neutral tone (no fear-mongering)
   - Prominent medical disclaimers
   - No diagnosis or treatment recommendations

4. **Legal Pages** (All Required for AdSense)
   - About Us
   - Privacy Policy (GDPR/CCPA compliant)
   - Terms of Service
   - Medical Disclaimer
   - Contact Page
   - Affiliate Disclosure

## 📝 Adding New Articles

### Step 1: Add Article Metadata

Edit `lib/articles.ts`:

```typescript
export const NEW_ARTICLE: ArticleMetadata = {
  slug: 'your-article-slug',
  title: 'Your Article Title',
  description: 'Brief description for SEO',
  author: SAMPLE_AUTHORS['author-key'],
  reviewer: SAMPLE_AUTHORS['reviewer-key'],
  datePublished: '2025-01-15',
  dateModified: '2025-01-15',
  category: 'Health Topic',
  tags: ['tag1', 'tag2'],
  readingTime: 6,
}
```

### Step 2: Update Article Page

The article content is in `app/article/[slug]/page.tsx`. Either:
- Add content directly in the component
- Create a separate content management system
- Use MDX for markdown-based articles

### Step 3: Generate Static Paths

Update `generateStaticParams()` in `app/article/[slug]/page.tsx` to include your new article slug.

## 🎯 Ad Integration

### Current State
Ad slots are semantic placeholders (`<aside>` elements) ready for integration.

### Adding Real Ads

**For Google AdSense:**

1. Apply for AdSense account at https://adsense.google.com
2. Add your site and verify ownership
3. Once approved, replace ad placeholder code in `components/ads/AdSlot.tsx`:

```tsx
// Replace the placeholder div with:
<ins className="adsbygoogle"
     style={{ display: 'block' }}
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="XXXXXXXXXX"
     data-ad-format="auto"
     data-full-width-responsive="true">
</ins>
```

4. Add AdSense script to `app/layout.tsx`:

```tsx
<Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
  crossOrigin="anonymous"
  strategy="afterInteractive"
/>
```

## 🌐 Deployment

### Recommended: Cloudflare Pages (Unlimited Bandwidth)

```bash
# Build the site
npm run build

# Deploy to Cloudflare Pages
npx wrangler pages publish ./out
```

### Alternative: Vercel (Easiest)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Alternative: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

## 📋 Pre-Launch Checklist

### Content

- [ ] Add 5-10 high-quality articles (800+ words each)
- [ ] Ensure all articles have medical reviewers
- [ ] Include author bios with credentials
- [ ] Add relevant images (properly licensed)

### Legal

- [ ] Customize all legal pages with your information
- [ ] Update email addresses in constants.ts
- [ ] Add cookie consent banner (for GDPR)
- [ ] Review all disclaimers with a lawyer

### SEO

- [ ] Update SITE_CONFIG with your actual domain
- [ ] Add Google Search Console verification
- [ ] Submit sitemap.xml
- [ ] Set up Google Analytics (optional)

### AdSense Approval

- [ ] Custom domain (required - no subdomains)
- [ ] SSL certificate (automatic with hosting platforms)
- [ ] Sufficient unique content (10+ pages recommended)
- [ ] No prohibited content
- [ ] Professional design
- [ ] Working navigation
- [ ] Privacy Policy visible

## 🔧 Configuration

### Update Site Information

Edit `lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  name: 'CareNext',
  url: 'https://yourdomain.com',  // Update with your domain
  email: 'contact@yourdomain.com', // Update with your email
  // ... other settings
}
```

### Customize Design

Colors, fonts, and spacing can be customized in `tailwind.config.ts`.

## 📊 Performance Optimization

Built-in optimizations:
- Static site generation (no server required)
- Minimal JavaScript
- Optimized images
- No external font loading (system fonts)
- Semantic HTML
- Lazy loading

Target: 90+ Lighthouse score across all metrics

## 🛡️ Privacy & Compliance

### Cookie Consent (TODO)

Before going live with ads, integrate a cookie consent solution:
- CookieYes (https://www.cookieyes.com)
- Osano (https://www.osano.com)
- OneTrust (https://www.onetrust.com)

### Analytics

Consider privacy-friendly analytics:
- Cloudflare Web Analytics (built-in, privacy-friendly)
- Plausible Analytics
- Fathom Analytics

## 🤝 Contributing

This is a template project. Customize it for your needs:
1. Update branding and content
2. Add your team's authors and reviewers
3. Create your article content
4. Deploy to your chosen platform

## 📄 License

This is a starter template. Use it however you like for your projects.

## 🚨 Important Disclaimers

1. **Not Medical Advice:** This template provides a framework, but YOU are responsible for content accuracy
2. **Legal Review:** Have a lawyer review your legal pages before going live
3. **Medical Review:** Ensure all health content is reviewed by licensed professionals
4. **AdSense Approval:** This framework is optimized for AdSense, but approval is not guaranteed

## 💡 Tips for AdSense Approval

### DO:
✅ Write original, high-quality content (800+ words)
✅ Include author credentials and medical reviewers
✅ Use a custom domain (.com, .org, .net)
✅ Ensure fast loading speeds
✅ Make navigation clear and simple
✅ Add substantial content before applying (10+ articles)

### DON'T:
❌ Copy content from other sites
❌ Use misleading headlines
❌ Include prohibited content (adult, violence, drugs)
❌ Apply with incomplete site
❌ Use aggressive pop-ups or redirects
❌ Load page with ads (apply before adding ad code)

## 📞 Support

For questions about the code framework, open an issue on GitHub.

For medical content questions, consult healthcare professionals.

For AdSense policy questions, visit [Google AdSense Help](https://support.google.com/adsense).

---

**Built with care for CareNext** 🏥✨

