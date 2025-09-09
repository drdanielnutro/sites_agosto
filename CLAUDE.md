# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language: 
Only speak in brazilian portuguese PT-BR 

## Project Overview
This repository contains multiple landing page websites for Dr. Daniel Araújo's nutrition clinic, specializing in weight loss and nutritional health. The sites are built using HTML, CSS, and JavaScript, following the StoryBrand marketing methodology with gender-specific content targeting.

## Project Structure

### Main Sites
- `site_feminino_novo/` - Primary female-targeted landing page (most complete)
- `masculino/` - Male-targeted landing page variant

### Key Directories
```
sites_agosto/
├── site_feminino_novo/          # Primary female site (92% complete)
│   ├── index.html               # Main landing page
│   ├── css/
│   │   ├── styles.css           # Main styles with CSS variables
│   │   └── mobile.css           # Mobile-specific styles
│   ├── js/
│   │   ├── main.js              # Core functionality
│   │   ├── form-validation.js   # Form handling and validation
│   │   └── mobile-enhancements.js # Mobile-specific features
│   ├── images/
│   │   ├── simplificadas/       # Optimized production images (.webp format)
│   │   ├── criadas/             # Original created images
│   │   └── antigas/             # Backup/legacy images
│   ├── storybrand/              # StoryBrand methodology documentation
│   ├── sitemap.xml             # SEO sitemap
│   ├── robots.txt              # Search crawler directives
│   └── [documentation files]
└── masculino/                   # Male variant (simpler structure)
    ├── index.html
    ├── css/, js/, assets/
    └── manifest.json, service-worker.js
```

## Development Commands

### Local Development
```bash
# Serve the site locally (Python)
cd site_feminino_novo
python -m http.server 8000

# Or with Node.js
npx http-server -p 8000

# Open browser at http://localhost:8000
```

### Image Optimization
```bash
# Run the image optimization script
cd site_feminino_novo/scripts
python optimize_images.py
```

### Testing
```bash
# Validate HTML
npx html-validate index.html

# Test mobile responsiveness
# Use browser dev tools or online testing tools
```

## Architecture & Technical Details

### CSS Architecture
- **CSS Variables**: Centralized color scheme and spacing using `:root` variables
- **Mobile-First**: Responsive design starting from mobile breakpoints
- **Modern Features**: CSS Grid, Flexbox, animations, and glassmorphism effects
- **Performance**: Optimized with critical CSS inline and deferred loading

### JavaScript Structure
- **main.js**: Core functionality (menu, smooth scroll, animations)
- **form-validation.js**: Form handling with validation and submission
- **mobile-enhancements.js**: Mobile-specific UI improvements
- **Modular**: Functions are separated by concern and initialized on DOMContentLoaded

### Image Strategy
- **WebP Format**: All production images optimized as .webp for performance
- **Lazy Loading**: Images load as they enter viewport
- **Alt Text**: Complete accessibility with descriptive alt attributes
- **Multiple Versions**: Original (criadas/), optimized (simplificadas/), backup (antigas/)

### SEO & Performance
- **Structured Data**: Schema.org markup for medical organization
- **Meta Tags**: Complete Open Graph and Twitter Card implementation
- **Core Web Vitals**: Optimized for Google's performance metrics
- **Google Ads**: Conversion tracking and event snippets implemented

## StoryBrand Methodology

This project follows the StoryBrand framework:

### 7 Key Components
1. **Character**: Target audience personas (documented in `storybrand/`)
2. **Problem**: External, internal, and philosophical problems
3. **Guide**: Dr. Daniel Araújo as the empathetic expert
4. **Plan**: Clear 3-step process
5. **Call to Action**: Strategic CTA placement
6. **Success**: Transformation outcomes
7. **Failure**: Consequences of not acting

### Content Variants
- **Female Version** (`storybrand_feminino.md`): Emotional focus, family balance
- **Male Version** (`storybrand_masculino.md`): Performance, vigor, energy focus

## Form Integration

### Contact Form Features
- Client-side validation with real-time feedback
- WhatsApp integration for direct communication
- Google Ads conversion tracking
- Mobile-optimized with proper keyboards and autocomplete

### Form Configuration
```javascript
// Form submission handling in form-validation.js
const form = document.querySelector('#contato-form');
form.addEventListener('submit', handleFormSubmission);
```

## Google Ads Integration

### Tracking Setup
- Conversion tracking ID: `AW-724909583`
- Event snippet for button clicks: `mtstCKG-1YkZEI_81NkC`
- Custom conversion function: `gtag_report_conversion()`

### Implementation
```javascript
// Conversion tracking function
function gtag_report_conversion(url) {
    gtag('event', 'conversion', {
        'send_to': 'AW-724909583/mtstCKG-1YkZEI_81NkC',
        'event_callback': function() {
            if (typeof(url) != 'undefined') {
                window.location = url;
            }
        }
    });
    return false;
}
```

## Performance Optimization

### Image Optimization
- All images converted to WebP format for 25-35% size reduction
- Responsive images with appropriate sizing
- Lazy loading implementation

### CSS Optimization
- Critical CSS inlined in HTML head
- Non-critical CSS loaded asynchronously
- Minified production files

### JavaScript Optimization
- Modular loading with event-driven initialization
- Deferred loading for non-critical scripts
- Mobile-specific enhancements loaded conditionally

## Content Management

### Image Content
- **Hero Section**: Dr. Daniel Araújo professional portrait
- **Problems**: Visual representation of target audience struggles
- **Solutions**: Step-by-step plan illustrations
- **Success/Failure**: Before/after concept visualizations

### Text Content
- Gender-specific messaging in two variants
- Emotional triggers based on target audience research
- Clear value propositions and calls to action
- Medical credibility and social proof

## Mobile Optimization

### Key Features
- Mobile-first responsive design
- Touch-friendly interaction areas (44px minimum)
- Optimized forms with proper input types
- Fast loading with optimized images and code
- Service worker for offline functionality (masculino variant)

### Mobile Testing
- Test across devices: phones, tablets, desktop
- Verify touch interactions and form usability
- Check performance on slower connections
- Validate accessibility with screen readers

## Deployment Preparation

### Pre-deployment Checklist
- [ ] Validate HTML/CSS with tools
- [ ] Test all forms and CTAs
- [ ] Verify Google Ads conversion tracking
- [ ] Check mobile responsiveness
- [ ] Validate SEO meta tags and structured data
- [ ] Test loading performance
- [ ] Update sitemap.xml with final URLs

### File Preparation
- Replace placeholder URLs (`seudominio.com`) with actual domain
- Update Google Ads tracking IDs if different campaigns
- Optimize and compress final image set
- Minify CSS/JS for production

## Common Tasks

### Adding New Images
1. Add original to `images/criadas/`
2. Optimize with script to `images/simplificadas/`
3. Update HTML with proper alt text and lazy loading
4. Test on mobile and desktop

### Modifying Content
1. Update relevant sections in HTML
2. Adjust corresponding StoryBrand documentation
3. Test form validation if forms are affected
4. Verify mobile layout remains intact

### A/B Testing New Variants
1. Create new directory for variant
2. Copy base structure from `site_feminino_novo/`
3. Modify target content while maintaining proven structure
4. Update tracking to differentiate variants

## Browser Support
- Modern browsers (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)
- Progressive enhancement for older browsers
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)
- Graceful degradation for CSS Grid/Flexbox features