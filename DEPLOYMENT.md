# Deployment Guide

Complete instructions for deploying your premium portfolio to production.

## Quick Deploy to Vercel (Recommended)

### Step 1: Prepare Your Code

```bash
# Ensure all changes are committed
git add .
git commit -m "Initial portfolio commit"

# Create a GitHub repository
# https://github.com/new
```

### Step 2: Push to GitHub

```bash
git remote add origin https://github.com/yourusername/portfolio.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

1. Visit https://vercel.com/new
2. Import your GitHub repository
3. Click "Deploy"
4. Your site will be live in seconds!

### Step 4: Connect Custom Domain

1. Go to Vercel Dashboard
2. Select your project
3. Settings → Domains
4. Add your custom domain
5. Update DNS records (Vercel will provide instructions)

## Before Deployment

### Update Site Configuration

Edit `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Name | Portfolio',
  description: 'Your portfolio description',
  openGraph: {
    type: 'website',
    url: 'https://yourdomain.com',  // ← Update this
    title: 'Your Name | Portfolio',
    description: 'Your portfolio description',
    images: [{ url: 'https://yourdomain.com/og-image.png' }],
  },
};
```

Update `next.config.js`:

```javascript
const nextConfig = {
  // ... other config
  // For metadataBase
};
```

### Create .env.local

```bash
# Contact form API (optional)
NEXT_PUBLIC_FORM_API_URL=https://your-api.com
```

### Update Content

1. Update `src/components/Navbar.tsx` - Your name
2. Update `src/components/Hero.tsx` - Headline and description
3. Update `src/components/About.tsx` - Your experience
4. Update `src/components/Skills.tsx` - Your skills
5. Update `src/components/Projects.tsx` - Your projects
6. Update `src/components/Experience.tsx` - Your services
7. Update `src/components/Testimonials.tsx` - Your testimonials
8. Update `src/components/Contact.tsx` - Your contact info

### Add og-image.png

Create a 1200x630px image for social sharing:

```bash
# Place in public/og-image.png
```

## Alternative Deployment Options

### Netlify

```bash
# 1. Push to GitHub (see above)

# 2. Visit https://app.netlify.com

# 3. Click "New site from Git"

# 4. Select your repository

# 5. Build settings:
#    Command: npm run build
#    Publish directory: .next
```

### Self-Hosted (VPS)

```bash
# 1. Build locally
npm run build

# 2. Copy .next, public, and node_modules to server

# 3. Install Node.js on server

# 4. Start with PM2:
npm install -g pm2
pm2 start "npm start" --name portfolio

# 5. Setup reverse proxy with nginx
```

### Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## Environment Variables

### Vercel Environment Variables

In Vercel Dashboard:

1. Settings → Environment Variables
2. Add variables:

```
NEXT_PUBLIC_GA_ID=your-analytics-id
NEXT_PUBLIC_FORM_API_URL=your-api-url
```

## SSL/HTTPS

- **Vercel**: Automatic SSL (included)
- **Netlify**: Automatic SSL (included)
- **Self-hosted**: Use Let's Encrypt with Certbot

```bash
sudo certbot certonly --standalone -d yourdomain.com
```

## Domain Configuration

### For Vercel

In Vercel Dashboard:
1. Project Settings → Domains
2. Add your domain
3. Update nameservers or CNAME records (Vercel provides instructions)

### DNS Records (if using external DNS)

For A record (if applicable):
```
Type: A
Name: @
Value: 76.76.19.165 (Vercel's IP - verify with Vercel)
```

For CNAME record:
```
Type: CNAME
Name: www
Value: yourdomain.vercel.app
```

## CDN & Caching

### Vercel (Built-in)

- Automatic global CDN
- Edge middleware support
- Automatic caching headers
- Image optimization

### Custom Headers (in vercel.json)

```json
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "no-cache" }
      ]
    }
  ]
}
```

## Monitoring

### Vercel Analytics

1. Dashboard → Analytics
2. Monitor Core Web Vitals
3. View error tracking

### Google Analytics

Add to `src/app/layout.tsx`:

```typescript
// Add GA script
<script
  async
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
/>
```

## Performance Optimization

### Image Optimization

In Next.js, use the Image component:

```typescript
import Image from 'next/image';

<Image
  src="/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority={true} // For above-the-fold
/>
```

### Preload Critical Resources

In `src/app/layout.tsx`:

```typescript
<link rel="preload" as="image" href="/og-image.png" />
<link rel="preload" as="font" href="/fonts/inter.woff2" type="font/woff2" crossOrigin="anonymous" />
```

## Security

### Security Headers (Vercel)

In `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

### Rate Limiting

Use Vercel's built-in rate limiting or API routes with middleware.

## Backup & Version Control

```bash
# Always keep backups in GitHub
git tag -a v1.0.0 -m "Production release"
git push origin v1.0.0

# For rollback
git revert <commit-hash>
git push origin main
```

## Troubleshooting

### 404 Errors on Refresh

Already handled by Next.js - no configuration needed.

### Images Not Loading

1. Ensure images in `/public` folder
2. Use proper relative paths
3. Check file permissions

### Slow Site

1. Check bundle size: `npm run build`
2. Profile with Lighthouse
3. Check Core Web Vitals in Vercel Analytics
4. Optimize images
5. Remove unused dependencies

### Build Failures

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build

# Check for TypeScript errors
npx tsc --noEmit
```

## Post-Deployment

### Monitor Performance

1. Set up Google Analytics
2. Monitor Vercel Analytics
3. Check Core Web Vitals weekly
4. Monitor error rates

### Keep Updated

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update to major versions (be careful)
npm install next@latest react@latest
```

### Maintain Content

- Update projects regularly
- Refresh testimonials
- Keep skills current
- Update experience timeline

## FAQ

**Q: How long does deployment take?**
A: Usually 30-60 seconds on Vercel

**Q: Can I preview before going live?**
A: Yes, use Vercel preview deployments

**Q: How do I rollback a deployment?**
A: Use Vercel Dashboard → Deployments → Redeploy

**Q: Is there a cost?**
A: Vercel free tier includes everything needed

**Q: Can I use a subdomain?**
A: Yes, add in Vercel Domain settings

**Q: How do I add email contact form?**
A: Use services like Formspree, Basin, or Getform

## Support

- Vercel Support: https://vercel.com/support
- Next.js Docs: https://nextjs.org/docs
- GitHub Issues: Post issues on your repo
