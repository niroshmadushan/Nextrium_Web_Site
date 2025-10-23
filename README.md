# NEXTRIUM - Modern Business Technology Website

A cutting-edge, futuristic website for NEXTRIUM (Pvt) Ltd built with Next.js 14, featuring full-page sliding sections, smooth animations, and a beautiful light blue design theme.

## ✨ Features

- 🎨 **Modern Light Blue Theme** - Beautiful gradient mesh backgrounds with glassmorphism effects
- 🎬 **Full-Page Section Sliding** - Smooth transitions between sections instead of traditional scrolling
- ⚡ **Smooth Animations** - Powered by Framer Motion for fluid, professional animations
- 📱 **Fully Responsive** - Optimized for all devices from mobile to desktop
- 🚀 **Next.js 14** - Built with the latest App Router and React Server Components
- 💎 **TypeScript** - Type-safe development for better code quality
- 🎯 **SEO Optimized** - Built-in metadata and semantic HTML structure
- ♿ **Accessible** - WCAG compliant with keyboard navigation support

## 🎨 Design Highlights

- **Light Blue Color Palette**: Modern, professional light blue theme with gradients
- **Glassmorphism**: Beautiful frosted glass card effects throughout
- **Floating Backgrounds**: Animated gradient orbs that add depth
- **Smooth Transitions**: Page sections slide in/out with elegant animations
- **Micro-interactions**: Hover effects and button animations for engaging UX

## 📁 Project Structure

```
nextrium/
├── app/
│   ├── about/              # About page with mission & values
│   ├── contact/            # Contact form with modern design
│   ├── products/           # Product showcase
│   ├── services/           # Services overview
│   ├── industries/         # Industry verticals
│   ├── case-studies/       # Client success stories
│   ├── globals.css         # Global styles and custom classes
│   ├── layout.tsx          # Root layout with navigation
│   └── page.tsx            # Home page with hero sections
├── components/
│   ├── Navigation.tsx      # Modern floating navigation
│   ├── FullPageSlider.tsx  # Full-page section slider component
│   └── sections/           # Reusable section components
│       ├── HeroSection.tsx
│       ├── ServicesSection.tsx
│       ├── ResultsSection.tsx
│       └── CTASection.tsx
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nextrium.git
   cd nextrium
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Key Pages

- **Home** (`/`) - Hero section with services and results showcase
- **About** (`/about`) - Mission, vision, values, and company stats
- **Services** (`/services`) - Comprehensive service offerings
- **Products** (`/products`) - Product portfolio (NextriFlow, NextriDesk, etc.)
- **Industries** (`/industries`) - Industry-specific solutions
- **Case Studies** (`/case-studies`) - Client success stories
- **Contact** (`/contact`) - Modern contact form

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  primary: {
    500: '#00b8ff', // Your primary color
    // ... other shades
  },
  accent: {
    cyan: '#00E5FF',
    blue: '#7AA9FF',
    mint: '#6EF3A5',
  },
}
```

### Animations

Custom animations are defined in `tailwind.config.ts` and can be easily modified:

- `float` - Floating elements
- `slide-up` / `slide-down` - Section transitions
- `fade-in` - Fade animations
- `glow` - Glowing effects

## 🔧 Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## 📱 Navigation Controls

The full-page slider supports multiple navigation methods:

- **Mouse Wheel** - Scroll up/down to navigate
- **Touch Gestures** - Swipe on mobile devices
- **Keyboard** - Arrow keys, Page Up/Down
- **Navigation Dots** - Click dots on the right side
- **Menu Links** - Use the top navigation bar

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is proprietary software owned by NEXTRIUM (Pvt) Ltd.

## 🤝 Contributing

This is a private project. For inquiries, please contact info@nextrium.com

## 📞 Support

For technical support or questions:
- Email: info@nextrium.com
- Phone: +94 11 234 5678
- Website: [www.nextrium.com](https://www.nextrium.com)

---

**Built with ❤️ by NEXTRIUM (Pvt) Ltd**

