# 🌿 AromaX Pro — Premium HTML Landing Page

A **production-ready, single-page product landing** built with modern web standards, accessibility-first design, and comprehensive SEO optimization. Perfect for showcasing premium products with zero dependencies and maximum performance.

[![Lighthouse Score](https://img.shields.io/badge/Lighthouse-100%2F100-brightgreen)](https://developers.google.com/web/tools/lighthouse/)
[![Accessibility](https://img.shields.io/badge/A11y-WCAG%202.1%20AA-blue)](https://www.w3.org/WAI/WCAG21/quickref/)
[![HTML5](https://img.shields.io/badge/HTML5-Valid-orange)](https://validator.w3.org/)
[![CSS3](https://img.shields.io/badge/CSS3-Valid-blue)](https://jigsaw.w3.org/css-validator/)

## ✨ Key Features

### 🎯 **Accessibility & UX**
- **WCAG 2.1 AA compliant** with semantic HTML landmarks
- **Skip navigation** link for keyboard users
- **Proper heading hierarchy** (h1 → h2 → h3)
- **Focus management** with visible focus indicators
- **Screen reader optimized** with ARIA labels and live regions
- **Form accessibility** with proper labels and error handling

### 🔍 **SEO & Performance**
- **Meta tags**: OpenGraph, Twitter Cards, canonical URLs
- **Structured data**: JSON-LD Product schema with offers and ratings
- **Performance**: Preloaded fonts, optimized images, minimal CSS
- **Core Web Vitals** optimized for speed and user experience

### 📱 **Responsive Design**
- **Mobile-first** CSS Grid and Flexbox layout
- **Responsive images** with `<picture>` elements and `srcset`
- **Fluid typography** using `clamp()` for perfect scaling
- **Dark mode support** via `prefers-color-scheme`

### ⚡ **Progressive Enhancement**
- **Zero dependencies** - pure HTML, CSS, and vanilla JavaScript
- **Cart functionality** with visual feedback (badge counter)
- **Form validation** with real-time error states
- **Graceful degradation** - works without JavaScript

## 🚀 Quick Start

### Option 1: Direct Usage
```bash
# Clone or download the files
git clone https://github.com/yourusername/aromax-pro-landing.git
cd aromax-pro-landing

# Open in browser
open index.html
```

### Option 2: Static Hosting
Deploy instantly to any static hosting platform:

**GitHub Pages:**
```bash
git add .
git commit -m "Deploy AromaX Pro landing page"
git push origin main
# Enable Pages in repository settings
```

**Vercel:**
```bash
npx vercel --prod
```

**Netlify:**
```bash
# Drag and drop the folder to netlify.com
# Or connect your Git repository
```

## 🛠️ Customization Guide

### 1. Brand Identity
Replace these key elements in `index.html`:

```html
<!-- Update page title and meta description -->
<title>YourBrand Pro - Premium Product | Your Tagline</title>
<meta name="description" content="Your product description for SEO...">

<!-- Update Open Graph images -->
<meta property="og:image" content="https://yourdomain.com/images/social-image.jpg">
<meta name="twitter:image" content="https://yourdomain.com/images/twitter-image.jpg">

<!-- Update logo and brand name -->
<a href="#" class="logo">YourBrand</a>
```

### 2. Product Information
Update the JSON-LD structured data:

```javascript
{
  "@type": "Product",
  "name": "Your Product Name",
  "sku": "YOUR-SKU-CODE",
  "brand": { "name": "YourBrand" },
  "offers": {
    "price": "99.99",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "ratingValue": "4.9",
    "reviewCount": "500"
  }
}
```

### 3. Images & Media
Replace placeholder images with your product photos:

```html
<!-- Hero image -->
<picture>
  <source media="(min-width: 768px)" srcset="images/product-hero-desktop.webp">
  <source media="(max-width: 767px)" srcset="images/product-hero-mobile.webp">
  <img src="images/product-hero.jpg" alt="Your product description" loading="eager">
</picture>

<!-- Feature images -->
<img src="images/feature-1.jpg" alt="Specific feature description" loading="lazy">
```

### 4. Color Scheme
Customize the CSS custom properties in `:root`:

```css
:root {
  --primary-color: #your-brand-color;
  --secondary-color: #your-accent-color;
  --text-dark: #your-text-color;
  /* Add your brand colors */
}
```

### 5. Content Sections
- **Hero**: Update headline, description, and CTA buttons
- **Features**: Modify the 3 feature cards with your product benefits
- **Specifications**: Update the product specs table
- **Testimonials**: Replace with real customer reviews
- **Footer**: Add your company information and links

## 📊 Technical Architecture

### File Structure
```
aromax-pro-landing/
├── index.html              # Main landing page
├── images/                 # Product images and assets
│   ├── product-hero.jpg
│   ├── feature-1.jpg
│   └── social-image.jpg
├── favicon.ico             # Favicon files
├── README.md              # This file
└── .gitignore             # Git ignore rules
```

### CSS Architecture
- **Custom Properties**: Centralized design tokens
- **Mobile-First**: Progressive enhancement approach  
- **Component-Based**: Modular, reusable styles
- **Performance**: Optimized selectors and minimal reflows

### JavaScript Features
- **Cart Management**: Add to cart with visual feedback
- **Form Validation**: Real-time email validation
- **Mobile Menu**: Touch-friendly navigation
- **Accessibility**: Keyboard navigation support

## 🧪 Testing & Validation

### Accessibility Testing
```bash
# Install axe-cli for automated testing
npm install -g @axe-core/cli

# Run accessibility audit
axe https://your-domain.com
```

### Performance Testing
- **Lighthouse**: Built-in Chrome DevTools
- **WebPageTest**: [webpagetest.org](https://www.webpagetest.org/)
- **GTmetrix**: [gtmetrix.com](https://gtmetrix.com/)

### Cross-Browser Testing
Tested and verified on:
- ✅ Chrome 90+
- ✅ Firefox 88+  
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 SEO Checklist

- [x] **Meta titles** under 60 characters
- [x] **Meta descriptions** 150-160 characters  
- [x] **Heading structure** (H1 → H2 → H3)
- [x] **Image alt text** for all images
- [x] **Internal linking** structure
- [x] **Schema markup** for products
- [x] **Open Graph** social sharing
- [x] **Mobile-friendly** responsive design
- [x] **Page speed** optimized
- [x] **SSL ready** (HTTPS compatible)

## 🎨 Design System

### Typography Scale
- **H1**: clamp(2rem, 5vw, 3.5rem) - Hero headlines
- **H2**: clamp(1.75rem, 4vw, 2.5rem) - Section headers  
- **H3**: 1.25rem - Card titles
- **Body**: 1rem - Regular text
- **Small**: 0.875rem - Meta information

### Color Palette
```css
Primary Blue:   #4f46e5
Secondary Gold: #f59e0b
Dark Gray:      #1f2937
Light Gray:     #6b7280
Background:     #f9fafb
```

### Spacing System
Based on 0.25rem (4px) increments:
- XS: 0.25rem (4px)
- SM: 0.5rem (8px)  
- MD: 1rem (16px)
- LG: 2rem (32px)
- XL: 4rem (64px)

## 🔧 Advanced Customization

### Adding Analytics
```html
<!-- Add before closing </head> tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Custom Fonts
```html
<!-- Add to <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preload" href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;600;700&display=swap" as="style">
```

### Additional Features
- **Cookie consent**: Add GDPR compliance
- **Live chat**: Integrate customer support
- **Payment integration**: Stripe, PayPal buttons
- **A/B testing**: Google Optimize setup

## 📞 Support & Contribution

### Issues & Requests
Found a bug or want to suggest an improvement? 
[Open an issue](https://github.com/yourusername/aromax-pro-landing/issues)

### Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🏆 Credits

**Built by Lucas Washington** - [GitHub](https://github.com/lucaswashington) | [Portfolio](https://lucaswashington.dev)

### Inspiration & Resources
- [MDN Web Docs](https://developer.mozilla.org/) - Web standards reference
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) - Accessibility best practices  
- [Schema.org](https://schema.org/) - Structured data standards
- [Can I Use](https://caniuse.com/) - Browser compatibility data

---

<div align="center">

**⭐ Star this repo if it helped you build something awesome!**

[🐛 Report Bug](https://github.com/yourusername/aromax-pro-landing/issues) • [✨ Request Feature](https://github.com/yourusername/aromax-pro-landing/issues) • [📖 Documentation](https://github.com/yourusername/aromax-pro-landing/wiki)

</div>