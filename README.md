# PlayStation 4 Landing Page

A modern, responsive landing page for the PlayStation 4 console built with Next.js. This project showcases the PS4 console, featured games, key features, and community information with a beautiful, user-friendly interface.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38bdf8?logo=tailwind-css)

## ✨ Features

- **Modern Design**: Clean, contemporary UI with smooth animations and hover effects
- **Responsive Layout**: Fully responsive design that works seamlessly on desktop, tablet, and mobile devices
- **Game Showcase**: Displays featured games including God of War Ragnarök, Elden Ring, Cyberpunk 2077, and Spider-Man: Miles Morales
- **Interactive Components**: 
  - Smooth scrolling navigation
  - Mobile-friendly hamburger menu
  - Hero section with call-to-action buttons
  - Feature cards highlighting PS4 capabilities
  - Community statistics section
- **Performance Optimized**: Built with Next.js for optimal performance and SEO
- **Component Library**: Built with shadcn/ui components for consistent, accessible UI elements

## 🚀 Tech Stack

- **Framework**: [Next.js 16.0](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4.1](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (built on Radix UI)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)
- **Fonts**: Geist and Geist Mono (Google Fonts)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://node.js.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/) (package manager)

## 🛠️ Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "ps4 site web"
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
# or
pnpm build
pnpm start
```

## 📁 Project Structure

```
ps4-site-web/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── community.tsx        # Community section
│   ├── features.tsx         # Features showcase
│   ├── footer.tsx           # Footer component
│   ├── games.tsx            # Games grid
│   ├── header.tsx           # Navigation header
│   └── hero.tsx             # Hero section
├── hooks/                   # Custom React hooks
├── lib/
│   └── utils.ts            # Utility functions
├── public/                  # Static assets (images)
├── styles/
│   └── globals.css         # Additional styles
├── components.json          # shadcn/ui configuration
├── next.config.mjs         # Next.js configuration
├── package.json            # Dependencies
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Key Sections

- **Hero Section**: Eye-catching introduction with console image and call-to-action buttons
- **Features Section**: Highlights key PS4 features (4K Gaming, Ultra-Fast SSD, Online Multiplayer, Exclusive Titles)
- **Games Section**: Grid display of featured games with hover effects
- **Community Section**: Statistics and information about the PlayStation community
- **Footer**: Links, social media, and additional information

## 🧩 Components Overview

- **Header**: Fixed navigation bar with responsive mobile menu
- **Hero**: Main banner section with product image and CTAs
- **Features**: Four feature cards with icons and descriptions
- **Games**: Responsive grid showcasing featured game titles
- **Community**: Statistics cards and community information
- **Footer**: Multi-column footer with links and social icons

## 🎯 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Your site will be deployed and live!

The project includes Vercel Analytics integration for monitoring and performance insights.

## 🎨 Customization

### Styling

The project uses Tailwind CSS with CSS variables for theming. You can customize colors and styles in:
- `app/globals.css` - Global styles and CSS variables
- Tailwind config (if using a custom configuration)

### Content

Update the content by editing the respective component files:
- Game listings: `components/games.tsx`
- Features: `components/features.tsx`
- Community stats: `components/community.tsx`

### Images

Replace images in the `public/` directory:
- Console image: `playstation-4-console-white-background.jpg`
- Game covers: Individual game cover images

## 📝 Notes

- The project uses Next.js 16 with the App Router
- TypeScript strict mode is enabled
- Images are configured for unoptimized mode (can be optimized for production)
- Build errors are ignored in TypeScript configuration (consider removing in production)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and not licensed for public use.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

Made with ❤️ for PlayStation enthusiasts
