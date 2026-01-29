# Blazing Paddles - Visual Identity Design System Prompt

## Overview
This design system applies Apple's liquid design principles to the Blazing Paddles pickleball court booking web application, featuring vibrant orange and warm cream colors with fluid, organic interactions.

---

## Color Palette

### Primary Colors
- **Primary Orange**: `#FF6B35` - Main brand color for CTAs and primary elements
- **Orange Gradient Start**: `#FF6B35`
- **Orange Gradient End**: `#FF8C5A`
- **Accent Orange**: `#FFB347` - Secondary highlights and accents
- **Accent Orange Light**: `#FFCC7A`

### Background Colors
- **Cream Background**: `#FFF5E6` - Primary background
- **Cream Light**: `#FFFBF0` - Subtle gradient variations
- **Pure White**: `#FFFFFF` - Card backgrounds and panels
- **Glass White**: `rgba(255, 255, 255, 0.7)` - Glassmorphism overlays

### Text Colors
- **Dark Text**: `#1d1d1f` - Primary text
- **Secondary Text**: `#6e6e73` - Secondary text and labels
- **Light Text**: `#f5f5f7` - Text on dark backgrounds

### Utility Colors
- **Border Orange**: `rgba(255, 107, 53, 0.1)` - Subtle borders
- **Border Orange Medium**: `rgba(255, 107, 53, 0.2)` - Input borders
- **Border Orange Strong**: `rgba(255, 107, 53, 0.3)` - Hover states
- **Shadow Orange**: `rgba(255, 107, 53, 0.08)` - Soft shadows
- **Shadow Orange Medium**: `rgba(255, 107, 53, 0.3)` - Button shadows

---

## Typography

### Font Family
```
font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif;
```

### Type Scale
- **Display XL**: 72px, weight 700, letter-spacing -2px, line-height 1.1
- **Heading Large**: 48px, weight 600, letter-spacing -1px, line-height 1.2
- **Heading Medium**: 32px, weight 600, line-height 1.3
- **Heading Small**: 24px, weight 600, line-height 1.4
- **Body Large**: 20px, weight 400, line-height 1.5
- **Body**: 16px, weight 400, line-height 1.5
- **Small**: 14px, weight 400, line-height 1.5

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

---

## Spacing System

Use 4px base increments for consistent spacing:
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 20px
- **2xl**: 24px
- **3xl**: 32px
- **4xl**: 40px
- **5xl**: 48px
- **6xl**: 64px

---

## Border Radius Scale

- **Small**: 12px - Small elements, tags
- **Medium**: 20px - Input fields, small cards
- **Large**: 24px - Cards, panels
- **XL**: 28px - Large cards, sections
- **2XL**: 32px - Major sections, modals
- **Pill**: 100px - Buttons, badges

---

## Shadow System

### Elevation Levels
```css
/* Small - Subtle lift */
box-shadow: 0 2px 8px rgba(255, 107, 53, 0.08);

/* Medium - Card elevation */
box-shadow: 0 8px 24px rgba(255, 107, 53, 0.12);

/* Large - Prominent elements */
box-shadow: 0 16px 48px rgba(255, 107, 53, 0.15);

/* Button Primary */
box-shadow: 0 8px 24px rgba(255, 107, 53, 0.3);

/* Button Primary Hover */
box-shadow: 0 12px 32px rgba(255, 107, 53, 0.4);

/* Soft Glow */
box-shadow: 0 8px 32px rgba(255, 107, 53, 0.08);
```

---

## Button Styles

### Primary Button
```css
background: linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%);
color: #FFFFFF;
padding: 16px 32px;
border-radius: 100px;
font-size: 18px;
font-weight: 600;
border: none;
box-shadow: 0 8px 24px rgba(255, 107, 53, 0.3);
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Hover state */
transform: translateY(-2px);
box-shadow: 0 12px 32px rgba(255, 107, 53, 0.4);
```

### Secondary Button
```css
background: rgba(255, 107, 53, 0.1);
backdrop-filter: blur(10px);
color: #FF6B35;
border: 2px solid rgba(255, 107, 53, 0.3);
padding: 16px 32px;
border-radius: 100px;
font-size: 18px;
font-weight: 600;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Hover state */
background: rgba(255, 107, 53, 0.15);
border-color: rgba(255, 107, 53, 0.5);
```

### Ghost Button
```css
background: transparent;
color: #FF6B35;
border: 2px solid #FF6B35;
padding: 16px 32px;
border-radius: 100px;
font-size: 18px;
font-weight: 600;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Hover state */
background: rgba(255, 107, 53, 0.1);
```

### Button Interaction
- Add ripple effect on click using ::before pseudo-element
- Minimum touch target: 44x44px
- Provide subtle scale on hover: scale(1.02)
- Disabled state: opacity 0.5, cursor not-allowed

---

