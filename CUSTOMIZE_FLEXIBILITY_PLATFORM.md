# 🧘 Customization Guide - Flexibility Coaching Platform

## Quick Customization Checklist

This guide shows you exactly what to change to personalize your flexibility coaching platform.

---

## 🔗 1. Update WhatsApp Contact

The WhatsApp links are used for "Book now" and "Book free trial" buttons.

**Find**: `href="https://wa.me/?text=Hello"`
**Replace with**: `href="https://wa.me/966501234567?text=أريد احجز فصل تجريبي"`

Replace `966501234567` with your WhatsApp number (without +).

**Locations**:
- Navbar.tsx - "احجزي الآن" button
- Hero.tsx - "احجزي فصل تجريبي مجاني" button
- ProductShowcase.tsx - Class schedule CTA
- Benefits.tsx - "ابدأي رحلة التطور" button
- Pricing.tsx - All 3 pricing CTAs
- CTA.tsx - Both CTA buttons
- FAQ.tsx - "تواصلي معي الآن" button

---

## 📧 2. Update Contact Information

### In Footer.tsx

```typescript
// Find these lines:
<a href="mailto:sara@flexibility.com"
<span className="text-sm">sara@flexibility.com</span>

<a href="tel:+966501234567"
<span className="text-sm">+966 50 123 4567</span>

<span className="text-sm">الرياض، المملكة العربية السعودية</span>

// Replace with your actual information
```

---

## 📅 3. Update Class Schedule

### In ProductShowcase.tsx

#### Girls Classes
Update the 5 girls classes with your actual schedule:

```typescript
const girlsClasses = [
  { day: 'السبت', time: '4:00 - 5:00 م', ages: '4-6 سنوات', level: 'مبتدئ' },
  { day: 'السبت', time: '5:15 - 6:15 م', ages: '7-9 سنوات', level: 'متوسط' },
  // ... more classes
]
```

#### Boys Classes
Update the 5 boys classes similarly:

```typescript
const boysClasses = [
  { day: 'السبت', time: '3:00 - 4:00 م', ages: '4-6 سنوات', level: 'مبتدئ' },
  // ... more classes
]
```

**Change**: Day (اليوم), Time (الوقت), Ages (الأعمار), Level (المستوى)

---

## 💰 4. Update Pricing

### In Pricing.tsx

```typescript
const plans = [
  {
    name: 'فصل تجريبي',
    price: 'مجاني',  // Free trial
    // ... features
  },
  {
    name: 'الباقة الشهرية',
    price: '399',  // Monthly price in SAR
    currency: 'ر.س',
    period: 'شهري',
    // ... features
  },
  {
    name: 'الباقة السنوية',
    price: '3,990',  // Yearly price in SAR
    currency: 'ر.س',
    period: 'سنوي',
    // ... features
  },
]
```

**Customize**:
- Prices (399, 3990)
- Features in each plan
- Number of classes per month/year

---

## 👥 5. Update Testimonials

### In Testimonials.tsx

Replace the 6 testimonials with real parent reviews:

```typescript
const testimonials = [
  {
    name: 'أم فاطمة',  // Mother's name
    childName: 'ليان (8 سنوات)',  // Child name and age
    content: 'ليان تحبه فصول سارة جداً! لاحظت تحسن كبير...',  // Review
    rating: 5,  // 1-5 stars
    avatar: '👧',  // Emoji (👧 for girls, 👦 for boys, 👧👦 for both)
  },
  // ... more testimonials
]
```

---

## 📱 6. Update Social Media Links

### In Footer.tsx

```typescript
const social = [
  { icon: Share2, href: 'https://facebook.com/saraflexibility' },
  { icon: Heart, href: 'https://instagram.com/saraflexibility' },
  { icon: Send, href: 'https://twitter.com/saraflexibility' },
  { icon: BookOpen, href: 'https://youtube.com/@saraflexibility' },
]
```

Replace with your actual social media profiles.

---

## 🏢 7. Update Company Information

### In Footer.tsx - Brand Section

```typescript
<div>
  <div className="font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent text-lg">
    سارة  {/* Your name */}
  </div>
  <div className="text-xs text-slate-400">مدربة مرونة</div>
</div>

<p className="text-slate-400 text-sm leading-relaxed">
  معلمة معتمدة دولياً متخصصة في اليوجا والمرونة للأطفال...
  {/* Your bio */}
</p>
```

---

## ⭐ 8. Update Social Proof Stats

### In SocialProof.tsx

```typescript
const stats = [
  {
    number: '500+',  // Number of kids trained
    label: 'طفل وطفلة',
    sublabel: 'انضموا لفصولنا الممتعة',
  },
  {
    number: '8 سنوات',  // Years of experience
    label: 'خبرة متخصصة',
    sublabel: 'تدريب معتمد دولياً',
  },
  {
    number: '5.0/5',  // Rating
    label: 'تقييم الأمهات',
    sublabel: 'من 200+ تقييم مرضي',
  },
]
```

