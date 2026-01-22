# **Art Gallery Site - Complete Start Guide**
*Next.js 15 + shadcn/ui + Stripe | January 2026*

---

## **🚀 STEP 1: Create Project**

```bash
# Create Next.js 15 app
npx create-next-app@latest art-gallery

# When prompted, choose:
✅ TypeScript? → Yes
✅ ESLint? → Yes  
✅ Tailwind CSS? → Yes
✅ App Router? → Yes
✅ Import alias (@/*)? → Yes

cd art-gallery
```

---

## **🎨 STEP 2: Install shadcn/ui**

```bash
# Initialize shadcn/ui
npx shadcn@latest init

# When prompted, choose:
✅ Style → New York (cleaner)
✅ Base color → Slate
✅ CSS variables → Yes

# Install recommended components
npx shadcn@latest add card button dialog sheet form input textarea carousel badge separator
```

---

## **📦 STEP 3: Install Additional Libraries**

```bash
npm install @stripe/stripe-js framer-motion yet-another-react-lightbox react-hook-form zod
```

---

## **🛠️ STEP 4: Project Structure**

```
art-gallery/
├── app/
│   ├── page.tsx          # Homepage
│   ├── gallery/
│   │   └── page.tsx      # Gallery page
│   ├── about/
│   │   └── page.tsx      # About page
│   └── layout.tsx        # Main layout
├── components/
│   ├── ui/               # shadcn components (auto-generated)
│   ├── gallery-grid.tsx  # Custom gallery component
│   ├── painting-card.tsx # Individual painting card
│   └── navbar.tsx        # Navigation
├── lib/
│   └── paintings.ts      # Painting data
└── public/
    └── paintings/        # Your images
```

---

## **💰 STEP 5: Stripe Setup (EU)**

```bash
# Install Stripe
npm install stripe @stripe/stripe-js

# Create Stripe account
1. Go to https://stripe.com
2. Sign up (select your EU country)
3. Complete verification (ID + bank details)
4. Set currency to EUR
5. Get your API keys from Dashboard → Developers → API keys
```

**Add to `.env.local`:**
```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

---

## **🎯 STEP 6: Your Tech Stack Summary**

| Component | Technology | Why |
|-----------|-----------|-----|
| Framework | **Next.js 15** | Latest, fastest, App Router |
| UI Library | **shadcn/ui** | Beautiful, customizable components |
| Styling | **Tailwind CSS v3** | Utility-first CSS |
| Payments | **Stripe** | EU-friendly, handles VAT |
| Hosting | **Vercel** | Free, made for Next.js |
| Forms | **React Hook Form + Zod** | Best form handling |
| Animations | **Framer Motion** | Smooth transitions |
| Images | **Next.js Image** | Auto-optimization |

---

## **🎨 STEP 7: Color Palette (Bordeaux/Cream)**

Add to `tailwind.config.ts`:

```typescript
module.exports = {
  theme: {
    extend: {
      colors: {
        bordeaux: {
          50: '#fdf2f4',
          100: '#fce7eb',
          500: '#9f1239',  // Main bordeaux
          800: '#701a26',
          900: '#5c1520',
        },
        cream: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
        }
      }
    }
  }
}
```

---

## **📋 STEP 8: Quick Deploy to Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, then your site is LIVE!
```

**Or use Vercel Dashboard:**
1. Go to vercel.com
2. Import your GitHub repo
3. Click Deploy
4. Done! ✨

---

## **🧩 Components You'll Use**

**Core (must install):**
- `card` - Painting displays
- `button` - Buy/Contact buttons
- `dialog` - Painting details popup
- `sheet` - Mobile menu
- `form` + `input` + `textarea` - Contact form

**Polish (recommended):**
- `carousel` - Featured paintings
- `badge` - "SOLD" / "NEW" labels
- `separator` - Visual breaks

---

## **✅ Checklist**

```
□ Created Next.js 15 project with App Router
□ Installed shadcn/ui + components
□ Installed Stripe libraries
□ Created Stripe account (EU)
□ Set up color palette
□ Created folder structure
□ Deployed to Vercel
```

---

## **🚨 Important Notes**

- **Use App Router** (not Pages Router - it's the old way)
- **Server Components by default** - add `"use client"` only when needed
- **Never commit `.env.local`** - add to `.gitignore`
- **Stripe test mode** - use test keys until ready to go live
- **VAT** - Configure in Stripe, consult accountant for EU rules

---

## **📚 Documentation Links**

- Next.js 15: https://nextjs.org/docs
- shadcn/ui: https://ui.shadcn.com
- Stripe Docs: https://stripe.com/docs
- Vercel Deploy: https://vercel.com/docs

---

## **Need a working example?**

Want me to create a complete working artifact with:
- Gallery page using these components
- Bordeaux/cream color scheme
- Responsive design
- Ready to customize

Just ask! 🎨