## Card Components

### Standard Card
```css
background: rgba(255, 255, 255, 0.8);
backdrop-filter: blur(20px) saturate(180%);
border-radius: 28px;
padding: 32px;
border: 1px solid rgba(255, 107, 53, 0.1);
box-shadow: 0 8px 32px rgba(255, 107, 53, 0.08);
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

/* Hover state */
transform: translateY(-8px) scale(1.02);
box-shadow: 0 16px 48px rgba(255, 107, 53, 0.15);
border-color: rgba(255, 107, 53, 0.3);
```

### Session Card
- **Header**: 24px, weight 600, color #FF6B35
- **Body**: 16px, color #6e6e73, line-height 1.6
- **Credit Display**: 48px, weight 700, gradient text
- Include hover animation
- Smooth transition: 400ms cubic-bezier

### Glass Card
```css
background: rgba(255, 255, 255, 0.25);
backdrop-filter: blur(20px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.4);
border-radius: 32px;
box-shadow: 0 8px 32px rgba(255, 107, 53, 0.08);
```

---

## Input Fields

### Text Input
```css
width: 100%;
padding: 18px 24px;
border-radius: 20px;
border: 2px solid rgba(255, 107, 53, 0.2);
background: rgba(255, 255, 255, 0.8);
backdrop-filter: blur(10px);
font-size: 16px;
color: #1d1d1f;
transition: all 0.3s ease;

/* Focus state */
border-color: #FF6B35;
box-shadow: 0 0 0 4px rgba(255, 107, 53, 0.1);
background: #FFFFFF;
outline: none;

/* Placeholder */
color: #6e6e73;
```

### Dropdown/Select
- Match input field styling
- Use chevron-down icon in orange
- Dropdown menu has glass morphism effect
- Options hover: background rgba(255, 107, 53, 0.1)

---

## Calendar Component

### Calendar Container
```css
background: #FFFFFF;
border-radius: 28px;
padding: 32px;
box-shadow: 0 8px 32px rgba(255, 107, 53, 0.08);
```

### Calendar Day Cell
```css
aspect-ratio: 1;
border-radius: 16px;
display: flex;
align-items: center;
justify-content: center;
font-weight: 500;
cursor: pointer;
transition: all 0.3s ease;

/* Hover state */
background: rgba(255, 107, 53, 0.1);
transform: scale(1.05);

/* Selected state */
background: linear-gradient(135deg, #FF6B35 0%, #FFB347 100%);
color: #FFFFFF;
box-shadow: 0 4px 16px rgba(255, 107, 53, 0.3);
```

### Time Slot
```css
background: rgba(255, 255, 255, 0.8);
border: 2px solid rgba(255, 107, 53, 0.1);
border-radius: 16px;
padding: 16px;
transition: all 0.3s ease;

/* Available state hover */
border-color: #FF6B35;
background: rgba(255, 107, 53, 0.05);

/* Reserved state */
background: #F5F5F7;
color: #6e6e73;
border-color: transparent;
cursor: not-allowed;
```

---

## Glassmorphism Effects

### Standard Glass Panel
```css
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(20px) saturate(180%);
border: 1px solid rgba(255, 107, 53, 0.1);
border-radius: 32px;
box-shadow: 0 8px 32px rgba(255, 107, 53, 0.08);
```

### Intense Glass
```css
background: rgba(255, 255, 255, 0.25);
backdrop-filter: blur(30px) saturate(200%);
border: 1px solid rgba(255, 255, 255, 0.4);
```

### Key Properties
- Always use `backdrop-filter: blur(20px) saturate(180%)`
- Combine with subtle transparency (0.25 - 0.8)
- Add soft borders with rgba values
- Layer shadows for depth

---

## Liquid Blob Backgrounds

### Blob Animation
```css
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.6;
  animation: float 20s infinite ease-in-out;
}

@keyframes float {
  0%, 100% { 
    transform: translate(0, 0) scale(1); 
  }
  33% { 
    transform: translate(50px, -50px) scale(1.1); 
  }
  66% { 
    transform: translate(-50px, 50px) scale(0.9); 
  }
}
```

### Usage
- Use multiple blobs (2-4) with different sizes
- Orange colors: #FF6B35, #FFB347, #FF8C5A
- Stagger animation delays (-5s, -10s)
- Heavy blur (60-80px) for soft organic look
- Place behind content with z-index: -1

---

## Gradient Applications

### Primary Gradient (Buttons, Accents)
```css
background: linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%);
```

### Light Gradient (Backgrounds)
```css
background: linear-gradient(135deg, #FFF5E6 0%, #FFFBF0 100%);
```

### Accent Gradient
```css
background: linear-gradient(135deg, #FFB347 0%, #FFCC7A 100%);
```

