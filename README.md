# Smile Hub Family - Premium Dental Clinic Website

A modern, high-converting dental clinic website built with Next.js, featuring smooth animations, custom cursor, loading screen, and premium UI/UX design.

## 🌟 Features

### Global Experience & Interactions
- ✨ **Loading Screen**: Animated preloader with smooth fade transitions
- 🎯 **Custom Cursor**: Smooth circular cursor with hover effects
- 📜 **Smooth Scrolling**: Lenis-powered buttery smooth scroll experience
- 🔄 **Scroll Animations**: Fade and slide-up animations triggered on scroll
- 🎭 **Page Transitions**: Smooth navigation between pages
- 📱 **Responsive Design**: Mobile-first, fully responsive across all devices

### Pages & Sections

#### Home Page
- Hero section with call-to-actions
- About Dr. Priya section
- Services grid with hover animations
- Orthodontics highlight section
- Before/After comparison slider
- YouTube video library section
- Animated statistics counters
- Testimonials carousel
- Appointment CTA section

#### About Dr. Priya
- Professional bio and image
- Education & qualifications
- Areas of expertise
- Philosophy section

#### Services
- General Dentistry
- Root Canal Treatment
- Smile Makeover
- Kids Dentistry
- Professional Teeth Cleaning
- Braces & Aligners

#### Orthodontics
- Visiting orthodontist information
- Treatment options (braces, aligners, retainers)
- FAQ accordion
- Before/After examples
- Educational videos

#### Video Library
- Category filter system
- Search functionality
- Modal video playback
- Lazy loading

#### Testimonials
- Patient reviews with ratings
- Filter by treatment type
- Pagination
- Social proof statistics

#### Contact
- Appointment booking form
- WhatsApp integration
- Google Maps embed
- Clinic hours
- Emergency contact section

### Design System

