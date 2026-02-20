# 🚀 Quick Build Guide - Create 'out' Folder

## ⚠️ IMPORTANT: Run these commands on YOUR computer!

The 'out' folder doesn't exist yet because you need to build it first.

---

## 📋 Step-by-Step Instructions

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Windows Key + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Command + Space`
- Type `terminal` and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

---

### Step 2: Navigate to Your Project

```bash
# Go to where you downloaded the project
cd path/to/your/app

# Example on Windows:
# cd C:\Users\YourName\Downloads\app

# Example on Mac/Linux:
# cd ~/Downloads/app
```

---

### Step 3: Install Dependencies (First Time Only)

```bash
yarn install
```

**This will take 2-3 minutes.**

If you don't have yarn installed:
```bash
npm install -g yarn
```

---

### Step 4: Build the Static Site

```bash
yarn build
```

**This creates the 'out' folder!**

You'll see output like:
```
Route (app)                              Size     First Load JS
┌ ○ /                                    5.54 kB         138 kB
├ ○ /about                               195 B          99.4 kB
...
✓ Generating static pages (13/13)
```

---

### Step 5: Verify 'out' Folder Created

```bash
# List files to see 'out' folder
ls -la
# or on Windows:
dir
```

You should see:
```
app/
├── out/              ← THIS IS YOUR WEBSITE!
├── components/
├── app/
├── package.json
└── ...
```

---

### Step 6: Check 'out' Folder Contents

```bash
# On Mac/Linux:
ls -la out/

# On Windows:
dir out
```

You should see:
```
out/
├── index.html
├── about.html
├── search-results.html
├── _next/
└── ... (all your website files)
```

---

## ✅ Success! Now You Can Deploy

The `out` folder contains your complete website as static HTML/CSS/JS files.

### Deploy Options:

**1. Vercel (Easiest):**
```bash
npm install -g vercel
vercel --prod
```

**2. Netlify (Drag & Drop):**
- Go to: https://app.netlify.com/drop
- Drag the `out` folder to the page
- Done!

**3. cPanel/FTP:**
- Open the `out` folder on your computer
- Upload ALL files inside to your web host's `public_html` folder

---

## 🔧 Troubleshooting

### Problem: "yarn: command not found"

**Solution:**
```bash
npm install -g yarn
# Then try again:
yarn build
```

### Problem: "No such file or directory"

**Solution:** Make sure you're in the correct folder
```bash
# Check if package.json exists
ls package.json
# or on Windows:
dir package.json

# If you see "file not found", navigate to correct folder:
cd path/to/app
```

### Problem: Build fails with errors

**Solution 1:** Delete node_modules and rebuild
```bash
rm -rf node_modules
# or on Windows: rmdir /s node_modules
yarn install
yarn build
```

**Solution 2:** Clear Next.js cache
```bash
rm -rf .next
# or on Windows: rmdir /s .next
yarn build
```

---

## 📊 What Gets Created

After running `yarn build`, your `out` folder will contain:

```
out/
├── index.html                    (96 KB)
├── about.html
├── search-results.html
├── faq.html
├── deals.html
├── last-minute-flights.html
├── contact.html
├── privacy-policy.html
├── terms-conditions.html
├── cancellation-policy.html
├── 404.html
├── _next/
│   ├── static/
│   │   ├── css/
│   │   ├── chunks/
│   │   └── media/
│   └── ...
└── ...

Total Size: ~2-5 MB
```

---

## 🎯 Quick Reference

**Install dependencies:**
```bash
yarn install
```

**Build static site:**
```bash
yarn build
```

**Test locally (optional):**
```bash
cd out
npx serve
# Open: http://localhost:3000
```

**Deploy to Vercel:**
```bash
vercel --prod
```

**Deploy to Netlify:**
- Drag `out` folder to https://app.netlify.com/drop

---

## 📝 Summary

1. Open terminal
2. `cd` to your project folder
3. Run `yarn install` (first time only)
4. Run `yarn build` ← **Creates 'out' folder**
5. Upload `out` folder to your web host

**That's it!** 🎉

---

## 💡 Important Notes

- ✅ You need Node.js on your computer to build
- ✅ You DON'T need Node.js on the web server
- ✅ The 'out' folder is pure HTML/CSS/JS
- ✅ Works on ANY web hosting
- ✅ No database needed
- ✅ No backend needed

---

## 🆘 Still Having Issues?

### Check Node.js is installed:
```bash
node --version
# Should show: v18.x.x or higher
```

If not installed:
- Download from: https://nodejs.org
- Install LTS version
- Restart terminal
- Try again

### Need more help?

1. Read: `DEPLOYMENT_INSTRUCTIONS.md` (detailed guide)
2. Check: Next.js export docs
3. Verify: All files are in correct location

---

## ✅ Expected Result

After `yarn build` completes:

```
✓ Generating static pages (13/13)
✓ Finalizing page optimization
✓ Collecting build traces

Route (app)                              Size     First Load JS
┌ ○ /                                    5.54 kB         138 kB
├ ○ /about                               195 B          99.4 kB
└ ○ /search-results                      5.59 kB         116 kB

○  (Static)  prerendered as static content

Done!
```

**The 'out' folder is created in your project root!**

Now you can deploy it anywhere! 🚀
