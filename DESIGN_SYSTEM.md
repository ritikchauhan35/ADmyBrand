# ADmyBRAND AI Suite Design System

## Overview
This design system implements a modern, professional aesthetic using glassmorphism effects, sophisticated color gradients, and smooth animations. Built for the ADmyBRAND AI Suite landing page with a component-first approach for maximum reusability.

## Color Palette

### Core Brand Colors
- **Background**: `hsl(222 15% 8%)` - Deep charcoal background
- **Foreground**: `hsl(45 100% 96%)` - Cream white text
- **Primary**: `hsl(217 100% 60%)` - Electric blue (brand accent)
- **Accent**: `hsl(280 100% 65%)` - Electric purple (secondary accent)
- **Secondary**: `hsl(45 100% 94%)` - Cream accent color

### Glassmorphism Colors
- **Glass**: `hsl(222 15% 15%)` - Semi-transparent overlay
- **Glass Border**: `hsl(45 100% 96% / 0.1)` - Subtle glass borders
- **Card**: `hsl(222 15% 12%)` - Card backgrounds

### State Colors
- **Muted**: `hsl(222 15% 16%)` - Muted backgrounds
- **Success**: `hsl(145 75% 55%)` - Success states
- **Destructive**: `hsl(0 75% 60%)` - Error/warning states

## Typography

### Font Family
- **Primary**: Inter (Google Fonts)
- **Fallback**: sans-serif

### Font Weights
- Light: 300
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extra Bold: 800

### Typography Scale
- **Hero**: `text-4xl md:text-6xl lg:text-7xl` (64px - 112px)
- **H1**: `text-4xl md:text-5xl` (36px - 48px)
- **H2**: `text-2xl md:text-3xl` (24px - 30px)
- **H3**: `text-xl` (20px)
- **Body Large**: `text-xl` (20px)
- **Body**: `text-base` (16px)
- **Small**: `text-sm` (14px)
- **Caption**: `text-xs` (12px)

## Components

### 1. Button Variants
```tsx
// Hero CTA Button
<Button variant="hero" size="xl">
  Primary Action
</Button>

// Glass Button
<Button variant="glass" size="lg">
  Secondary Action
</Button>

// Outline Button
<Button variant="outline" size="default">
  Tertiary Action
</Button>
```

### 2. Glass Card
```tsx
// Standard Glass Card
<GlassCard variant="default">
  Content here
</GlassCard>

// Floating Card (with glow)
<GlassCard variant="floating">
  Important content
</GlassCard>

// Panel Variant
<GlassCard variant="panel">
  Minimal content
</GlassCard>
```

### 3. Feature Card
```tsx
<FeatureCard
  icon={IconComponent}
  title="Feature Title"
  description="Feature description..."
/>
```

### 4. Pricing Card
```tsx
<PricingCard
  name="Pro"
  price="$99/mo"
  description="For growing teams"
  features={["Feature 1", "Feature 2"]}
  popular={true}
  buttonText="Get Started"
  onSelect={() => {}}
/>
```

### 5. Testimonial Carousel
```tsx
<TestimonialCarousel
  testimonials={[
    {
      name: "User Name",
      role: "Title",
      company: "Company",
      content: "Quote...",
      rating: 5,
      avatar: "url"
    }
  ]}
/>
```

### 6. Enhanced Input
```tsx
// Glass Input
<Input variant="glass" placeholder="Email address" />

// Standard Input
<Input variant="default" placeholder="Name" />
```

### 7. Toggle Switch
```tsx
<ToggleSwitch
  checked={isAnnual}
  onCheckedChange={setIsAnnual}
  labels={["Monthly", "Annual"]}
/>
```

### 8. Enhanced Accordion
```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question?</AccordionTrigger>
    <AccordionContent>Answer...</AccordionContent>
  </AccordionItem>
</Accordion>
```

## Effects & Animations

