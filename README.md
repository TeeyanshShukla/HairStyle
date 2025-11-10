# ✂️ Retro Cuts AI - 1980s Barber Shop

<div align="center">

![Retro Cuts AI](https://img.shields.io/badge/AI-Powered-ff6b6b?style=for-the-badge)
![1980s Theme](https://img.shields.io/badge/Theme-1980s-4ecdc4?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live-ffd93d?style=for-the-badge)

**🌐 Live Demo:** [https://hair-style-ruby.vercel.app/](https://hair-style-ruby.vercel.app/)

*Step back to the 1980s and discover your perfect hairstyle with AI!*

</div>

---

## 🎨 About

**Retro Cuts AI** is an AI-powered hairstyle recommendation app that combines cutting-edge technology with classic 1980s barber shop aesthetics. Upload your photo and get personalized hairstyle suggestions based on your face shape, complete with AI-generated previews!

### ✨ Key Features

- 🤖 **AI Face Analysis** - Detects your face shape (oval, round, square, heart)
- ✂️ **Smart Recommendations** - Suggests 2 hairstyles tailored to your features
- 🎨 **AI-Generated Previews** - See yourself with each recommended style
- 💬 **AI Stylist Chat** - Ask questions about hair care, styling tips, and trends
- 💈 **Retro Vibes** - Immersive 1980s barber shop theme with custom cursor and animations

---

## 🚀 Live Application

**Try it now:** [https://hair-style-ruby.vercel.app/](https://hair-style-ruby.vercel.app/)

### How to Use

1. **Upload Your Photo** - Click or drag & drop a clear front-facing photo
2. **Analyze** - Click "Analyze My Face" and wait for AI magic
3. **View Results** - See your face analysis and 2 personalized hairstyle recommendations
4. **Chat** - Ask the AI stylist any hair-related questions

---

## 🛠️ Technology Stack

- **Backend:** Node.js + Express
- **AI Model:** Google Gemini 2.5 Flash Image
- **Frontend:** Vanilla HTML/CSS/JavaScript
- **Deployment:** Vercel (Serverless)
- **File Upload:** Multer
- **Styling:** Custom 1980s retro theme with animations

---

## 💻 Local Development

### Prerequisites

- Node.js (v18 or higher)
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd Hair
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and add your API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the app:**
   ```bash
   npm start
   ```

5. **Open in browser:**
   ```
   http://localhost:9000
   ```

---

## 🚢 Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Add environment variable in Vercel dashboard:**
   - Go to Settings → Environment Variables
   - Add: `GEMINI_API_KEY` = `your_api_key_here`

4. **Redeploy:**
   ```bash
   vercel --prod
   ```

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 📁 Project Structure

```
Hair/
├── index.js              # Express server + API endpoints
├── hair-salon.html       # Frontend UI
├── vercel.json          # Vercel configuration
├── package.json         # Dependencies
├── .env.example         # Environment variables template
├── saloon.jpg           # Background image
├── scissor.png          # Custom cursor
├── gentlemen.png        # Favicon
└── README.md            # This file
```

---

## 🎯 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serves the main HTML page |
| `/analyze-hair` | POST | Analyzes face and generates hairstyle recommendations |
| `/chat` | POST | Chat with AI stylist |
| `/styles` | GET | Returns available hairstyle catalog |

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Your Google Gemini API key |
| `PORT` | ❌ No | Server port (default: 9000) |

---

## 🎨 Features in Detail

### Face Shape Analysis
The AI analyzes your photo to determine your face shape:
- **Oval** - Balanced proportions, versatile
- **Round** - Soft curves, fuller cheeks
- **Square** - Strong jawline, angular features
- **Heart** - Wider forehead, narrower chin

### Personalized Recommendations
Based on your face shape, the AI suggests hairstyles that:
- Complement your facial features
- Balance your proportions
- Suit your natural style

### AI-Generated Previews
See yourself with each recommended hairstyle using Gemini's image generation capabilities.

---

## 📝 Notes

- Maximum upload size: **10MB**
- Supported formats: **JPG, PNG, GIF, WebP**
- Images are temporarily stored and automatically deleted
- Best results with clear, front-facing photos
- Processing time: ~10-30 seconds per analysis

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Acknowledgments

- **Google Gemini AI** - For the powerful image generation and analysis
- **1980s Barber Culture** - For the aesthetic inspiration
- **Vercel** - For seamless deployment

---

<div align="center">

**Made with ✂️ and 💈 by Teeyansh**

[Live Demo](https://hair-style-ruby.vercel.app/) • [Report Bug](https://github.com/yourusername/Hair/issues) • [Request Feature](https://github.com/yourusername/Hair/issues)

</div>
