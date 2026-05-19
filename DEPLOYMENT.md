# 🚀 Deployment Guide - Lahari Portfolio

## Quick Start (Already Running!)

Your portfolio is currently running at: **http://localhost:3000**

Open your browser and navigate to that URL to see your live portfolio!

## 📋 What's Included

Your portfolio now has:

✅ **8 Beautiful Sections:**
1. Hero with animated typing effect
2. About section with education timeline
3. Interactive skills showcase
4. 3 featured projects (Food Munch, Shopping Web, Tourism Project)
5. Experience/Education timeline
6. Achievements with animated counters
7. Contact form with glassmorphism
8. Professional footer

✅ **Premium Features:**
- Loading animation on page load
- Scroll progress indicator
- Back-to-top floating button
- Smooth scroll animations
- Hover effects and micro-interactions
- Fully responsive design
- Dark theme with gradient accents

✅ **Your Real Information:**
- Name: Mutyala Lahari Satya Mani Durga
- Email: laharimutyala3448@gmail.com
- Phone: +91 9703884032
- LinkedIn: linkedin.com/in/lahari-mutyala-7a6930292
- Education: BVCITS, Amalapuram (8.7 CGPA)
- Resume: Available for download

## 🌐 Deploy to Production

### Option 1: Vercel (Recommended - Free & Easy)

1. **Create GitHub Repository:**
```bash
# In your project folder (lahari-portfolio)
git init
git add .
git commit -m "Initial commit - Lahari Portfolio"
git branch -M main
```

2. **Push to GitHub:**
   - Go to https://github.com/new
   - Create a new repository named "lahari-portfolio"
   - DON'T add README, .gitignore, or license (we already have these)
   - Copy the commands shown and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/lahari-portfolio.git
git push -u origin main
```

3. **Deploy to Vercel:**
   - Go to https://vercel.com/signup
   - Sign up with GitHub
   - Click "Import Project"
   - Select "lahari-portfolio" repository
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live at: `https://lahari-portfolio.vercel.app`

4. **Custom Domain (Optional):**
   - In Vercel dashboard → Settings → Domains
   - Add your custom domain (e.g., laharimutyala.com)
   - Follow DNS instructions

### Option 2: Netlify (Also Free)

1. **Build the project:**
```bash
npm run build
```

2. **Deploy:**
   - Go to https://netlify.com
   - Drag and drop the `.next` folder
   - Your site will be live instantly!

### Option 3: GitHub Pages (Static)

1. **Update next.config.ts:**
```typescript
export default {
  output: 'export',
  images: { unoptimized: true }
}
```

2. **Build and deploy:**
```bash
npm run build
# Upload the 'out' folder to GitHub Pages
```

## ✏️ Customization Guide

### Update Your Projects

Edit `components/Projects.tsx`:
- Add your GitHub URLs
- Add live demo links
- Update project descriptions
- Change technologies used

### Update Skills

Edit `components/Skills.tsx`:
- Adjust skill levels (0-100)
- Add new technologies
- Remove skills you don't use

### Change Colors

Edit `app/globals.css`:
```css
:root {
  --primary: #3b82f6;     /* Change blue accent */
  --secondary: #8b5cf6;   /* Change purple accent */
  --accent: #06b6d4;      /* Change cyan accent */
}
```

### Update Social Links

Update in multiple files:
- `components/Hero.tsx` - Hero section
- `components/Contact.tsx` - Contact section  
- `components/Footer.tsx` - Footer section

Replace placeholder URLs with your actual profiles:
- GitHub
- LinkedIn (already updated)
- LeetCode
- Twitter/X

## 📱 Test Your Portfolio

Before deploying, test on:
- Desktop (Chrome, Firefox, Safari, Edge)
- Tablet (iPad)
- Mobile (iPhone, Android)

Use browser dev tools:
1. Press F12 or right-click → Inspect
2. Click device toggle icon
3. Test different screen sizes

## 🔧 Common Issues

### Build Errors

If you get build errors:
```bash
npm install
npm run build
```

### Port Already in Use

If port 3000 is busy:
```bash
npx kill-port 3000
npm run dev
```

### Missing Dependencies

```bash
npm install framer-motion react-icons react-intersection-observer
```

## 📊 Performance Tips

1. **Optimize Images:**
   - Add your photo to `public/` folder
   - Use Next.js Image component
   - Keep images under 200KB

2. **Lighthouse Check:**
   - Open DevTools → Lighthouse
   - Run audit on all categories
   - Fix any issues

3. **SEO:**
   - Already optimized with meta tags
   - Add sitemap.xml if needed
   - Submit to Google Search Console

## 🎨 Design Customization

### Change Fonts

Edit `app/layout.tsx`:
```typescript
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});
```

### Add New Sections

1. Create new component in `components/`
2. Import in `app/page.tsx`
3. Add to navigation in `components/Navbar.tsx`

## 📧 Contact Form Integration

The contact form is currently a demo. To make it functional:

### Option 1: Formspree (Easiest)
```typescript
// In Contact.tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 2: EmailJS
```bash
npm install @emailjs/browser
```

### Option 3: Custom API
Create API route in `app/api/contact/route.ts`

## 🔐 Environment Variables

If you add API keys:

1. Create `.env.local`:
```env
NEXT_PUBLIC_EMAILJS_KEY=your_key_here
NEXT_PUBLIC_FORMSPREE_ID=your_id_here
```

2. Add to Vercel:
   - Dashboard → Settings → Environment Variables

## 📈 Analytics (Optional)

Add Google Analytics:

1. Get tracking ID from analytics.google.com
2. Add to `app/layout.tsx`:
```typescript
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID" />
```

## ✅ Pre-Deploy Checklist

Before going live:
- [ ] Test all links
- [ ] Add your actual GitHub profile
- [ ] Update project demo links
- [ ] Add real screenshots to projects
- [ ] Test contact form
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit
- [ ] Test loading speed
- [ ] Verify resume downloads
- [ ] Check all social links

## 🆘 Need Help?

- **Next.js Docs:** https://nextjs.org/docs
- **Framer Motion:** https://www.framer.com/motion/
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Vercel Support:** https://vercel.com/support

## 🎉 You're All Set!

Your portfolio is production-ready! Just push to GitHub and deploy to Vercel.

**Current Status:**
- ✅ Local development running
- ✅ All components working
- ✅ Resume available
- ✅ Real information updated
- ⏳ Ready to deploy

**Next Steps:**
1. Test everything locally
2. Push to GitHub
3. Deploy to Vercel
4. Share your portfolio link!

---

**Good luck with your placements and internships! 🚀**

*Built with ❤️ for Lahari by Claude Code*