### Glassmorphism Classes
```css
.glass-card {
  backdrop-blur: 16px;
  background: rgba(glass-color / 0.8);
  border: 1px solid rgba(glass-border);
  box-shadow: var(--shadow-glass);
}

.glass-panel {
  backdrop-blur: 8px;
  background: rgba(glass-color / 0.6);
  border: 1px solid rgba(glass-border);
}
```

### Animation Classes
```css
.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

.animate-slide-up {
  animation: slideUp 0.8s ease-out;
}

.animate-glow-pulse {
  animation: glowPulse 2s ease-in-out infinite;
}
```

### Gradient Classes
```css
.gradient-text {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.glow-primary {
  box-shadow: 0 0 20px hsl(var(--primary) / 0.3);
}
```

## Spacing & Layout

### Container Utility
```css
.container-custom {
  margin: 0 auto;
  padding: 0 1rem;
  max-width: 1280px;
}

@media (min-width: 640px) {
  .container-custom { padding: 0 1.5rem; }
}

@media (min-width: 1024px) {
  .container-custom { padding: 0 2rem; }
}
```

### Common Spacing
- **Sections**: `py-24` (96px vertical)
- **Cards**: `p-6` to `p-8` (24px - 32px)
- **Buttons**: `px-6 py-3` (24px horizontal, 12px vertical)
- **Elements**: `space-y-4` to `space-y-8` (16px - 32px)

## Responsive Breakpoints

### Tailwind Breakpoints
- **sm**: 640px (mobile landscape)
- **md**: 768px (tablet)
- **lg**: 1024px (desktop)
- **xl**: 1280px (large desktop)
- **2xl**: 1536px (extra large)

### Usage Patterns
```tsx
// Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

// Responsive text
<h1 className="text-4xl md:text-6xl lg:text-7xl">

// Responsive spacing
<section className="py-16 md:py-24">
```

## Accessibility

### Focus States
All interactive elements include:
- `focus-visible:outline-none`
- `focus-visible:ring-2`
- `focus-visible:ring-primary`
- `focus-visible:ring-offset-2`

### Color Contrast
- Minimum WCAG AA compliance (4.5:1 ratio)
- Primary text: `hsl(45 100% 96%)` on `hsl(222 15% 8%)`
- Muted text: `hsl(45 20% 70%)` for secondary content

### Semantic HTML
- Proper heading hierarchy (h1 → h6)
- ARIA labels for interactive elements
- Screen reader friendly text for icons

## Performance

### Optimization Techniques
- CSS custom properties for consistent theming
- Component composition over inheritance
- Minimal re-renders with React.memo where needed
- Efficient animations using CSS transforms
- Lazy loading for off-screen content

### Loading Strategies
- Font loading with `font-display: swap`
- Image optimization with Next.js Image component
- Progressive enhancement for animations
- Reduced motion support

## Usage Guidelines

### Do's
✅ Use semantic color tokens (`primary`, `accent`, `muted`)
✅ Implement glassmorphism consistently across cards
✅ Apply smooth transitions to interactive elements
✅ Use the gradient text class for emphasis
✅ Follow the established spacing scale
✅ Maintain proper heading hierarchy

### Don'ts
❌ Use hard-coded color values in components
❌ Mix different border radius values inconsistently
❌ Override glass effects without purpose
❌ Ignore responsive breakpoints
❌ Skip focus states on interactive elements
❌ Use low contrast color combinations

## Browser Support

### Modern Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Fallbacks
- Backdrop-blur fallback for older browsers
- CSS Grid fallback to Flexbox
- Custom property fallbacks where needed

## Future Enhancements

### Planned Additions
- Dark/light mode toggle support
- Additional button variants
- Extended color palette
- Animation presets library
- Component size variants
- Enhanced accessibility features

### Version Control
- Current version: 1.0.0
- Breaking changes will increment major version
- New components increment minor version
- Bug fixes increment patch version