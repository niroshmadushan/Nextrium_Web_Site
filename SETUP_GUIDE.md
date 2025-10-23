# NEXTRIUM Website - Complete Setup Guide

This guide will help you set up and run the NEXTRIUM website on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18.x or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`
  
- **npm** or **yarn** package manager
  - npm comes with Node.js
  - For yarn: `npm install -g yarn`

## 🚀 Quick Start (5 Minutes)

### Step 1: Navigate to Project Directory

Open your terminal (PowerShell on Windows) and navigate to the project:

```bash
cd C:\Users\NiroshMadushan\Documents\GitHub\nextrium
```

### Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)
- Lucide React (for icons)
- And other dependencies

### Step 3: Run Development Server

Start the development server:

```bash
npm run dev
```

### Step 4: Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the NEXTRIUM website with the beautiful light blue theme and sliding sections! 🎉

## 🎨 Features You'll See

1. **Full-Page Sliding Sections**
   - Scroll with mouse wheel to navigate between sections
   - Use arrow keys (↑↓) or Page Up/Down
   - Click navigation dots on the right side
   - Swipe on mobile devices

2. **Beautiful Animations**
   - Smooth section transitions
   - Hover effects on cards
   - Floating background elements
   - Micro-interactions on buttons

3. **Modern Design**
   - Light blue gradient theme
   - Glassmorphism card effects
   - Responsive layout for all devices
   - Professional typography

## 📂 Project Structure

```
nextrium/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (4 sliding sections)
│   ├── about/             # About page
│   ├── contact/           # Contact form
│   ├── products/          # Products showcase
│   ├── services/          # Services overview
│   ├── industries/        # Industry solutions
│   ├── case-studies/      # Success stories
│   ├── layout.tsx         # Root layout with navigation
│   └── globals.css        # Global styles
│
├── components/            # Reusable components
│   ├── Navigation.tsx     # Top navigation bar
│   ├── Footer.tsx         # Footer component
│   ├── FullPageSlider.tsx # Main sliding mechanism
│   └── sections/          # Page sections
│       ├── HeroSection.tsx
│       ├── ServicesSection.tsx
│       ├── ResultsSection.tsx
│       └── CTASection.tsx
│
├── lib/                   # Utility functions
│   └── utils.ts
│
├── public/                # Static assets
├── package.json           # Dependencies
├── tailwind.config.ts     # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎯 Available Pages

Navigate to these URLs after starting the server:

- **Home**: http://localhost:3000/
- **About**: http://localhost:3000/about
- **Services**: http://localhost:3000/services
- **Products**: http://localhost:3000/products
- **Industries**: http://localhost:3000/industries
- **Case Studies**: http://localhost:3000/case-studies
- **Contact**: http://localhost:3000/contact

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🎨 Customization Guide

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#00b8ff', // Change this to your preferred primary color
    // ...
  },
}
```

### Modify Animations

Edit `tailwind.config.ts` in the `animation` and `keyframes` sections.

### Add New Sections

1. Create a new component in `components/sections/`
2. Import it in the page file
3. Add it to the `sections` array in the page component

Example:
```typescript
const sections = [
  { id: 'hero', content: <HeroSection /> },
  { id: 'new-section', content: <NewSection /> }, // Add here
];
```

## 📱 Testing on Mobile

### Option 1: Local Network

1. Find your computer's IP address:
   ```bash
   ipconfig  # On Windows
   ```

2. Look for "IPv4 Address" (e.g., 192.168.1.100)

3. On your mobile device, navigate to:
   ```
   http://192.168.1.100:3000
   ```

### Option 2: Browser DevTools

Use Chrome DevTools device emulator:
1. Press F12
2. Click the device icon (Toggle device toolbar)
3. Select a mobile device

## 🐛 Troubleshooting

### Issue: Port 3000 already in use

**Solution**: Use a different port
```bash
npm run dev -- -p 3001
```

### Issue: Module not found errors

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules
npm install
```

### Issue: Styling not applied

**Solution**: Clear Next.js cache
```bash
rm -rf .next
npm run dev
```

### Issue: TypeScript errors

**Solution**: Check TypeScript configuration
```bash
npx tsc --noEmit
```

## 🚀 Production Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Environment Variables

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Add other environment variables as needed
```

## 📊 Performance Optimization

The website is already optimized with:

- ✅ Next.js Image optimization
- ✅ Code splitting (App Router)
- ✅ Font optimization
- ✅ Automatic static optimization
- ✅ CSS optimization with Tailwind

## 🔒 Security Best Practices

- Keep dependencies updated: `npm audit`
- Use environment variables for sensitive data
- Never commit `.env` files to version control
- Follow Next.js security best practices

## 📚 Learn More

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **TypeScript**: https://www.typescriptlang.org/docs/

## 💡 Tips for Best Experience

1. **Use a modern browser** (Chrome, Firefox, Safari, Edge)
2. **Enable JavaScript** (required for animations)
3. **Use a mouse with wheel** for best navigation experience
4. **Try keyboard shortcuts**: Arrow keys, Page Up/Down, Home, End

## 🤝 Need Help?

- Check the README.md file
- Review component code for examples
- Contact: info@nextrium.com

## 🎉 You're All Set!

Your modern, futuristic NEXTRIUM website is ready! Enjoy exploring the smooth animations, beautiful design, and innovative sliding navigation system.

**Happy Coding! 🚀**

