# 🚀 Vercel Deployment Guide

## Quick Deploy

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Add Environment Variable:**
   - Go to your Vercel dashboard
   - Select your project
   - Go to Settings → Environment Variables
   - Add: `GEMINI_API_KEY` = `your_api_key_here`
   - Redeploy: `vercel --prod`

## Important Notes

✅ **What's Fixed:**
- Changed API URLs from `http://localhost:9000` to relative URLs (`/analyze-hair`, `/chat`)
- Added `vercel.json` configuration
- Updated multer to use `/tmp/uploads/` for serverless
- Added proper export for Vercel

✅ **Environment Variables Needed:**
- `GEMINI_API_KEY` - Your Google Gemini API key

✅ **Files Included:**
- `vercel.json` - Vercel configuration
- `.vercelignore` - Files to ignore during deployment
- Updated `index.js` - Serverless-ready
- Updated `hair-salon.html` - Uses relative API URLs

## Troubleshooting

### Issue: "Cannot find module"
**Solution:** Make sure all dependencies are in `package.json` and run `npm install`

### Issue: "API not responding"
**Solution:** Check that `GEMINI_API_KEY` is set in Vercel environment variables

### Issue: "File upload fails"
**Solution:** Vercel has a 4.5MB body size limit. Images are handled in memory.

### Issue: "Function timeout"
**Solution:** Gemini API calls might take time. Vercel free tier has 10s timeout.

## Testing Locally After Changes

```bash
npm start
```

Then open: `http://localhost:9000`

## Deploy to Production

```bash
vercel --prod
```

Your app will be live at: `https://your-project.vercel.app`
