# Development Guide

This guide will help you customize and extend the premium portfolio template.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Customization Guide

### 1. Update Personal Information

**Navigation & Branding** (`src/components/Navbar.tsx`)
```typescript
// Change the brand name
<motion.div className="text-2xl font-bold gradient-text">
  YOUR_NAME
</motion.div>
```

**Hero Section** (`src/components/Hero.tsx`)
- Update the headline, subheadline, and description
- Change "Welcome to excellence" tagline
- Update CTA button text

**Contact Information** (`src/components/Contact.tsx`)
```typescript
// Update email and location
{
  url: 'mailto:your.email@domain.com',
  href: 'https://linkedin.com/in/yourprofile',
  // etc
}
```

### 2. Add Your Projects

Edit `src/components/Projects.tsx`:

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Describe what your project does',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    thumbnail: 'bg-gradient-to-br from-neon-purple to-neon-blue',
    liveLink: 'https://your-project.com',
    githubLink: 'https://github.com/yourname/project',
  },
  // Add more projects...
];
```

### 3. Update Skills

Edit `src/components/Skills.tsx`:

```typescript
const skillsData = {
  'Frontend': [
    { name: 'Skill Name', level: 95 },
    // Add more skills...
  ],
  'Backend': [
    // Backend skills...
  ],
  'Tools & Others': [
    // Tools...
  ],
};
```

### 4. Update Experience Timeline

Edit `src/components/About.tsx`:

```typescript
const experiences = [
  {
    year: '2024',
    title: 'Your Job Title',
    company: 'Company Name',
    description: 'What you did',
  },
  // Add more experiences...
];
```

### 5. Update Testimonials

Edit `src/components/Testimonials.tsx`:

```typescript
const testimonials = [
  {
    author: 'Name',
    role: 'Position, Company',
    content: 'What they said about you',
    avatar: '👨‍💼', // or any emoji
  },
  // Add more testimonials...
];
```

### 6. Update Services

Edit `src/components/Experience.tsx`:

```typescript
const services = [
  {
    icon: '⚡',
    title: 'Service Name',
    description: 'Service description',
  },
  // Add more services...
];
```

## Color Customization

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  // Change neon colors
  neon: '#00ff88',        // Main neon green
  'neon-blue': '#00d4ff',  // Accent blue
  'neon-purple': '#a855f7', // Accent purple
}
```

## Animation Customization

### Particle Grid

Edit `src/components/ParticleGrid.tsx`:
- Adjust number of particles: `for (let i = 0; i < 30; i++)`
- Change connection distance: `if (distance < 150)`
- Modify particle speed: `vx: (Math.random() - 0.5) * 0.5`
- Change color: `'rgba(0, 255, 136, ...)'`

### Scroll Animations

All components use `react-intersection-observer` for scroll triggers. Adjust in individual components:

```typescript
const { ref, inView } = useInView({ 
  threshold: 0.3,      // When 30% of component is visible
  triggerOnce: true    // Trigger animation only once
});
```

### Framer Motion

Animations are controlled with variants. Example from Hero:

```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};
```

## Typography

Default font is "Inter" from Google Fonts. Change in `src/app/layout.tsx`:

```typescript
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
  rel="stylesheet"
/>
```

Then update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
}
```

## Adding New Sections

1. **Create component:**
   ```bash
   src/components/NewSection.tsx
   ```

2. **Import in page:**
   ```typescript
   import { NewSection } from '@/components/NewSection';
   ```

3. **Add to page:**
   ```typescript
   <NewSection />
   ```

4. **Add to navigation:**
   Update `src/components/Navbar.tsx` with new section link

## Performance Optimization

### Image Optimization

Use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority // For above-the-fold images
/>
```

### Code Splitting

Components are automatically code-split. For large components, use dynamic imports:

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'));
```

### SEO

Update metadata in `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Portfolio Title',
  description: 'Your portfolio description',
  openGraph: {
    title: 'Your Portfolio Title',
    description: 'Your portfolio description',
    images: [{ url: '/og-image.png' }],
  },
};
```

## Deployment

### Vercel (Recommended)

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel
# Visit https://vercel.com/new
# Select your GitHub repository
# Click Deploy
```

### Custom Domain

1. Update `next.config.js` with `metadataBase`:
   ```javascript
   metadataBase: new URL('https://yourdomain.com'),
   ```

2. Update metadata in `src/app/layout.tsx`

### Environment Variables

Create `.env.local` for sensitive data:

```
NEXT_PUBLIC_FORM_API_URL=https://your-api.com
```

## Testing

### Build locally:
```bash
npm run build
npm run start
```

### Check for TypeScript errors:
```bash
npx tsc --noEmit
```

## Troubleshooting

### Port already in use
```bash
npm run dev -- -p 3001
```

### Clear cache
```bash
rm -rf .next
npm run dev
```

### TypeScript errors
```bash
npx tsc --noEmit
```

## Best Practices

1. **Keep it fast:** Remove unused animations, optimize images
2. **Keep it accessible:** Test with keyboard navigation, screen readers
3. **Keep it responsive:** Test on mobile devices
4. **Keep it simple:** Don't overload with too many animations
5. **Keep it updated:** Regularly update dependencies

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)

## Support

For issues and questions, refer to the official documentation of each tool.
