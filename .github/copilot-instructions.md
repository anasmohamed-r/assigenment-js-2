# Copilot Instructions for Frontend Assignment Project

## Project Overview
This is a frontend web application assignment demonstrating responsive design patterns using HTML, CSS (custom + Bootstrap), and vanilla JavaScript. The project implements a dashboard-style layout with fixed navigation and responsive grid system.

## Architecture & Layout System

### Core Design Pattern: CSS Grid + Fixed Sidebar Navigation
- **Main Container** (`css/style.css`): Uses CSS Grid layout with 3 columns and named grid areas (hero, asset, income, expenses, etc.)
- **Fixed Navbar**: Positioned at `position: fixed; right: 0; width: 250px` for RTL layout
- **RTL Directionality**: HTML uses `direction: rtl` - all layouts use `right`/`left` positioning appropriately
- **Margin Offset**: Container has `margin-right: 270px` to account for sidebar

### Responsive Breakpoints (`css/media.css`)
- **1024px**: Grid shifts to 2-column layout (sidebar + content)
- **768px**: Grid collapses to single column
- **Pattern**: Components use `flex-direction: column` and width adjustments at each breakpoint

## Key Files & Responsibilities

| File | Purpose |
|------|---------|
| `about.html` | Main entry point; product card grid with Bootstrap cols |
| `css/style.css` | Core styling (2300+ lines); navbar, grid layout, component styles |
| `css/media.css` | Responsive overrides for breakpoints (1024px, 768px) |
| `css/bootstrap.min.css` | Bootstrap framework minified |
| `images/` | All static assets (product images, avatars, icons, logos) |

## Development Conventions

### HTML Structure
- Bootstrap grid: `col-sm-6 col-md-4 col-lg-3` for responsive product cards
- Card pattern: `.inner` > `.image` (w-100) + `.par` (text/button)
- Font: "IBM Plex Sans Arabic" Google Font for Arabic typography support

### CSS Naming & Organization
- **Section Naming**: Use lowercase with hyphens (`.navbar`, `.new-activities`, `.monthly-expenses`)
- **State Classes**: `.back-blue` for highlighted/active states
- **Utility Classes**: Bootstrap utilities (`w-100`, `flex-wrap`, `border-radius`)
- **Grouping**: Related styles grouped by component (navbar sections, card styles)

### Color & Spacing System
- Primary blue: `#304dee`, `#155dfc` (buttons/highlights)
- Neutral: `#4b5666`, `#6a7282` (text), `#eee` (borders), `#f9fafb` (bg)
- Padding convention: Use multiples of 5px-15px; consistent with component hierarchy

## Common Development Tasks

### Adding New Layout Sections
1. Define new grid-area in `.container` grid-template-areas
2. Create `.new-section { grid-area: new-section; }` CSS rule
3. Add responsive grid-area placement in media queries
4. Style the component section below grid definitions

### Updating Responsive Behavior
- Always update **both** media query breakpoints (1024px and 768px)
- Container grid-template-columns drives layout; adjust to 2-column or 1-column
- Test element sizing (width adjustments for flex containers at smaller widths)

### Styling Product Cards
- Use `.inner > .image > img` structure with `img { width: 100%; }`
- Add padding/margins to `.par` for text spacing
- Apply Bootstrap `.btn` classes for buttons
- Ensure consistent card styling across all grid items

## Important Notes
- **No JavaScript interactivity** currently - this is a layout/styling assignment
- **RTL Support**: Always use `right:`/`margin-right:` over `left:`/`margin-left:` for main layout
- **Bootstrap Dependency**: Referenced via minified file; avoid duplication of Bootstrap utilities in custom CSS
- **Images**: Reference relative paths from HTML root (`images/filename.png`)

## Testing
- View at multiple viewport widths: desktop (1200px+), tablet (1024px), mobile (768px)
- Check RTL directionality doesn't break in Chrome DevTools (toggle with DevTools)
- Verify navbar stays fixed and doesn't scroll with content