Update with your actual numbers.

---

## 📝 9. Update Company Links

### In Footer.tsx

```typescript
const links = {
  program: [
    { label: 'اليوجا للأطفال', href: '#programs' },
    { label: 'جدول الفصول', href: '#classes' },
    // ... more links
  ],
  company: [
    { label: 'عني', href: '/about' },  // Add /about page
    { label: 'المدونة', href: '/blog' },  // Add /blog
    // ... more links
  ],
  legal: [
    { label: 'سياسة الخصوصية', href: '/privacy' },  // Add /privacy
    { label: 'شروط الاستخدام', href: '/terms' },  // Add /terms
    // ... more links
  ],
}
```

Update links to match your actual pages.

---

## 🎯 10. Customize FAQ Answers

### In FAQ.tsx

Replace the 8 FAQ items with your actual answers:

```typescript
const faqs = [
  {
    question: 'ما هي مؤهلات سارة الإسعاوي؟',
    answer: 'سارة معتمدة دولياً في... [Your qualifications]',
  },
  // ... more FAQs
]
```

**Topics to cover**:
- Your qualifications
- Safety measures
- Class sizes
- What beginner needs
- Absence policy
- Testing/progression
- Parent observation
- Showcases/events

---

## 🎨 11. Optional: Customize Colors

If you want to change from purple/indigo to another color scheme:

**Find & Replace**:
- `from-purple-500 to-indigo-600` → `from-blue-500 to-cyan-600`
- `from-purple-400 to-indigo-500` → `from-blue-400 to-cyan-500`
- `text-purple-600` → `text-blue-600`
- `border-purple-300` → `border-blue-300`

**Common alternatives**:
- Blue/Cyan: `from-blue-500 to-cyan-600`
- Green/Emerald: `from-green-500 to-emerald-600`
- Pink/Rose: `from-pink-500 to-rose-600`
- Orange/Amber: `from-orange-500 to-amber-600`

---

## 📸 12. Add Photos & Media

### Add Class Photos

Create a `public/images/` folder with photos:
- `hero-class.jpg` - Hero section background
- `girls-class.jpg` - Girls class action photo
- `boys-class.jpg` - Boys class action photo
- `celebration.jpg` - Happy kids celebrating

Then update components to use them:

```typescript
// In ProductShowcase.tsx
<img src="/images/girls-class.jpg" alt="Girls Class" />
```

---

## 🔧 Advanced Customizations

### Add Instructor Certification Badges

In Hero section, add badge images:
```typescript
<img src="/images/certification.jpg" alt="International Certification" />
```

### Create Program Details Page

Create `/src/pages/programs.tsx` with detailed info about each program.

### Add Photo Gallery

Create a gallery section with class photos and achievements.

### Integrate Booking System

Add calendar integration for automated booking:
- Calendly
- Acuity Scheduling
- Mindbody
- Custom solution

---

## ✅ Customization Checklist

- [ ] Update WhatsApp number (all buttons)
- [ ] Update email address
- [ ] Update phone number
- [ ] Update location
- [ ] Update class schedule (girls)
- [ ] Update class schedule (boys)
- [ ] Update pricing
- [ ] Add real testimonials
- [ ] Update social media links
- [ ] Update company bio
- [ ] Update stats (kids, experience, rating)
- [ ] Update FAQ answers
- [ ] Add photos/images
- [ ] Customize colors (optional)
- [ ] Add social media content
- [ ] Set up payment system
- [ ] Create about page
- [ ] Test all links
- [ ] Test on mobile
- [ ] Deploy to production

---

## 🚀 Deploy After Customization

```bash
# Build for production
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist

# Or Vercel
vercel --prod

# Or your hosting
# Upload dist/index.html to your server
```

---

## 💡 Pro Tips

1. **Use Real Photos** - Parent testimonials are more believable with real names
2. **Keep Schedule Updated** - Update class times as you change offerings
3. **Refresh Testimonials** - Replace with new parent reviews quarterly
4. **Add Blog Content** - Share flexibility tips, health facts, success stories
5. **Create Email Campaign** - Nurture leads with newsletter content
6. **Video Testimonials** - Record short 15-30 second parent reviews
7. **Before/After** - Show flexibility improvements over time
8. **Team Updates** - If you add assistant trainers, update info
9. **Mobile App** - Later, consider an app for class booking
10. **Payment Integration** - Set up HyperPay or 2Checkout for Saudi payments

---

## 📞 Support

If you need help with customization:
1. Check the component files - they're well-commented
2. Review existing patterns - copy and modify
3. Test changes locally - `npm run dev`
4. Build and deploy - `npm run build`

---

**Ready to customize? Start with the checklist above!**

Your flexibility coaching platform is production-ready. Make it uniquely yours! 🎉