### Gradient Text
```css
background: linear-gradient(135deg, #FF6B35 0%, #FFB347 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

---

## Animation & Motion

### Timing Functions
- **Default**: `cubic-bezier(0.4, 0, 0.2, 1)` - Natural easing
- **Bounce**: `cubic-bezier(0.68, -0.55, 0.265, 1.55)` - Playful
- **Smooth**: `cubic-bezier(0.4, 0, 0.2, 1)` - Apple standard

### Duration Guidelines
- **Quick feedback**: 150ms - 200ms (hover states, clicks)
- **Standard transitions**: 300ms - 400ms (most UI changes)
- **Emphasized motion**: 500ms - 600ms (page transitions)
- **Ambient animations**: 15s - 30s (background blobs)

### Key Animation Principles
1. **Purposeful motion** - Every animation should serve a purpose
2. **Fluid transitions** - Use bezier curves, avoid linear
3. **Subtle scale** - Add slight scale (1.02-1.05) on hover
4. **Vertical lift** - TranslateY(-2px to -8px) for elevation
5. **Stagger delays** - For list items, use incremental delays (0.1s)

### Common Interactions
```css
/* Hover lift effect */
transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
&:hover {
  transform: translateY(-4px);
}

/* Scale on hover */
transition: transform 0.3s ease;
&:hover {
  transform: scale(1.05);
}

/* Combined hover */
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
&:hover {
  transform: translateY(-8px) scale(1.02);
}
```

---

## Page Layout Principles

### Container Structure
- **Max width**: 1200px for main content
- **Padding**: 40px on desktop, 20px on mobile
- **Background**: Cream gradient with subtle blobs
- **Content spacing**: 40-60px between major sections

### Grid System
- Use CSS Grid for calendar and card layouts
- **Gap**: 24px for cards, 12px for calendar
- **Responsive**: auto-fit, minmax(280px, 1fr)

### Header/Navigation
```css
background: rgba(255, 255, 255, 0.8);
backdrop-filter: blur(20px) saturate(180%);
border-bottom: 1px solid rgba(255, 107, 53, 0.1);
padding: 20px 40px;
```

---

## Responsive Breakpoints

```css
/* Mobile first approach */
/* Small devices (mobile) */
@media (max-width: 640px) {
  font-size: 14px;
  padding: 16px;
  border-radius: 16px;
}

/* Medium devices (tablet) */
@media (min-width: 641px) and (max-width: 1024px) {
  font-size: 16px;
  padding: 24px;
  border-radius: 20px;
}

