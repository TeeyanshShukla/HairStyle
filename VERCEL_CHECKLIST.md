# ✅ Vercel Deployment Checklist

## Before Deploying

- [ ] Install Vercel CLI: `npm i -g vercel`
- [ ] Have your Gemini API key ready
- [ ] Test locally: `npm start`
- [ ] Commit all changes to git

## Deploy Steps

1. [ ] Run `vercel` in your project directory
2. [ ] Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? (select your account)
   - Link to existing project? **N** (first time) or **Y** (updating)
   - Project name? (accept default or choose)
   - Directory? **./** (press enter)
   - Override settings? **N**

3. [ ] Go to Vercel dashboard: https://vercel.com/dashboard
4. [ ] Click on your project
5. [ ] Go to **Settings** → **Environment Variables**
6. [ ] Add variable:
   - Name: `GEMINI_API_KEY`
   - Value: (paste your API key)
   - Environment: Production, Preview, Development (check all)
7. [ ] Click **Save**

8. [ ] Redeploy with environment variable:
   ```bash
   vercel --prod
   ```

## After Deployment

- [ ] Visit your live URL (shown in terminal)
- [ ] Test image upload
- [ ] Test chat feature
- [ ] Check browser console for errors

## Common Issues

### ❌ "Module not found"
```bash
npm install
vercel --prod
```

### ❌ "API key not found"
- Check environment variables in Vercel dashboard
- Make sure you redeployed after adding the key

### ❌ "CORS errors"
- Should be fixed (we're using relative URLs now)

### ❌ "Images not uploading"
- Check file size (max 10MB)
- Check browser console for errors

## Your Deployment URLs

After deployment, you'll get:
- **Preview:** `https://your-project-hash.vercel.app`
- **Production:** `https://your-project.vercel.app`

## Need Help?

Check the logs:
```bash
vercel logs
```

Or visit: https://vercel.com/docs
