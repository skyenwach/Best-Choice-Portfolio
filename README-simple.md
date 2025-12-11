# Olukoju BestChoice Portfolio

A professional single-page portfolio for social media strategist Olukoju BestChoice.

## Quick Start

1. **Drop your pictures into the folders above**
   - Hero image: `/public/images/hero.webp`
   - Profile photo: `/public/images/profile.webp`
   - Competency backgrounds: `/public/images/competencies/` (5 images)

2. **Run npm install (once)**
   ```bash
   npm install
   ```

3. **Run npx vercel --prod → live URL in 2 min**
   ```bash
   npm run build
   npm run export
   npx vercel --prod
   ```

## Features

- ✅ Next.js 14 with App Router
- ✅ Tailwind CSS 3.4
- ✅ Dark mode toggle
- ✅ Animated counters with GSAP
- ✅ Auto-rotating testimonials
- ✅ Contact form with FormSubmit
- ✅ Glass card effects
- ✅ Responsive design
- ✅ SEO optimized
- ✅ Accessibility compliant

## Folder Structure

```
📁 public/
├─ 📁 images/
│  ├─ hero.webp          ← drop your hero here
│  ├─ profile.webp       ← drop your head-shot here
│  ├─ competencies/      ← 5 card backgrounds (easy swap)
│  ├─ projects/          ← 3 placeholder project images
│  └─ shapes/            ← decorative shapes
├─ admin/                ← CMS config
└─ favicon.ico
📁 content/              ← JSON files (text editable via /admin)
📄 package.json
📄 next.config.js
📄 tailwind.config.js
📄 README-simple.md      ← this file
```

## Customization

- Colors: Edit `tailwind.config.js` to modify the color scheme
- Content: All text content is in the main page component
- Images: Replace placeholder images in `/public/images/`
- CV Link: Update the Google Drive link in the hero and footer sections

## Deployment

The project is configured for static export and ready for Vercel deployment:

```bash
npm run build
npm run export
npx vercel --prod
```

Or simply drag the project folder into Vercel's web interface.

## Contact

For questions or support, contact:
- Email: sunshinesocialss@gmail.com
- Phone: +234 811 775 6100
- Instagram: @thesunshinesocials_