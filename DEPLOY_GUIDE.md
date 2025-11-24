# Jyotirling Painters Website - Deployment Guide

## 🚀 Quick Deploy to Vercel

### Prerequisites
- GitHub account
- Vercel account (free)

### Steps:

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit - Ready for deployment"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite
   - Click "Deploy"
   - Done! Your site will be live in ~2 minutes

### Environment Variables (if needed):
- None required for this project

### Custom Domain:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## 📱 Testing Before Deployment

### Local Testing:
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Test Checklist:
- [ ] All pages load
- [ ] Navigation works
- [ ] Forms function
- [ ] Images load
- [ ] Mobile responsive
- [ ] No console errors

## 🔍 SEO Verification

After deployment:
1. Google Search Console: https://search.google.com/search-console
2. Bing Webmaster Tools: https://www.bing.com/webmasters
3. PageSpeed Insights: https://pagespeed.web.dev/

## 📊 Analytics Setup

Add to `index.html` before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎯 Post-Deployment

1. Test all pages on live site
2. Submit sitemap to Google Search Console
3. Set up Google My Business
4. Monitor Core Web Vitals
5. Check mobile usability

---

**Need help?** Check DEPLOYMENT.md for detailed checklist.
