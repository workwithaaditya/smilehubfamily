# Quick Setup Guide - Smile Hub Family Website

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 3: Update Contact Information

### Update These Files Immediately:

#### 1. WhatsApp Number
Replace `91XXXXXXXXXX` with your actual number in:
- `src/components/shared/WhatsAppFloat.tsx` (Line ~9)
- `src/components/home/HeroSection.tsx` (Line ~7)
- `src/components/home/AppointmentCTASection.tsx` (Line ~7)
- `src/app/contact/page.tsx` (Line ~38)

#### 2. Contact Details
Find and replace these placeholders:
- `[PHONE NUMBER]` → Your clinic phone number
- `[EMAIL PLACEHOLDER]` → Your email address
- `[ADDRESS PLACEHOLDER]` → Your complete address
- `[CITY]`, `[STATE]`, `[PINCODE]` → Location details

**Files containing contact placeholders:**
- `src/components/layout/Footer.tsx`
- `src/components/home/AppointmentCTASection.tsx`
- `src/app/contact/page.tsx`
- `src/app/layout.tsx`

## Step 4: Add Orthodontist Information

Replace these in `src/app/orthodontics/page.tsx`:
- `[ORTHODONTIST NAME PLACEHOLDER]` → Orthodontist's name
- `<!-- ORTHO BIO -->` → Professional bio (in the commented section)

Also update in `src/components/home/OrthodonticsSection.tsx`

## Step 5: Add Images

Create these folders in the `public` directory:
```
public/
├── hero-bg.jpg
├── dr-priya.jpg
├── orthodontist.jpg
├── before-after/
│   ├── case1-before.jpg
│   ├── case1-after.jpg
│   └── ... (more cases)
└── testimonials/
    └── (optional patient photos)
```

Search for these comments and replace with actual images:
- `<!-- HERO IMAGE OR VIDEO PLACEHOLDER -->`
- `<!-- DR PRIYA IMAGE -->`
- `<!-- VISITING ORTHO IMAGE -->`
- `<!-- BEFORE AFTER IMAGES -->`

## Step 6: Add YouTube Videos

Replace placeholder video IDs in these files:
- `src/components/home/VideoLibrarySection.tsx`
- `src/app/videos/page.tsx`
- `src/app/orthodontics/page.tsx`

Change: `VIDEO_ID_1`, `VIDEO_ID_2`, etc.
To: Actual YouTube video IDs (e.g., `dQw4w9WgXcQ`)

## Step 7: Add Google Maps

Get your map embed code:
1. Go to https://www.google.com/maps
2. Search for your clinic
3. Click Share → Embed a map
4. Copy the iframe code

Add it to `src/app/contact/page.tsx` where you see:
```html
<!-- GOOGLE MAP EMBED CODE PLACEHOLDER -->
```

## Step 8: Update Statistics (Optional)

Edit `src/components/home/StatisticsSection.tsx` to show accurate numbers:
- Years of experience
- Number of patients
- Success rate
- Treatments per week

## Step 9: Update Clinic Hours

Edit `src/app/contact/page.tsx` in the "Clinic Hours" section to match your actual working hours.

## Step 10: Build for Production

When ready to deploy:
```bash
npm run build
npm start
```

## Quick Find & Replace Guide

Use your editor's "Find in Files" feature (Ctrl+Shift+F) to find and replace:

1. `91XXXXXXXXXX` → Your WhatsApp number
2. `[PHONE NUMBER]` → Your phone
3. `[EMAIL PLACEHOLDER]` → Your email
4. `[ADDRESS PLACEHOLDER]` → Your address
5. `[ORTHODONTIST NAME PLACEHOLDER]` → Orthodontist name
6. `VIDEO_ID_` → Actual YouTube IDs

## Testing Checklist

Before going live, test:
- [ ] All navigation links work
- [ ] Contact form submission
- [ ] WhatsApp button opens correctly
- [ ] All images load properly
- [ ] YouTube videos play in modal
- [ ] Mobile responsive design
- [ ] Page load speed
- [ ] All contact info is correct

## Common Issues

**Problem**: Custom cursor not showing
**Solution**: It only appears on devices with mouse input (not touch devices)

**Problem**: Smooth scrolling feels janky
**Solution**: Test on different browsers; works best on Chrome/Firefox

**Problem**: Images not loading
**Solution**: Ensure images are in the `public` folder and paths are correct

## Need Help?

Refer to the main README.md for detailed documentation.

---

**Once setup is complete, delete these placeholder guide files and customize further as needed.**
