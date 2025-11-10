# ✂️ Retro Cuts AI - 1980s Barber Shop

AI-powered hairstyle recommendation app with a retro 1980s aesthetic.

## 🚀 Deployment on Vercel

### Prerequisites
- Vercel account
- Google Gemini API key

### Steps

1. **Set up environment variables in Vercel:**
   - Go to your Vercel project settings
   - Add environment variable: `GEMINI_API_KEY` with your API key

2. **Deploy:**
   ```bash
   vercel
   ```

3. **For production:**
   ```bash
   vercel --prod
   ```

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Run locally:**
   ```bash
   npm start
   ```

4. **Open browser:**
   ```
   http://localhost:9000
   ```

## 📁 Project Structure

- `index.js` - Express server with Gemini AI integration
- `hair-salon.html` - Frontend with 1980s retro styling
- `vercel.json` - Vercel deployment configuration
- `saloon.jpg` - Background image
- `scissor.png` - Custom cursor
- `gentlemen.png` - Favicon

## 🎨 Features

- AI-powered face shape analysis
- Personalized hairstyle recommendations
- Real-time hairstyle generation
- Chat with AI stylist
- Retro 1980s barber shop theme

## 🔑 Environment Variables

- `GEMINI_API_KEY` - Your Google Gemini API key (required)
- `PORT` - Server port (default: 9000)

## 📝 Notes

- Images are temporarily stored in `/tmp/uploads/` on Vercel
- The app uses Google's Gemini 2.5 Flash Image model
- Maximum upload size: 10MB
