# Portfolio Website Project

## Overview

This is a personal portfolio website for Kishore Deenadhayalan, a Full Stack Developer and AI/DS Specialist. The website is built as a static single-page application using vanilla HTML, CSS, and JavaScript with modern animations and responsive design.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML, CSS, and JavaScript
- **Static File Serving**: Uses Python's built-in HTTP server for local development
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Animation Framework**: GSAP (GreenSock Animation Platform) for smooth animations and scroll effects

### Technology Stack
- **HTML5**: Semantic markup structure
- **CSS3**: Custom styles with modern features (Grid, Flexbox, backdrop-filter)
- **Vanilla JavaScript**: DOM manipulation and interactive functionality
- **GSAP**: Animation library with ScrollTrigger and TextPlugin
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family

## Key Components

### 1. Navigation System
- Fixed navigation bar with scroll effects
- Mobile hamburger menu with responsive behavior
- Smooth scrolling navigation between sections
- Dynamic background blur and transparency effects

### 2. Hero Section
- Animated greeting and name display
- Typing animation for role descriptions
- Call-to-action buttons
- Statistics display with animated counters

### 3. Animation System
- Page load animations with staggered effects
- Scroll-triggered animations using GSAP ScrollTrigger
- Text typing effects for dynamic content
- Smooth transitions and hover effects

### 4. Responsive Design
- Mobile-first CSS approach
- Breakpoint-based media queries
- Flexible grid systems
- Touch-friendly navigation

## Data Flow

1. **Initial Load**: Static HTML loads with linked CSS and JavaScript resources
2. **Animation Initialization**: GSAP plugins register and page load animations execute
3. **User Interaction**: Navigation clicks trigger smooth scrolling and section updates
4. **Scroll Events**: Window scroll triggers navbar style changes and scroll animations
5. **Mobile Navigation**: Hamburger menu toggles mobile navigation visibility

## External Dependencies

### CDN Resources
- **GSAP Core Library**: Animation engine
- **GSAP ScrollTrigger**: Scroll-based animations
- **GSAP TextPlugin**: Text animation effects
- **Font Awesome 6.4.0**: Icon library
- **Google Fonts (Inter)**: Typography

### Image Assets
- Hero background image from Pixabay
- Optimized for web delivery and responsive display

## Deployment Strategy

### Development Environment
- **Local Server**: Python HTTP server on port 5000
- **Hot Reload**: Manual refresh required for changes
- **Cross-platform**: Works on any system with Python 3.11+

### Production Considerations
- Static file hosting (GitHub Pages, Netlify, Vercel)
- CDN optimization for external resources
- Image optimization and lazy loading
- Minification of CSS and JavaScript files

### Replit Configuration
- **Runtime**: Node.js 20 and Python 3.11 modules
- **Development Server**: Python HTTP server with port forwarding
- **Workflow**: Automated server startup on project run

## Changelog

- June 22, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.