**Color Palette:**
- Primary: White (#FFFFFF)
- Accent: Soft Dental Blue (#4BA3C7)
- Secondary: Mint Green (#7ED6C1)
- Neutral: Light Gray (#F5F7FA)

**Typography:**
- Headings: Poppins (Google Font)
- Body: Inter (Google Font)

**Design Elements:**
- Rounded corners: 16px
- Soft shadows
- Generous white space
- Modern, medical aesthetic

## 🚀 Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Smooth Scroll**: Lenis (@studio-freight/lenis)
- **Scroll Detection**: react-intersection-observer
- **Before/After Slider**: react-compare-slider
- **Language**: TypeScript

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd e:\Code projects\website\smilehubfamily02
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration & Customization

### Essential Placeholders to Update

#### 1. **Contact Information** (Multiple files)
Replace the following placeholders throughout the site:
- `[PHONE NUMBER]` - Clinic phone number
- `[EMAIL PLACEHOLDER]` - Clinic email address
- `[ADDRESS PLACEHOLDER]` - Complete clinic address
- `[CITY]`, `[STATE]`, `[PINCODE]` - Location details

**Files to update:**
- `src/components/layout/Footer.tsx`
- `src/components/home/AppointmentCTASection.tsx`
- `src/app/contact/page.tsx`
- `src/app/layout.tsx` (Schema markup)

#### 2. **WhatsApp Integration**
Update the WhatsApp number in:
- `src/components/shared/WhatsAppFloat.tsx`
- `src/components/home/HeroSection.tsx`
- `src/app/contact/page.tsx`

Replace: `91XXXXXXXXXX` with actual WhatsApp number (with country code, no + or spaces)

#### 3. **Orthodontist Information**
Add visiting orthodontist details:
- `<!-- ORTHODONTIST NAME -->` - Name of the visiting orthodontist
- `<!-- ORTHO BIO -->` - Professional bio
- `<!-- ORTHO IMAGE -->` - Professional photo

**Files to update:**
- `src/components/home/OrthodonticsSection.tsx`
- `src/app/orthodontics/page.tsx`

#### 4. **Images**
Replace image placeholders with actual images:
- `<!-- HERO IMAGE OR VIDEO PLACEHOLDER -->` - Hero section background
- `<!-- DR PRIYA IMAGE -->` - Dr. Priya's professional photo
- `<!-- VISITING ORTHO IMAGE -->` - Orthodontist photo
- `<!-- BEFORE AFTER IMAGES -->` - Treatment before/after photos

**Recommended image sizes:**
- Hero: 1920x1080px
- Doctor photos: 800x1000px (4:5 ratio)
- Before/After: 1200x900px (4:3 ratio)

#### 5. **YouTube Videos**
Add actual YouTube video IDs:
- Replace `VIDEO_ID_1`, `VIDEO_ID_2`, etc. with real YouTube video IDs

**Files to update:**
- `src/components/home/VideoLibrarySection.tsx`
- `src/app/videos/page.tsx`
- `src/app/orthodontics/page.tsx`

#### 6. **Google Maps**
Add Google Maps embed code:
- `<!-- GOOGLE MAP EMBED CODE PLACEHOLDER -->`

**File to update:**
- `src/app/contact/page.tsx`

To get the embed code:
1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your clinic address
3. Click "Share" → "Embed a map"
4. Copy the iframe code

#### 7. **Statistics** (Optional)
Update the numbers in:
- `src/components/home/StatisticsSection.tsx`

Customize:
- Years of experience
- Number of patients
- Success rate
- Treatments per week

### Form Submission

The contact form currently has a simulated submission. To implement actual form handling:

1. **Use a form service** like:
   - Formspree
   - Web3Forms
   - EmailJS
   - Custom API endpoint

2. **Update the form handler** in `src/app/contact/page.tsx`:
   ```typescript
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault()
     setIsSubmitting(true)
     
     try {
       // Your form submission logic here
       const response = await fetch('/api/contact', {
         method: 'POST',
         body: JSON.stringify(formData),
       })
       
       if (response.ok) {
         setSubmitStatus('success')
       }
     } catch (error) {
       setSubmitStatus('error')
     } finally {
       setIsSubmitting(false)
     }
   }
   ```

### SEO Optimization

Update metadata in `src/app/layout.tsx`:
- Title
- Description
- Keywords
- OpenGraph tags
- Schema.org structured data

## 🎨 Customization Guide

### Colors
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  primary: '#FFFFFF',
  accent: '#4BA3C7',      // Main brand color
  secondary: '#7ED6C1',   // Secondary brand color
  neutral: '#F5F7FA',     // Background color
}
```

### Fonts
Fonts are loaded from Google Fonts in `src/app/layout.tsx`. To change:
1. Import different fonts
2. Update the font variables
3. Update `tailwind.config.ts` font family settings

### Animation Duration
Adjust animation speeds in:
- `src/components/shared/AnimatedSection.tsx`
- Individual component files

### Smooth Scroll Settings
Customize scroll behavior in `src/components/shared/SmoothScroll.tsx`:
```typescript
const lenis = new Lenis({
  duration: 1.2,        // Scroll duration
  easing: (t) => ...,   // Easing function
  smoothWheel: true,
})
```

## 📱 Components Structure

```
src/
├── app/
│   ├── about/page.tsx           # About Dr. Priya page
│   ├── contact/page.tsx         # Contact & appointment page
│   ├── orthodontics/page.tsx    # Orthodontics page
│   ├── services/page.tsx        # Services listing page
│   ├── testimonials/page.tsx    # Patient testimonials page
│   ├── videos/page.tsx          # Video library page
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
│
├── components/
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── AboutDrPriyaSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── OrthodonticsSection.tsx
│   │   ├── BeforeAfterSection.tsx
│   │   ├── VideoLibrarySection.tsx
│   │   ├── StatisticsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── AppointmentCTASection.tsx
│   │
│   ├── layout/
│   │   ├── Navbar.tsx           # Navigation with sticky behavior
│   │   └── Footer.tsx           # Footer with links
│   │
│   └── shared/
│       ├── LoadingScreen.tsx    # Initial loading animation
│       ├── CustomCursor.tsx     # Custom cursor effect
│       ├── SmoothScroll.tsx     # Lenis smooth scroll
│       ├── WhatsAppFloat.tsx    # Floating WhatsApp button
│       ├── AnimatedSection.tsx  # Scroll-triggered animations
│       ├── VideoModal.tsx       # YouTube video modal
│       └── AnimatedCounter.tsx  # Number counter animation
```

## 🛠️ Build & Deploy

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy Options

**Vercel (Recommended):**
1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel will auto-deploy

**Netlify:**
1. Build command: `npm run build`
2. Publish directory: `.next`

**Other Platforms:**
- Ensure Node.js 18+ support
- Set build command to `npm run build`
- Set start command to `npm start`

## 📊 Performance Optimization

The site includes several performance optimizations:

1. **Image Optimization**: Use Next.js Image component for images
2. **Lazy Loading**: Videos and images load on demand
3. **Code Splitting**: Automatic in Next.js
4. **Font Optimization**: Google Fonts optimized by Next.js
5. **CSS Optimization**: Tailwind purges unused styles

### Adding Images

Place images in the `public` folder:
```
public/
├── hero-bg.jpg
├── dr-priya.jpg
├── orthodontist.jpg
├── before-after/
│   ├── case1-before.jpg
│   └── case1-after.jpg
└── testimonials/
    └── patient1.jpg
```

Then reference them:
```tsx
<Image src="/dr-priya.jpg" alt="Dr. Priya" width={800} height={1000} />
```

## 🔍 SEO Checklist

- [ ] Update all meta tags in `layout.tsx`
- [ ] Add OpenGraph images
- [ ] Update Schema.org markup with real data
- [ ] Add robots.txt
- [ ] Add sitemap.xml
- [ ] Optimize images (WebP format, proper sizing)
- [ ] Add alt text to all images
- [ ] Ensure fast page load times
- [ ] Mobile-friendly test
- [ ] Add Google Analytics (optional)

## 🐛 Troubleshooting

### Custom Cursor Not Showing
- Cursor only shows on devices with mouse input
- Check browser console for errors

### Smooth Scroll Not Working
- Ensure Lenis is properly initialized
- Check for conflicting CSS styles

### Animations Not Triggering
- Verify `react-intersection-observer` is installed
- Check viewport thresholds in AnimatedSection

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Delete `node_modules` and reinstall: `npm install`
- Check for TypeScript errors: `npm run lint`

## 📞 Support

For questions or issues with the website:
- Check the documentation above
- Review component comments
- Inspect browser console for errors

## 📄 License

This project is built for Smile Hub Family dental clinic.

## 🎯 Future Enhancements

Potential additions:
- [ ] Online appointment scheduling system
- [ ] Patient portal login
- [ ] Live chat integration
- [ ] Blog section for dental health tips
- [ ] Multiple language support
- [ ] Dark mode toggle
- [ ] Treatment cost calculator
- [ ] Before/After gallery with more cases
- [ ] Video testimonials section
- [ ] Insurance information page

---

**Built with ❤️ for Smile Hub Family**

Premium dental care website showcasing modern web development practices and smooth user experience.
