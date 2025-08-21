# Jadoo Travel Website

A beautiful, interactive travel website built with React, TypeScript, Tailwind CSS v4, and Vite.

## 🌟 Features

- **Modern Design**: Beautiful, responsive UI with smooth animations
- **Interactive Elements**: Clickable destinations, booking steps, and navigation
- **Responsive**: Mobile-first design that works on all devices  
- **Fast Performance**: Built with Vite for lightning-fast development and builds
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS v4**: Latest utility-first CSS framework

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd jadoo-travel-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
├── src/
│   ├── components/         # Reusable UI components
│   ├── assets/            # Images and static assets
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles
├── public/                # Public assets
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts**
   ```json
   "deploy": "gh-pages -d dist"
   ```

3. **Deploy**
   ```bash
   npm run build
   npm run deploy
   ```

## 🎨 Customization

- **Colors**: Update color scheme in `src/index.css`
- **Content**: Modify content in `src/App.tsx`
- **Images**: Replace placeholder images in `src/assets/`
- **Styling**: Customize with Tailwind classes

## 📝 License

This project is open source and available under the [MIT License](LICENSE).