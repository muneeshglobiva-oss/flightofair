# 🚀 FLIGHTOFAIR - Complete Deployment Guide

## ✅ **YES! You Can Deploy WITHOUT Node.js on the Server**

Your site will be **pure HTML, CSS, and JavaScript** after building. No server-side code needed!

---

## 🎯 **Quick Start - Build Static Files**

### Prerequisites (One-time setup on your computer)
- Node.js installed locally (only for building)
- Terminal/Command Prompt access

### Build Steps:

```bash
# 1. Navigate to project folder
cd /app

# 2. Install dependencies (if not already done)
yarn install

# 3. Build the static site
yarn build

# This creates an 'out' folder with all your static files
```

**Output:** The `out` folder contains your complete website as static files!

---

## 🌐 **Deployment Options (Choose ONE)**

---

## **Option 1: Vercel (EASIEST - 1 Click Deploy)**

### Why Vercel?
- ✅ FREE hosting
- ✅ Automatic SSL (HTTPS)
- ✅ Custom domain support
- ✅ Automatic deployments
- ✅ Made by Next.js creators
- ✅ Zero configuration

### Steps:

#### A. Using Vercel Website (No Terminal Needed)

1. **Create Account:**
   - Go to https://vercel.com
   - Sign up with GitHub, GitLab, or Email

2. **Upload Your Code:**
   - Click "Add New Project"
   - Select "Import Git Repository" OR "Upload"
   - If uploading: Zip your `/app` folder and upload

3. **Configure:**
   - Project Name: `flightofair`
   - Framework: Detected automatically (Next.js)
   - Click "Deploy"

4. **Done!**
   - Your site will be live at: `flightofair.vercel.app`
   - Add custom domain: `www.flightofair.com`

#### B. Using Vercel CLI (Terminal)

```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Login
vercel login

# Deploy
cd /app
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? flightofair
# - Directory? ./
# - Deploy? Yes

# Your site is now live!
```

**Custom Domain:**
```bash
vercel domains add www.flightofair.com
```

---

## **Option 2: Netlify (Also Easy & Free)**

### Why Netlify?
- ✅ FREE hosting
- ✅ Drag & drop deployment
- ✅ Automatic SSL
- ✅ Form handling
- ✅ Custom domains

### Steps:

#### A. Drag & Drop (Easiest)

1. **Build Your Site:**
   ```bash
   cd /app
   yarn build
   ```

2. **Go to Netlify:**
   - Visit https://app.netlify.com/drop
   - Drag the `out` folder onto the page
   - Done! Your site is live

3. **Custom Domain:**
   - Click "Domain Settings"
   - Add custom domain: `www.flightofair.com`

#### B. Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build & Deploy
cd /app
yarn build
netlify deploy --prod --dir=out

# Your site is live!
```

---

## **Option 3: cPanel / Shared Hosting (Traditional)**

### Works with: GoDaddy, Bluehost, HostGator, Namecheap, etc.

### Steps:

1. **Build Your Site Locally:**
   ```bash
   cd /app
   yarn build
   ```

2. **Upload via FTP or File Manager:**
   - Open your cPanel
   - Go to File Manager
   - Navigate to `public_html` folder
   - Upload ALL contents from the `out` folder
   - Your files should be directly in `public_html`:
     ```
     public_html/
     ├── index.html
     ├── about.html
     ├── _next/
     ├── assets/
     └── ...
     ```

3. **Configure Domain:**
   - Point your domain to your hosting
   - Your site will be live at `www.flightofair.com`

4. **Important: Add .htaccess file**
   Create `public_html/.htaccess`:
   ```apache
   RewriteEngine On
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule ^(.*)$ /$1.html [L]
   
   # Force HTTPS
   RewriteCond %{HTTPS} off
   RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   ```

---

## **Option 4: GitHub Pages (FREE)**

### Steps:

1. **Create GitHub Repository:**
   ```bash
   cd /app
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub:**
   ```bash
   # Create repo on github.com first
   git remote add origin https://github.com/yourusername/flightofair.git
   git branch -M main
   git push -u origin main
   ```

3. **Build and Deploy:**
   ```bash
   yarn build
   
   # Install gh-pages
   yarn add -D gh-pages
   
   # Deploy
   npx gh-pages -d out
   ```

4. **Enable GitHub Pages:**
   - Go to repo Settings
   - Pages section
   - Source: gh-pages branch
   - Your site: `yourusername.github.io/flightofair`

