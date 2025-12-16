# Deployment Guide for CareNext

This guide covers deployment to various free hosting platforms.

## Prerequisites

1. **Custom Domain** (required for AdSense)
   - Purchase from: Namecheap, Cloudflare Registrar, Google Domains
   - Cost: ~$10/year

2. **Built Site**
   ```bash
   npm run build
   # This creates the /out directory with static HTML
   ```

## 🌐 Deployment Options

---

## Option 1: Cloudflare Pages (Recommended)

**Pros:** Unlimited bandwidth, fastest CDN, free analytics

### Via Dashboard (Easiest)

1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. Connect your GitHub repository
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/`
4. Deploy!

### Via CLI

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
wrangler pages publish ./out --project-name=carenext
```

### Add Custom Domain

1. Go to Pages project → Custom domains
2. Add your domain (e.g., `carenext.com`)
3. Update DNS records at your registrar:
   ```
   Type: CNAME
   Name: @
   Target: [your-project].pages.dev
   ```

---

## Option 2: Vercel (Easiest Setup)

**Pros:** Zero-config Next.js support, fastest deployment

### Via Dashboard

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel auto-detects Next.js settings
5. Deploy!

### Via CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# For production deployment
vercel --prod
```

### Add Custom Domain

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS at your registrar:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

---

## Option 3: Netlify

**Pros:** Easy form handling, good documentation

### Via Dashboard

1. Go to [Netlify](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
5. Deploy!

### Via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=./out
```

### Add Custom Domain

1. Go to Site settings → Domain management
2. Add custom domain
3. Netlify provides DNS instructions

---

## Option 4: GitHub Pages

**Pros:** Free, simple, integrated with GitHub

### Setup

1. Create repository on GitHub
2. Push your code
3. Add deployment script to `package.json`:

```json
{
  "scripts": {
    "deploy": "next build && touch out/.nojekyll && gh-pages -d out -t true"
  }
}
```

4. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

5. Deploy:
```bash
npm run deploy
```

6. Enable GitHub Pages in repository settings:
   - Go to Settings → Pages
   - Source: gh-pages branch
   - Save

### Add Custom Domain

1. Go to Settings → Pages
2. Add custom domain
3. Update DNS at your registrar:
   ```
   Type: A
   Name: @
   Values:
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
   
   Type: CNAME
   Name: www
   Value: yourusername.github.io
   ```

---

## DNS Configuration Tips

### Typical Setup for Custom Domain

Most platforms need:

**Apex domain (carenext.com):**
- Either A records (pointing to platform's IPs)
- Or CNAME flattening (if your DNS supports it)

**WWW subdomain (www.carenext.com):**
- CNAME record pointing to platform

### Cloudflare DNS (Recommended)

Benefits:
- Free DNS management
- CNAME flattening support
- Automatic SSL
- Fast propagation

Setup:
1. Add your domain to Cloudflare
2. Update nameservers at your registrar
3. Add CNAME records for your hosting platform

---

## Post-Deployment Checklist

### Immediate

- [ ] Verify site loads at custom domain
- [ ] Test all pages (About, Privacy, Articles, Contact)
- [ ] Verify SSL certificate is active (HTTPS)
- [ ] Check mobile responsiveness
- [ ] Test navigation menu

### SEO Setup

- [ ] Add site to Google Search Console
- [ ] Submit sitemap.xml
- [ ] Verify structured data with [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Set up Google Analytics (optional)

### Performance

- [ ] Run Lighthouse audit (target: 90+ all metrics)
- [ ] Test page load speed with [PageSpeed Insights](https://pagespeed.web.dev)
- [ ] Verify images are optimized
- [ ] Check Core Web Vitals

### Legal/Compliance

- [ ] Verify Privacy Policy is accessible
- [ ] Add cookie consent banner (before adding ads)
- [ ] Test contact form (if applicable)
- [ ] Ensure medical disclaimer is visible on all articles

---

## AdSense Application

**Wait before applying:**
- Have 10+ high-quality articles
- Site has been live for 2+ weeks
- Consistent traffic (not required, but helps)

**Application process:**
1. Go to [Google AdSense](https://adsense.google.com)
2. Add your site
3. Verify ownership (add verification code to `<head>`)
4. Submit for review
5. Wait 1-3 weeks for approval

**After approval:**
1. Add ad code to `components/ads/AdSlot.tsx`
2. Add AdSense script to `app/layout.tsx`
3. Wait 24-48 hours for ads to start showing

---

## Troubleshooting

### Build Fails

**Error: `Module not found`**
- Run: `npm install`
- Check all imports use correct paths

**Error: `Type error in tsx files`**
- Run: `npm run build` locally first
- Fix TypeScript errors before deploying

### Site Not Loading

**DNS not resolving:**
- Wait 24-48 hours for propagation
- Verify DNS records with `dig carenext.com` or [DNS Checker](https://dnschecker.org)

**SSL Certificate error:**
- Most platforms auto-provision SSL (wait 10-15 minutes after DNS setup)
- Ensure DNS is properly configured

### Performance Issues

**Slow loading:**
- Check image sizes (compress if needed)
- Verify static export completed successfully
- Test on multiple devices/networks

---

## Monitoring & Maintenance

### Free Monitoring Tools

1. **Uptime:** UptimeRobot (free tier: 50 monitors)
2. **Analytics:** Cloudflare Web Analytics (built-in, privacy-friendly)
3. **Search Console:** Google Search Console (essential for SEO)
4. **Speed:** PageSpeed Insights (Google's free tool)

### Regular Tasks

**Weekly:**
- Check site is loading properly
- Review any error logs
- Monitor search console for issues

**Monthly:**
- Add new articles (maintain publishing schedule)
- Update content if medical guidelines change
- Review analytics and traffic patterns

**Quarterly:**
- Update dependencies: `npm update`
- Review and update legal pages if needed
- Check for broken links

---

## Scaling Tips

### When You Grow

1. **Add more content:**
   - Consistent publishing schedule (1-2 articles/week)
   - Diversify topics within health niche

2. **Improve SEO:**
   - Research keywords
   - Optimize existing articles
   - Build internal links

3. **Upgrade hosting (if needed):**
   - Cloudflare Pages: unlimited (no upgrade needed)
   - Vercel: Pro plan if you exceed 100GB bandwidth
   - Consider CDN if traffic grows significantly

4. **Add features:**
   - Newsletter signup
   - Related articles
   - Search functionality
   - User comments (moderated)

---

## Support Resources

- **Next.js:** https://nextjs.org/docs
- **Cloudflare Pages:** https://developers.cloudflare.com/pages
- **Vercel:** https://vercel.com/docs
- **AdSense Help:** https://support.google.com/adsense
- **Search Console:** https://support.google.com/webmasters

---

**Good luck with your deployment! 🚀**