/* Large devices (desktop) */
@media (min-width: 1025px) {
  font-size: 18px;
  padding: 32px;
  border-radius: 28px;
}
```

---

## Accessibility Guidelines

### Contrast Ratios
- **Body text**: Minimum 4.5:1 (WCAG AA)
- **Large text**: Minimum 3:1 (WCAG AA)
- **Orange on white**: ✓ Passes
- **White on orange**: ✓ Passes
- **Secondary text**: Ensure #6e6e73 meets standards

### Focus States
```css
&:focus-visible {
  outline: 2px solid #FF6B35;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(255, 107, 53, 0.1);
}
```

### Motion Accessibility
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Touch Targets
- Minimum 44x44px for all interactive elements
- Comfortable padding for buttons and inputs
- Adequate spacing between tappable elements

---

## Component States

### Default States
- Clear visual hierarchy
- Comfortable padding and spacing
- Subtle borders and shadows

### Hover States
- Slight scale increase (1.02-1.05)
- Enhanced shadow depth
- Stronger border color
- Smooth transition (300ms)

### Active/Pressed States
- Scale down slightly (0.98)
- Reduced shadow
- Darker gradient

### Disabled States
- Opacity: 0.5
- Cursor: not-allowed
- Remove hover effects
- Grayscale filter optional

### Loading States
- Animated gradient shimmer
- Pulse animation
- Spinner with orange gradient

---

## Credit Display System

### Credit Badge
```css
background: linear-gradient(135deg, #FF6B35 0%, #FFB347 100%);
color: white;
font-size: 32px;
font-weight: 700;
padding: 16px 32px;
border-radius: 20px;
box-shadow: 0 4px 16px rgba(255, 107, 53, 0.3);
```

### Credit Balance Indicators
- **Used credits**: Light orange background
- **Remaining credits**: Cream/yellow background
- **Low balance warning**: Add subtle pulse animation
- **Zero balance**: Red-orange gradient

---

## Booking Modal

### Modal Overlay
```css
background: rgba(29, 29, 31, 0.8);
backdrop-filter: blur(10px);
```

### Modal Content
```css
background: rgba(255, 255, 255, 0.95);
backdrop-filter: blur(30px) saturate(180%);
border-radius: 32px;
padding: 48px;
max-width: 600px;
box-shadow: 0 24px 64px rgba(255, 107, 53, 0.2);
```

### Modal Animation
- Fade in backdrop: 200ms
- Scale up content: 300ms with spring easing
- Entry: scale(0.9) to scale(1)
- Exit: scale(1) to scale(0.95)

---

## Form Elements

### Dropdown/Select Styling
```css
appearance: none;
background-image: url("data:image/svg+xml...");
background-repeat: no-repeat;
background-position: right 16px center;
padding-right: 48px;
```

### Checkbox/Radio
- Custom styling with orange checkmark
- Border-radius: 6px (checkbox), 50% (radio)
- Checked state: orange gradient fill
- Size: 20x20px minimum

### Toggle Switch
```css
width: 48px;
height: 28px;
border-radius: 100px;
background: #E5E5EA;

/* Active state */
background: linear-gradient(135deg, #FF6B35 0%, #FFB347 100%);
```

---

## Empty States

### Illustration + Message
- Use simple line illustrations in orange
- Headline: 24px, weight 600
- Description: 16px, color #6e6e73
- CTA button below
- Maintain generous spacing (32-48px)

---

## Loading States

### Skeleton Screens
```css
background: linear-gradient(
  90deg,
  #F5F5F7 0%,
  #FFF5E6 50%,
  #F5F5F7 100%
);
animation: shimmer 2s infinite;

@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

### Spinner
- Circular gradient border
- Rotate animation
- Orange gradient
- Size: 32px - 48px

---

## Error & Success States

### Success
```css
background: rgba(52, 199, 89, 0.1);
border: 2px solid rgba(52, 199, 89, 0.3);
color: #34C759;
```

### Error
```css
background: rgba(255, 59, 48, 0.1);
border: 2px solid rgba(255, 59, 48, 0.3);
color: #FF3B30;
```

### Warning
```css
background: rgba(255, 149, 0, 0.1);
border: 2px solid rgba(255, 149, 0, 0.3);
color: #FF9500;
```

---

## Design System Implementation Checklist

### Core Setup
- [ ] Implement base color palette
- [ ] Set up typography scale
- [ ] Configure spacing system
- [ ] Define border-radius scale
- [ ] Create shadow system

### Components
- [ ] Button variations (primary, secondary, ghost)
- [ ] Card components with hover states
- [ ] Input fields and form elements
- [ ] Calendar component
- [ ] Modal/dialog system
- [ ] Navigation bar with glass effect

### Advanced Features
- [ ] Glassmorphism panels
- [ ] Liquid blob backgrounds
- [ ] Gradient applications
- [ ] Animation system
- [ ] Loading states
- [ ] Empty states

### Polish
- [ ] Accessibility compliance
- [ ] Responsive breakpoints
- [ ] Motion preferences
- [ ] Focus states
- [ ] Error handling UI

---

## Code Examples

### React Component with Liquid Design
```jsx
const SessionCard = ({ session, credits }) => (
  <div className="session-card">
    <div className="card-header">{session.location}</div>
    <div className="card-body">
      {session.date}<br />
      {session.time}
    </div>
    <div className="card-credit">{credits} Credit{credits !== 1 ? 's' : ''}</div>
  </div>
);

// CSS Module
.session-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px) saturate(180%);
  border-radius: 28px;
  padding: 32px;
  border: 1px solid rgba(255, 107, 53, 0.1);
  box-shadow: 0 8px 32px rgba(255, 107, 53, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.session-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 16px 48px rgba(255, 107, 53, 0.15);
  border-color: rgba(255, 107, 53, 0.3);
}
```

---

## Quick Reference

### Most Used Values
- **Primary gradient**: `linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)`
- **Glass effect**: `backdrop-filter: blur(20px) saturate(180%)`
- **Border radius**: `28px` (cards), `100px` (buttons)
- **Transition**: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- **Shadow**: `0 8px 32px rgba(255, 107, 53, 0.08)`
- **Hover lift**: `translateY(-4px)`

### Color Quick Picks
- Orange: `#FF6B35`
- Light Orange: `#FFB347`
- Cream: `#FFF5E6`
- Dark: `#1d1d1f`
- Gray: `#6e6e73`

---

## Notes for AI/Development

When implementing this design system:

1. **Always use the cubic-bezier timing function** for natural Apple-like animations
2. **Layer your shadows** - combine blur with color transparency
3. **Think in glass layers** - stack transparent elements with backdrop filters
4. **Round everything** - minimum 16px border-radius
5. **Animate on hover** - subtle lift and scale
6. **Use gradient text** for emphasis and brand consistency
7. **Maintain hierarchy** through size, weight, and color
8. **Test accessibility** at every stage
9. **Optimize for performance** - use transform and opacity for animations
10. **Mobile first** - design for touch and small screens

This design language creates a premium, fluid user experience that feels modern, professional, and distinctly Apple-inspired while maintaining the energetic personality of the Blazing Paddles brand through the vibrant orange color palette.