5. **Custom Domain:**
   - Add CNAME file to `out` folder with: `www.flightofair.com`
   - Configure DNS at your domain registrar

---

## **Option 5: AWS S3 + CloudFront (Scalable)**

### Why AWS?
- ✅ Highly scalable
- ✅ Very fast (CDN)
- ✅ Pay-as-you-go (usually < $1/month)

### Steps:

1. **Build Site:**
   ```bash
   cd /app
   yarn build
   ```

2. **Create S3 Bucket:**
   - Go to AWS Console → S3
   - Create bucket: `www.flightofair.com`
   - Enable static website hosting
   - Make bucket public

3. **Upload Files:**
   ```bash
   # Install AWS CLI
   # Then upload
   aws s3 sync out/ s3://www.flightofair.com --delete
   ```

4. **Create CloudFront Distribution:**
   - Go to CloudFront
   - Create distribution
   - Origin: Your S3 bucket
   - Add custom domain
   - Request SSL certificate

5. **Configure DNS:**
   - Point your domain to CloudFront URL

---

## **Option 6: Firebase Hosting (Google)**

### Steps:

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Build & Deploy:**
   ```bash
   cd /app
   yarn build
   
   firebase login
   firebase init hosting
   # Select 'out' as public directory
   
   firebase deploy
   ```

3. **Your site is live!**
   - Free SSL
   - Custom domain support
   - Free hosting

---

## **Option 7: Cloudflare Pages (Fast & Free)**

### Steps:

1. **Build Site:**
   ```bash
   cd /app
   yarn build
   ```

2. **Deploy:**
   - Go to https://pages.cloudflare.com
   - Click "Create a project"
   - Connect Git or drag `out` folder
   - Deploy!

3. **Benefits:**
   - Global CDN
   - Free SSL
   - Unlimited bandwidth
   - Custom domains

---

## 📋 **Quick Comparison Table**

| Platform | Cost | Ease | Speed | SSL | Custom Domain |
|----------|------|------|-------|-----|---------------|
| **Vercel** | FREE | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ | ✅ | ✅ |
| **Netlify** | FREE | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ | ✅ | ✅ |
| **cPanel** | $5-20/mo | ⭐⭐⭐ | ⚡⚡ | ✅ | ✅ |
| **GitHub Pages** | FREE | ⭐⭐⭐ | ⚡⚡ | ✅ | ✅ |
| **AWS S3** | ~$1/mo | ⭐⭐ | ⚡⚡⚡ | ✅ | ✅ |
| **Firebase** | FREE | ⭐⭐⭐⭐ | ⚡⚡⚡ | ✅ | ✅ |
| **Cloudflare** | FREE | ⭐⭐⭐⭐ | ⚡⚡⚡ | ✅ | ✅ |

---

## 🎯 **My Recommendation**

### For Beginners:
**Use Vercel** - It's the easiest and made by Next.js creators.

### For Traditional Hosting:
**Use cPanel** - Works with any shared hosting provider.

### For Maximum Speed:
**Use Cloudflare Pages** - Global CDN with unlimited bandwidth.

---

## 📝 **Detailed: cPanel Deployment (Most Common)**

Since many people have shared hosting, here's a detailed guide:

### Step 1: Build on Your Computer

```bash
# Open terminal/command prompt
cd path/to/your/app

# Install dependencies (if needed)
yarn install

# Build static files
yarn build

# Your site is now in the 'out' folder!
```

### Step 2: Download the 'out' Folder

- Open the `out` folder on your computer
- You'll see files like:
  ```
  out/
  ├── index.html
  ├── about.html
  ├── search-results.html
  ├── _next/
  │   ├── static/
  │   └── ...
  ├── favicon.ico
  └── ...
  ```

### Step 3: Upload to cPanel

#### Option A: File Manager (Easier)

1. **Login to cPanel:**
   - Go to `yourdomain.com/cpanel`
   - Enter username & password

2. **Open File Manager:**
   - Click "File Manager" icon
   - Navigate to `public_html` folder

3. **Delete Old Files (if any):**
   - Select all files in `public_html`
   - Click "Delete"

4. **Upload New Files:**
   - Click "Upload" button
   - Select ALL files from your `out` folder
   - Upload (may take 5-10 minutes)

5. **Move Files to Root:**
   - All files should be directly in `public_html`, not in a subfolder
   - If they're in `public_html/out/`, move them up one level

#### Option B: FTP (More Control)

1. **Get FTP Credentials:**
   - In cPanel, go to "FTP Accounts"
   - Create FTP account or use main account
   - Note: hostname, username, password

