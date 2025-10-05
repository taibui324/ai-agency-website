# AI Agency Website

A modern, animated website for Vector Labs AI agency built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Design**: Dark theme with purple/blue gradient accents
- ⚡ **Smooth Animations**: Framer Motion powered animations and transitions
- 📱 **Fully Responsive**: Optimized for all screen sizes
- 🚀 **Fast Performance**: Built with Next.js 15 and optimized for speed
- ✨ **Interactive Elements**: Hover effects, animated counters, and form validation
- 🎯 **SEO Optimized**: Proper meta tags and semantic HTML

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: React Hook Form with Zod validation
- **Deployment**: Vercel

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-agency-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── Navigation.tsx
    ├── Hero.tsx
    ├── Statistics.tsx
    ├── Services.tsx
    ├── Benefits.tsx
    ├── Examples.tsx
    └── Contact.tsx
```

## Components

### Navigation
- Fixed header with smooth animations
- Mobile-responsive hamburger menu
- Smooth scroll navigation

### Hero
- Animated gradient background
- Interactive mouse-following orb
- Floating particles animation
- Call-to-action buttons

### Statistics
- Animated counters with intersection observer
- Responsive grid layout
- Gradient text effects

### Services
- Service cards with hover animations
- Icon animations and gradient backgrounds
- Responsive grid layout

### Benefits
- Interactive benefit cards
- Smooth hover transitions
- Arrow indicators

### Examples
- AI capabilities showcase
- Interactive example cards
- Animated decorations

### Contact
- Form validation with Zod
- Animated form submission
- Contact information cards
- Success/error states

## Customization

### Colors
The website uses a purple/blue gradient theme. You can customize colors in:
- `tailwind.config.js` for theme colors
- `src/app/globals.css` for CSS custom properties

### Content
Update content in each component file:
- Company name and branding
- Service descriptions
- Contact information
- Statistics and metrics

### Animations
Framer Motion animations can be customized in each component:
- Adjust timing and easing
- Modify animation variants
- Add new animation effects

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with each push

### Manual Deployment
```bash
npm run build
```

The `out` directory contains the static files ready for deployment.

## Performance

- **Lighthouse Score**: 95+ on all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Bundle Size**: Optimized with tree-shaking and code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.