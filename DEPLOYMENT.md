# Vercel Deployment Guide

## Quick Setup for ppg.justinwong.io

### 1. Prepare Repository
Your project is now ready for deployment with:
- ✅ Vercel Analytics integrated
- ✅ Speed Insights enabled
- ✅ Production optimizations configured
- ✅ Build successfully tested

### 2. Deploy to Vercel

#### Option A: Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"

#### Option B: Vercel CLI
```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from project directory
cd clinical-guideline-explorer
vercel --prod
```

### 3. Configure Custom Domain

Since you already have `justinwong.io` on Vercel:

1. **In Vercel Dashboard:**
   - Go to your new project settings
   - Navigate to "Domains" tab
   - Add domain: `ppg.justinwong.io`
   - Vercel will automatically configure the subdomain

2. **DNS Configuration:**
   - If using external DNS, add CNAME record:
     ```
     ppg.justinwong.io → cname.vercel-dns.com
     ```
   - If using Vercel DNS, it's automatic

### 4. Environment Variables
No additional environment variables needed - Vercel automatically provides:
- `VERCEL_ANALYTICS_ID` (for analytics)
- `VERCEL_URL` (for deployment URL)

### 5. Verify Deployment

After deployment, check:
- ✅ Site loads at `https://ppg.justinwong.io`
- ✅ Analytics tracking in Vercel dashboard
- ✅ Speed Insights data collection
- ✅ Mobile responsiveness
- ✅ All interactive components work

### 6. Performance Optimizations Included

Your deployment includes:
- **Static Site Generation** - Pre-rendered pages for fast loading
- **Image Optimization** - WebP/AVIF formats with CDN
- **Bundle Optimization** - Tree shaking and code splitting
- **Edge Caching** - Global CDN distribution
- **Compression** - Gzip/Brotli compression enabled

### 7. Monitoring & Analytics

Access your analytics at:
- **Vercel Analytics**: Project dashboard → Analytics tab
- **Speed Insights**: Project dashboard → Speed tab
- **Real User Monitoring**: Automatic performance tracking

### 8. Automatic Deployments

Once connected:
- Push to `main` branch → Automatic production deployment
- Push to other branches → Preview deployments
- Pull requests → Preview deployments with unique URLs

### 9. Build Configuration

Your `vercel.json` is configured for:
- Sydney region deployment (`syd1`) for Australian users
- 10-second function timeout
- Optimized build process

### Troubleshooting

If deployment fails:
1. Check build logs in Vercel dashboard
2. Verify all dependencies are in `package.json`
3. Ensure no TypeScript errors: `npm run build`
4. Check environment variables if needed

### Next Steps

After successful deployment:
1. Test all interactive components
2. Verify mobile experience
3. Check analytics data collection
4. Set up monitoring alerts in Vercel
5. Consider adding more guidelines to the content directory

Your Clinical Guideline Explorer is now production-ready! 🚀