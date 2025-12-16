# CareNext - Quick Start Guide

Get CareNext running in **5 minutes**! 🚀

## ✅ What's Already Done

Your CareNext framework is **production-ready** with:
- ✅ Complete Next.js setup with TypeScript
- ✅ All legal pages (About, Privacy, Terms, Disclaimer, Contact, Affiliate)
- ✅ Sample health article with proper structure
- ✅ AdSense-compliant design and layout
- ✅ Schema.org structured data for SEO
- ✅ Mobile-responsive, premium design
- ✅ Static export configuration
- ✅ No linting errors

## 🚀 Start Development

### 1. Run the Development Server

```bash
npm run dev
```

Visit **http://localhost:3000** to see your site!

### 2. Explore the Site

Navigate to:
- **Homepage:** http://localhost:3000
- **Sample Article:** http://localhost:3000/article/understanding-sleep-patterns
- **About Us:** http://localhost:3000/about
- **Privacy Policy:** http://localhost:3000/privacy-policy
- **Other pages:** /terms-of-service, /medical-disclaimer, /contact, /affiliate-disclosure

## 📝 Customize Your Site

### Step 1: Update Site Information

Edit `lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  name: 'CareNext',              // Your site name
  url: 'https://carenext.com',   // Your domain
  email: 'contact@carenext.com', // Your email
  // ...
}
```

### Step 2: Customize Legal Pages

Update these pages with your actual information:
- `app/about/page.tsx` - Your team, mission, credentials
- `app/privacy-policy/page.tsx` - Review with lawyer if needed
- `app/contact/page.tsx` - Your contact details

### Step 3: Add Your First Article

1. **Add metadata** in `lib/articles.ts`:

```typescript
export const YOUR_ARTICLE: ArticleMetadata = {
  slug: 'your-article-slug',
  title: 'Your Article Title',
  description: 'Brief SEO description',
  author: SAMPLE_AUTHORS['author-key'],
  reviewer: SAMPLE_AUTHORS['dr-sarah-johnson'],
  datePublished: '2025-01-15',
  dateModified: '2025-01-15',
  category: 'Health Topic',
  tags: ['health', 'wellness'],
  readingTime: 6,
}
```

2. **Update article template** in `app/article/[slug]/page.tsx`:
   - Replace placeholder content with your article
   - Ensure 800+ words
   - Keep medical disclaimer visible

3. **Add to static paths** in the same file:

```typescript
export async function generateStaticParams() {
  return [
    { slug: 'understanding-sleep-patterns' },
    { slug: 'your-article-slug' },  // Add your new article
  ]
}
```

### Step 4: Add Author Profiles

Edit `lib/articles.ts` to add your team:

```typescript
export const SAMPLE_AUTHORS: Record<string, ArticleAuthor> = {
  'your-author-id': {
    name: 'Your Name',
    credentials: 'Your credentials',
    bio: 'Your bio...',
  },
  // ...
}
```

## 🎨 Customize Design

### Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    800: '#1e40af', // Change brand color
  },
  accent: {
    600: '#0d9488', // Change accent
  },
}
```

### Typography

Edit `app/globals.css` for custom styles.

## 🔍 SEO Optimization

### Before Going Live:

1. **Update robots.txt** with your sitemap URL
2. **Generate sitemap.xml** (use Next.js sitemap feature or tool)
3. **Add Google Search Console verification**
4. **Optimize meta descriptions** in each page

## 📦 Build for Production

```bash
npm run build
```

This creates the `/out` directory with static HTML files ready for deployment.

## 🌐 Deploy Your Site

### Quick Deploy Options:

**Cloudflare Pages (Recommended):**
```bash
npm install -g wrangler
wrangler pages publish ./out --project-name=carenext
```

**Vercel (Easiest):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=./out
```

See `DEPLOYMENT.md` for detailed deployment guides.

## 📋 Pre-Launch Checklist

### Content
- [ ] Write 5-10 high-quality articles (800+ words each)
- [ ] Add author bios with credentials
- [ ] Include medical reviewer for each article
- [ ] Optimize all images

### Legal
- [ ] Customize all legal pages
- [ ] Update contact information
- [ ] Review privacy policy
- [ ] Add cookie consent (when adding ads)

### Technical
- [ ] Update SITE_CONFIG with your domain
- [ ] Build successfully (`npm run build`)
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit (target: 90+)

### SEO
- [ ] Submit to Google Search Console
- [ ] Generate and submit sitemap
- [ ] Optimize meta descriptions
- [ ] Test structured data

## 💰 AdSense Setup

### When to Apply:
- ✅ Have 10+ quality articles
- ✅ Site live for 2+ weeks
- ✅ All legal pages complete
- ✅ Custom domain active

### How to Apply:
1. Go to https://adsense.google.com
2. Add your site
3. Add verification code to `app/layout.tsx`
4. Wait 1-3 weeks for approval

### After Approval:
1. Edit `components/ads/AdSlot.tsx`
2. Replace placeholder with AdSense code
3. Add AdSense script to `app/layout.tsx`

## 🆘 Common Issues

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next out node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Try different port
npm run dev -- -p 3001
```

### TypeScript Errors
- Check all imports use correct paths
- Verify all files saved
- Run `npm run build` to see detailed errors

## 📚 Next Steps

1. **Content Strategy:** Plan 20+ article topics
2. **Publishing Schedule:** 1-2 articles per week
3. **SEO Research:** Use Google Trends, Answer The Public
4. **Build Backlinks:** Guest posting, directory submissions
5. **Monitor Analytics:** Set up tracking once live

## 🎯 AdSense Approval Tips

### DO:
✅ Original, well-researched content
✅ Clear author attribution
✅ Mobile-friendly design
✅ Fast loading speed
✅ Easy navigation
✅ Substantial content (10+ articles)

### DON'T:
❌ Copy content from other sites
❌ Misleading headlines
❌ Thin or low-quality content
❌ Too many ads (not an issue yet!)
❌ Broken links or pages

## 📞 Need Help?

- **Technical issues:** Check Next.js docs: https://nextjs.org/docs
- **AdSense policies:** https://support.google.com/adsense
- **SEO guidance:** https://developers.google.com/search/docs

---

## 🎉 You're Ready!

Your CareNext framework is **production-ready**. Now focus on:
1. Creating quality health content
2. Optimizing for SEO
3. Building consistent publishing schedule
4. Applying for AdSense when ready

**Good luck with your health content platform!** 🏥✨

