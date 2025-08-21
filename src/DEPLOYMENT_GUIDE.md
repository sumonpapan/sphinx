# 🚀 Git Repository & Deployment Guide

Follow these steps to create a Git repository and deploy your Jadoo travel website.

## 📋 Prerequisites

- [Git](https://git-scm.com/) installed on your computer
- [Node.js](https://nodejs.org/) version 18 or higher
- A GitHub account (free)

## 🛠️ Step 1: Clean Up Project Structure

Your project currently has both Figma Make files and standard React files. Let's clean it up:

1. **Keep only the `src/` directory structure**:
   ```bash
   # Remove Figma-specific files (keep the src/ versions)
   rm -rf imports/
   rm -rf components/figma/
   rm App.tsx
   rm -rf styles/
   ```

2. **Your final structure should look like**:
   ```
   ├── src/
   │   ├── components/ui/
   │   ├── App.tsx
   │   ├── main.tsx
   │   └── index.css
   ├── public/
   ├── package.json
   ├── vite.config.ts
   ├── tailwind.config.js
   └── README.md
   ```

## 🔧 Step 2: Set Up the Project

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Test the build**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:5173` to make sure everything works.

3. **Build for production**:
   ```bash
   npm run build
   ```

## 📝 Step 3: Create Git Repository

1. **Initialize Git repository**:
   ```bash
   git init
   ```

2. **Add all files**:
   ```bash
   git add .
   ```

3. **Make initial commit**:
   ```bash
   git commit -m "Initial commit: Jadoo travel website"
   ```

## 🌐 Step 4: Create GitHub Repository

1. **Go to GitHub**:
   - Visit [github.com](https://github.com)
   - Click "New repository" (green button)

2. **Repository settings**:
   - Repository name: `jadoo-travel-website`
   - Description: `Interactive travel website built with React and Tailwind CSS`
   - Make it Public
   - Don't initialize with README (we already have one)

3. **Connect local repository to GitHub**:
   ```bash
   # Replace YOUR_USERNAME with your GitHub username
   git remote add origin https://github.com/YOUR_USERNAME/jadoo-travel-website.git
   git branch -M main
   git push -u origin main
   ```

## 🚀 Step 5: Deploy to Vercel (Recommended)

**Option A: Deploy via GitHub (Easiest)**

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New Project"**
4. **Import your repository**:
   - Select `jadoo-travel-website`
   - Framework Preset: `Vite`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Click "Deploy"**

Your site will be live at `https://your-project-name.vercel.app`

**Option B: Deploy via CLI**

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

## 🌟 Alternative Deployment Options

### Deploy to Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Go to [netlify.com](https://netlify.com)**
3. **Drag and drop** the `dist` folder to Netlify
4. **Or connect GitHub** for automatic deployments

### Deploy to GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts**:
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Set base path in vite.config.ts**:
   ```typescript
   export default defineConfig({
     base: '/jadoo-travel-website/',
     // ... rest of config
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

## 🔄 Making Updates

After making changes to your code:

1. **Test locally**:
   ```bash
   npm run dev
   ```

2. **Commit changes**:
   ```bash
   git add .
   git commit -m "Update: description of changes"
   git push
   ```

3. **Automatic deployment**: If connected to Vercel/Netlify via GitHub, your site will update automatically!

## 🎯 Next Steps

- **Custom Domain**: Add your own domain in your hosting service
- **Analytics**: Add Google Analytics or similar
- **SEO**: Add meta tags and structured data
- **Performance**: Optimize images and add lazy loading
- **Backend**: Consider adding a backend with Supabase for real functionality

## 🆘 Troubleshooting

**Build fails?**
- Check Node.js version: `node --version` (should be 18+)
- Clear cache: `rm -rf node_modules package-lock.json && npm install`

**Site not updating?**
- Check build logs in your hosting service
- Make sure you pushed to the correct branch (usually `main`)

**Images not loading?**
- Unsplash images should work, but consider hosting your own images

## 📞 Need Help?

- Check the hosting service documentation
- GitHub Issues for this repository
- Community forums for React/Vite

Congratulations! Your travel website is now live! 🎉