2. **Use FTP Client:**
   - Download FileZilla (free): https://filezilla-project.org
   - Connect using your FTP credentials
   - Navigate to `public_html` on server (right side)
   - Navigate to `out` folder on computer (left side)
   - Select all files in `out` folder
   - Drag to `public_html` on right side
   - Wait for upload to complete

### Step 4: Test Your Site

- Visit `www.flightofair.com`
- Test all pages
- Test modals
- Test phone click-to-call

### Step 5: Add .htaccess for Clean URLs

Create file: `public_html/.htaccess`

```apache
# Enable Rewrite Engine
RewriteEngine On

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove .html extension
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^([^\.]+)$ $1.html [NC,L]

# Custom Error Pages
ErrorDocument 404 /404.html
ErrorDocument 500 /500.html
```

---

## 🔧 **Troubleshooting**

### Issue: Pages show 404 error

**Solution:** Add `.htaccess` file (see above)

### Issue: Images not loading

**Solution:** Check file paths are correct. Images should be in `_next/static/` folder.

### Issue: Styles not working

**Solution:** Make sure `_next` folder is uploaded completely.

### Issue: Modal not appearing

**Solution:** Check browser console for errors. Make sure all JS files uploaded.

---

## 🌍 **Custom Domain Setup**

### If you bought domain from GoDaddy, Namecheap, etc:

1. **Login to domain registrar**

2. **Update DNS Settings:**
   
   **For Vercel/Netlify:**
   - Add A Record: `@` → `76.76.21.21` (Vercel) or Netlify IP
   - Add CNAME: `www` → `your-site.vercel.app`

   **For cPanel:**
   - Add A Record: `@` → Your server IP
   - Add CNAME: `www` → Your server domain

3. **Wait 24-48 hours** for DNS propagation

4. **Verify:**
   ```bash
   # Check DNS propagation
   https://dnschecker.org
   ```

---

## 📊 **File Structure After Build**

```
out/
├── index.html                          # Homepage
├── about.html                          # About page
├── faq.html                           # FAQ page
├── deals.html                         # Deals page
├── last-minute-flights.html           # Last minute
├── contact.html                       # Contact
├── search-results.html                # Search results
├── privacy-policy.html                # Privacy
├── terms-conditions.html              # Terms
├── cancellation-policy.html           # Cancellation
├── 404.html                           # Error page
├── _next/
│   ├── static/
│   │   ├── css/
│   │   ├── chunks/
│   │   └── media/
│   └── ...
├── favicon.ico
└── ...
```

**Total Size:** ~2-5 MB (very small!)

---

## ✅ **Pre-Deployment Checklist**

Before deploying, verify:

- [ ] Phone number is correct (+18667546094)
- [ ] All pages load without errors
- [ ] Welcome modal appears on homepage
- [ ] Search loader works
- [ ] Call modal opens on "Book Now"
- [ ] All links in footer work
- [ ] Mobile responsive (test on phone)
- [ ] Images load correctly
- [ ] No console errors

---

## 🚀 **Go Live Command (All Platforms)**

### Build Command:
```bash
cd /app
yarn build
```

### The `out` folder is your complete website!

Upload it anywhere:
- ✅ Vercel: `vercel deploy --prod`
- ✅ Netlify: Drag `out` folder to netlify.com/drop
- ✅ cPanel: Upload `out` contents to `public_html`
- ✅ GitHub: `npx gh-pages -d out`
- ✅ AWS: `aws s3 sync out/ s3://bucket-name`

---

## 💡 **Key Points**

1. **You need Node.js ONLY for building** (one time on your computer)
2. **The server doesn't need Node.js** - it's pure HTML/CSS/JS
3. **Build once, deploy anywhere** - works on any web server
4. **No database needed** - everything runs in the browser
5. **Free hosting available** - Vercel, Netlify, GitHub Pages
6. **Custom domain supported** - www.flightofair.com

---

## 📞 **Need Help?**

If you get stuck:
1. Check browser console for errors (F12)
2. Verify all files uploaded correctly
3. Check .htaccess file is present
4. Test on different browser
5. Clear browser cache

---

## 🎉 **You're Ready to Deploy!**

**Recommended Path:**
1. Build: `yarn build`
2. Test locally: Check the `out` folder
3. Deploy to Vercel: `vercel deploy --prod`
4. Add custom domain: `www.flightofair.com`
5. Done! 🚀

**Your site will be live in under 5 minutes!**

---

**Questions? Check the deployment platform's documentation or contact their support.**
