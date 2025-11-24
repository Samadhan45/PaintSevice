# 🚀 GitHub + Vercel Deployment Guide

## Step-by-Step Instructions

### Part 1: Push to GitHub (5 minutes)

#### Step 1: Initialize Git Repository
```bash
cd c:\Users\samad\OneDrive\Desktop\jyortirling
git init
```

#### Step 2: Add All Files
```bash
git add .
```

#### Step 3: Create First Commit
```bash
git commit -m "Initial commit - Jyotirling Painters website ready for deployment"
```

#### Step 4: Create GitHub Repository
1. Go to https://github.com
2. Click the **"+"** icon (top right)
3. Click **"New repository"**
4. Repository name: `jyotirling-painters` (or any name you prefer)
5. Description: "Professional painting services website for Pune, Maharashtra"
6. Choose **Public** or **Private**
7. **DO NOT** check "Initialize with README" (we already have one)
8. Click **"Create repository"**

#### Step 5: Connect Local Repository to GitHub
After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/jyotirling-painters.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

---

### Part 2: Deploy to Vercel (3 minutes)

#### Step 1: Go to Vercel
1. Open https://vercel.com in your browser
2. Click **"Sign Up"** (if you don't have an account)
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub

#### Step 2: Import Your Repository
1. Click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find **"jyotirling-painters"** (or whatever you named it)
4. Click **"Import"**

#### Step 3: Configure Project
Vercel will auto-detect it's a Vite project:
- **Framework Preset**: Vite (auto-detected)
- **Root Directory**: `./` (default)
- **Build Command**: `npm run build` (auto-filled)
- **Output Directory**: `dist` (auto-filled)

**Just click "Deploy"** - don't change anything!

#### Step 4: Wait for Deployment
- Vercel will build your site (takes ~1-2 minutes)
- You'll see a progress screen
- When done, you'll see: **"Congratulations! Your project has been deployed"**

#### Step 5: Get Your Live URL
- Vercel gives you a free URL like: `jyotirling-painters.vercel.app`
- Click **"Visit"** to see your live website!
- Share this URL with anyone

---

### Part 3: Add Custom Domain (Optional)

If you have your own domain (like `jyotirlingpainters.com`):

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Add your domain
4. Follow DNS instructions provided by Vercel
5. Wait for DNS propagation (5-60 minutes)

---

## 🎉 You're Live!

Your website is now:
- ✅ Live on the internet
- ✅ Automatically deployed from GitHub
- ✅ Has HTTPS (secure)
- ✅ Has a free Vercel URL
- ✅ Will auto-update when you push to GitHub

---

## 📝 Quick Commands Reference

```bash
# Initialize Git
git init

# Add all files
git add .

# Commit changes
git commit -m "Your message here"

# Add GitHub remote (only once)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git push -u origin main

# For future updates:
git add .
git commit -m "Update message"
git push
```

---

## 🔄 Future Updates

Whenever you make changes:

1. **Make your changes** in the code
2. **Test locally**: `npm run dev`
3. **Commit changes**:
   ```bash
   git add .
   git commit -m "Describe your changes"
   git push
   ```
4. **Vercel auto-deploys** - Your site updates automatically!

---

## ❓ Troubleshooting

### "Git is not recognized"
Install Git: https://git-scm.com/download/win

### "Permission denied (publickey)"
Use HTTPS instead of SSH:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### Build fails on Vercel
Check the build logs in Vercel dashboard for errors.

---

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/doc

---

**Ready to deploy? Start with Part 1!** 🚀
