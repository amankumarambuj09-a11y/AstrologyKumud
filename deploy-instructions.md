# Deploy Astro Kumud Website to Netlify

## Method 1: Drag & Drop (Easiest)

### Step 1: Prepare Files
1. Make sure your image `astro-kumud.jpg` is in the `public/images/` folder
2. Build the CSS: Run `npm run build:css` in terminal
3. Create a ZIP file of the entire project folder

### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with GitHub, GitLab, or email
3. Click "Add new site" → "Deploy manually"
4. Drag your project folder (or ZIP file) to the deploy area
5. Wait for deployment to complete

### Step 3: Configure Environment Variables
1. Go to Site settings → Environment variables
2. Add these variables:
   - `GMAIL_USER` = `kumudmmaarik@gmail.com`
   - `GMAIL_PASS` = `your-gmail-app-password`

## Method 2: GitHub Integration (Recommended)

### Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com) and create new repository
2. Name it `astro-kumud-website`
3. Make it public or private

### Step 2: Upload Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit - Astro Kumud website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/astro-kumud-website.git
git push -u origin main
```

### Step 3: Connect to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize
4. Select your `astro-kumud-website` repository
5. Configure build settings:
   - Build command: `npm run netlify-build`
   - Publish directory: `public`
6. Click "Deploy site"

### Step 4: Configure Environment Variables
1. Go to Site settings → Environment variables
2. Add:
   - `GMAIL_USER` = `kumudmmaarik@gmail.com`
   - `GMAIL_PASS` = `your-gmail-app-password`

## Method 3: Netlify CLI (Advanced)

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Login and Deploy
```bash
netlify login
netlify init
netlify deploy --prod
```

## Important Notes:

### Gmail App Password Setup:
1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Generate App Password for "Mail"
4. Use this password in `GMAIL_PASS` environment variable

### Custom Domain (Optional):
1. In Netlify dashboard → Domain settings
2. Add custom domain
3. Update DNS records as instructed

### SSL Certificate:
- Netlify provides free SSL automatically
- Your site will be available at `https://your-site-name.netlify.app`

## Features That Will Work:
✅ Static website (HTML, CSS, JS)
✅ Contact forms via Netlify Functions
✅ WhatsApp integration
✅ YouTube links
✅ Gmail compose links
✅ Responsive design
✅ Admin dashboard (static)

## Features That Need Server:
❌ Real-time appointment management
❌ Database storage
❌ Payment processing (needs backend)

## Post-Deployment Checklist:
1. ✅ Test appointment form
2. ✅ Test WhatsApp links
3. ✅ Test email links
4. ✅ Test YouTube links
5. ✅ Test responsive design
6. ✅ Add your actual photo
7. ✅ Update contact information if needed

Your website will be live at: `https://your-site-name.netlify.app`