# PympFun Design Guidelines

## Design Approach
**Glassmorphism Light Theme** - Modern frosted glass UI with transparency, blur effects, and cyan accents. Clean, futuristic crypto dashboard aesthetic.

## Typography
**Font Family**: Open Sans (Google Fonts)
- Headlines (H1): 48px, 700 weight
- Headlines (H2): 36px, 700 weight  
- Headlines (H3): 24px, 600 weight
- Body Large: 18px, 400 weight
- Body Regular: 16px, 400 weight
- Body Small: 14px, 400 weight
- Caption/Labels: 12px, 600 weight (uppercase for labels)

## Color System
**Glassmorphism Light Theme with Cyan Accents**:
- Background: `#FFFFFF` - Clean white base
- Gradient: White (#FFFFFF) to Cyan (#00F5FF)
- Primary/Accent: `#00F5FF` (Cyan)
- Text Primary: `#000000`
- Text Secondary: `#6B7280`
- Glass surfaces: Semi-transparent white with blur

## Glassmorphism Utilities
Available CSS classes for frosted glass effects:
- `.glass` - Standard glass effect (70% white, 20px blur)
- `.glass-light` - Lighter glass (50% white, 16px blur)
- `.glass-strong` - Stronger glass (85% white, 24px blur)
- `.glass-cyan` - Cyan-tinted glass (10% cyan, 20px blur)
- `.glass-card` - Card-specific glass with cyan shadow
- `.glass-button` - Button glass with cyan border
- `.glass-sidebar` - Sidebar glass (80% white, 24px blur)
- `.glass-header` - Header glass (70% white, 20px blur)

All glass classes have dark mode variants automatically applied.

## Component Library

### Glass Components
- **GlassCard**: Animated card with glass effect, optional 3D hover and glow
- **GlassButton**: Motion button with glass styling and spring animations
- **GlassBadge**: Frosted badge with optional pulse animation
- **GlassInput**: Input field with glass background and blur

### Motion Components
- **MotionButton**: Spring-animated button with hover/tap effects
- **AnimatedCard**: Cards with 3D hover transforms and glow effects
- **AnimatedStatCard**: Stats with counting animations
- **FloatingCoin**: 3D rotating coin with glow effects
- **ParticleField**: Ambient floating particles
- **PulseGlow**: Pulsing gradient glow orbs

### Sidebar Navigation
- Glassmorphism sidebar with blur effect
- Animated nav items with staggered entrance
- Glowing logo and cyan accents
- Glass-styled wallet connection button

### Token Cards
- Glass card with 3D hover transforms
- Animated price display with glow
- Glassmorphism badges for status

## Animation Guidelines
**Framer Motion Effects**:
- Spring animations: stiffness 400, damping 17
- Hover: scale 1.02, y -4 to -8, 3D rotations
- Tap: scale 0.98
- Stagger children: 0.1s delay
- Glow pulse: 2-3s infinite

## Page Sections
1. Hero with gradient + particles + 3D coin
2. Glass stats bar with animated counters
3. Trending tokens grid with glass cards
4. Features section with 3D hover cards
5. Project intro with glass panels
6. CTA section with glowing glass card

## Responsive Behavior
- Desktop: Full sidebar, multi-column layouts
- Tablet: Collapsible sidebar, 2-column grids
- Mobile: Hidden sidebar, single column
