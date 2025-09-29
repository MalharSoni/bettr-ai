# Style Guide

## Design System Overview

The bettr-ai design system provides a consistent visual language and component library built on top of Tailwind CSS and shadcn/ui components.

## Design Tokens

### Color Palette

#### Brand Colors
- **Primary Green**: `#22c55e` (brand-500)
- **Green Scale**: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

#### Neutral Colors
- **Background**: `#fafafa` (neutral-50) / `#09090b` (neutral-950)
- **Text Primary**: `#18181b` (neutral-900) / `#fafafa` (neutral-50)
- **Text Secondary**: `#71717a` (neutral-500) / `#a1a1aa` (neutral-400)

#### Semantic Colors
- **Success**: `#22c55e` (success-500)
- **Warning**: `#f59e0b` (warning-500)
- **Error**: `#ef4444` (error-500)
- **Info**: `#3b82f6` (info-500)

### Typography

#### Font Families
- **Primary**: Inter (sans-serif)
- **Monospace**: JetBrains Mono

#### Font Scale
- **xs**: 0.75rem (12px)
- **sm**: 0.875rem (14px)
- **base**: 1rem (16px)
- **lg**: 1.125rem (18px)
- **xl**: 1.25rem (20px)
- **2xl**: 1.5rem (24px)
- **3xl**: 1.875rem (30px)
- **4xl**: 2.25rem (36px)
- **5xl**: 3rem (48px)

### Spacing

#### Spacing Scale
- **1**: 0.25rem (4px)
- **2**: 0.5rem (8px)
- **3**: 0.75rem (12px)
- **4**: 1rem (16px)
- **6**: 1.5rem (24px)
- **8**: 2rem (32px)
- **12**: 3rem (48px)
- **16**: 4rem (64px)
- **20**: 5rem (80px)

### Border Radius
- **sm**: 0.125rem (2px)
- **base**: 0.25rem (4px)
- **md**: 0.375rem (6px)
- **lg**: 0.5rem (8px)
- **xl**: 0.75rem (12px)
- **2xl**: 1rem (16px)
- **3xl**: 1.5rem (24px)
- **full**: 9999px

### Shadows
- **soft**: `0 2px 8px 0 rgb(0 0 0 / 0.04)`
- **medium**: `0 4px 12px 0 rgb(0 0 0 / 0.08)`
- **hard**: `0 8px 24px 0 rgb(0 0 0 / 0.12)`

## Component Guidelines

### Button Component

#### Variants
- **Primary**: Green background, white text, for main actions
- **Secondary**: Neutral background, dark text, for secondary actions
- **Ghost**: Transparent background, for subtle actions
- **Destructive**: Red background, white text, for dangerous actions

#### Sizes
- **sm**: Height 36px, small padding
- **md**: Height 40px, standard padding
- **lg**: Height 44px, large padding
- **icon**: 40x40px, for icon-only buttons

#### Usage
```tsx
<Button variant="primary" size="md">
  Primary Action
</Button>
```

### Card Component

#### Structure
- **Card**: Main container with border and shadow
- **CardHeader**: Top section for titles and descriptions
- **CardContent**: Main content area
- **CardFooter**: Bottom section for actions

#### Usage
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Navbar Component

#### Structure
- **Logo area**: Left side branding
- **Navigation links**: Center navigation
- **Actions**: Right side CTAs

#### Usage
```tsx
<Navbar>
  <NavLink href="/docs">Docs</NavLink>
  <NavLink href="/about">About</NavLink>
</Navbar>
```

## Layout Patterns

### Container Patterns
- **Full width**: `w-full`
- **Constrained**: `max-w-7xl mx-auto px-4`
- **Content width**: `max-w-4xl mx-auto`

### Grid Patterns
- **Responsive grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- **Card grid**: `grid gap-6 md:grid-cols-2 lg:grid-cols-3`

### Flexbox Patterns
- **Center content**: `flex items-center justify-center`
- **Space between**: `flex items-center justify-between`
- **Column layout**: `flex flex-col space-y-4`

## Dark Mode Support

### Implementation
- Automatic detection via `prefers-color-scheme`
- Manual toggle support with class-based switching
- All components support both light and dark variants

### Color Mapping
```css
/* Light mode */
--color-background: var(--color-neutral-50);
--color-foreground: var(--color-neutral-900);

/* Dark mode */
--color-background: var(--color-neutral-950);
--color-foreground: var(--color-neutral-50);
```

## Accessibility Guidelines

### Color Contrast
- **Text on background**: Minimum 4.5:1 ratio
- **Large text**: Minimum 3:1 ratio
- **UI elements**: Minimum 3:1 ratio

### Interactive Elements
- **Focus states**: Visible focus rings on all interactive elements
- **Touch targets**: Minimum 44px x 44px
- **Keyboard navigation**: Full keyboard accessibility

### Semantic HTML
- **Headings**: Proper heading hierarchy (h1-h6)
- **Landmarks**: Main, nav, aside, footer elements
- **ARIA labels**: For complex interactions

## Animation Guidelines

### Timing
- **Fast**: 150ms for small state changes
- **Medium**: 300ms for moderate transitions
- **Slow**: 500ms for large state changes

### Easing
- **Ease-out**: For entering animations
- **Ease-in**: For exiting animations
- **Ease-in-out**: For symmetric transitions

### Respect Preferences
- Honor `prefers-reduced-motion` for accessibility

## Writing Guidelines

### Tone of Voice
- **Professional yet approachable**
- **Clear and concise**
- **Helpful and actionable**

### Content Patterns
- **Error messages**: Clear explanation + next steps
- **Empty states**: Helpful guidance + clear actions
- **Loading states**: Informative progress indicators

### Microcopy
- **Button text**: Action-oriented verbs
- **Form labels**: Clear and descriptive
- **Help text**: Concise explanations

## Responsive Design

### Breakpoints
- **sm**: 640px (mobile landscape)
- **md**: 768px (tablet)
- **lg**: 1024px (desktop)
- **xl**: 1280px (large desktop)
- **2xl**: 1536px (extra large)

### Mobile-First Approach
- Start with mobile design
- Progressive enhancement for larger screens
- Touch-friendly interactions

## Component Development

### File Structure
```
component.tsx     # Main component
component.stories.tsx  # Storybook stories
component.test.tsx     # Unit tests
```

### Naming Conventions
- **Components**: PascalCase (Button, Card)
- **Props**: camelCase (variant, size)
- **CSS classes**: Tailwind utilities

### Documentation
- **Storybook stories** for all components
- **JSDoc comments** for props
- **Usage examples** in documentation

## Performance Guidelines

### Bundle Size
- Tree-shake unused components
- Lazy load heavy components
- Optimize image assets

### Rendering
- Use React Server Components when possible
- Minimize client-side JavaScript
- Implement proper loading states

### Assets
- Optimize images with next/image
- Use modern image formats (WebP, AVIF)
- Implement proper caching strategies