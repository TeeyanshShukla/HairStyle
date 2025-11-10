import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import multer from "multer";
import * as fs from "node:fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static files (images, etc.)
app.use(express.static('.', {
    setHeaders: (res, filePath) => {
        if (filePath.endsWith('.png')) {
            res.setHeader('Content-Type', 'image/png');
        } else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) {
            res.setHeader('Content-Type', 'image/jpeg');
        }
    }
}));

dotenv.config();

const ai = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});

// Configure multer for file uploads (use /tmp for serverless)
const upload = multer({
    dest: '/tmp/uploads/',
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Helper function to get image mime type
function getImageMimeType(imagePath) {
    const ext = path.extname(imagePath).toLowerCase();
    const mimeTypes = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.gif': 'image/gif',
        '.webp': 'image/webp'
    };
    return mimeTypes[ext] || 'image/jpeg';
}

// Style library with face-shape awareness
const STYLE_LIBRARY = {
    oval: [
        { name: "Shoulder-Length Lob", desc: "Classic lob with subtle layers, chocolate brown with natural shine", difficulty: "Easy", maintenance: "Low" },
        { name: "Textured Pixie", desc: "Short pixie cut with soft layers and texture, dark brown", difficulty: "Medium", maintenance: "Medium" },
        { name: "Long Layers", desc: "Long flowing layers with face-framing pieces, warm caramel highlights", difficulty: "Easy", maintenance: "Low" },
        { name: "Classic Bob", desc: "Sleek bob with middle part, glossy black with blunt ends", difficulty: "Easy", maintenance: "Medium" }
    ],
    round: [
        { name: "Wolf Cut", desc: "Trendy wolf cut with messy layers and volume on top, dark ash brown", difficulty: "Medium", maintenance: "Medium" },
        { name: "Long Layers with Height", desc: "Long layers with face-framing and added height at crown, warm brown", difficulty: "Easy", maintenance: "Low" },
        { name: "Textured Quiff", desc: "Short textured fade with slight quiff for height, natural black", difficulty: "Hard", maintenance: "High" },
        { name: "Side-Swept Bangs", desc: "Medium length with dramatic side-swept bangs, adds angles", difficulty: "Medium", maintenance: "Medium" }
    ],
    square: [
        { name: "Curtain Bangs Lob", desc: "Shoulder-length lob with soft curtain bangs, chocolate brown", difficulty: "Medium", maintenance: "Medium" },
        { name: "Soft Waves", desc: "Medium-length soft waves with side part, warm honey highlights", difficulty: "Easy", maintenance: "Low" },
        { name: "Layered Bob", desc: "Chin-length layered bob with texture, softens jawline", difficulty: "Medium", maintenance: "Medium" },
        { name: "Long Flowing Layers", desc: "Long hair with soft layers throughout, caramel balayage", difficulty: "Easy", maintenance: "Low" }
    ],
    heart: [
        { name: "Wispy Bangs", desc: "Medium length with wispy, textured bangs, balances forehead", difficulty: "Medium", maintenance: "Medium" },
        { name: "Chin-Length Bob", desc: "Textured chin-length bob, adds width at jawline", difficulty: "Medium", maintenance: "Medium" },
        { name: "Medium Waves", desc: "Shoulder-length with soft waves and volume at ends", difficulty: "Easy", maintenance: "Low" },
        { name: "Layered Shag", desc: "Shaggy layers with movement, dark brown with dimension", difficulty: "Medium", maintenance: "Medium" }
    ],
    default: [
        { name: "Versatile Lob", desc: "Shoulder-length lob with subtle layers, works for most face shapes", difficulty: "Easy", maintenance: "Low" },
        { name: "Soft Layers", desc: "Medium-length with soft, face-framing layers", difficulty: "Easy", maintenance: "Low" },
        { name: "Classic Bob", desc: "Timeless bob with clean lines and subtle texture", difficulty: "Easy", maintenance: "Medium" },
        { name: "Natural Waves", desc: "Effortless waves with natural movement and shine", difficulty: "Easy", maintenance: "Low" }
    ]
};

// Identity-preserving prompt prefix
const IDENTITY_LOCK = "CRITICAL: Preserve the person's exact identity, facial features, skin tone, eye shape, nose, mouth, and background. Only edit the hair. Use photorealistic hair texture with natural shine and realistic hairline. Keep ears visible and natural. Professional salon-quality result.";

// Helper to explain why a style suits a face shape
function getWhyItSuits(faceShape, styleName) {
    const explanations = {
        oval: "Your oval face shape is versatile and balanced, allowing you to pull off most styles beautifully. This look complements your natural proportions.",
        round: "This style adds height and angles to elongate your face shape, creating a more balanced and flattering silhouette.",
        square: "The soft layers and curves in this style help soften your strong jawline, creating a more balanced and feminine look.",
        heart: "This style adds width at the jawline and balances your broader forehead, creating harmonious proportions."
    };
    return explanations[faceShape.toLowerCase()] || "This versatile style complements your unique features beautifully.";
}


// Hair analysis endpoint
app.post("/analyze-hair", upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image uploaded" });
        }

        const imagePath = req.file.path;
        const imageData = fs.readFileSync(imagePath);
        const base64Image = imageData.toString("base64");
        const mimeType = getImageMimeType(imagePath);

        // Step 1: Analyze the face shape
        const analysisPrompt = [
            { 
                text: `Analyze this face and determine the face shape. Choose ONE from: oval, round, square, heart.
                
                Also describe:
                - Key facial features (eyes, cheekbones, jawline)
                - Current hairstyle
                
                Respond in JSON format:
                {
                    "faceShape": "oval|round|square|heart",
                    "features": "description of key features",
                    "currentHair": "description of current hairstyle"
                }` 
            },
            {
                inlineData: {
                    mimeType: mimeType,
                    data: base64Image,
                },
            },
        ];

        const analysisResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash-image",
            contents: analysisPrompt,
        });

        // Extract text from response
        let analysisText = '';
        if (analysisResponse.text) {
            analysisText = analysisResponse.text;
        } else if (analysisResponse.candidates?.[0]?.content?.parts) {
            for (const part of analysisResponse.candidates[0].content.parts) {
                if (part.text) {
                    analysisText += part.text;
                }
            }
        } else {
            throw new Error("Could not extract text from analysis response");
        }
        const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
        
        if (!jsonMatch) {
            throw new Error("Could not parse face analysis response");
        }

        const faceAnalysis = JSON.parse(jsonMatch[0]);
        const detectedShape = faceAnalysis.faceShape.toLowerCase();
        
        // Get style recommendations based on face shape
        const styles = STYLE_LIBRARY[detectedShape] || STYLE_LIBRARY.default;
        const selectedStyles = styles.slice(0, 2); // Get 2 styles

        // Step 2: Generate images for each recommended hairstyle
        const recommendations = [];
        
        for (const style of selectedStyles) {
            const imagePrompt = [
                { 
                    text: `${IDENTITY_LOCK}\n\nChange only the hair to: ${style.name}. ${style.desc}. Keep everything else identical.` 
                },
                {
                    inlineData: {
                        mimeType: mimeType,
                        data: base64Image,
                    },
                },
            ];

            try {
                const imageResponse = await ai.models.generateContent({
                    model: "gemini-2.5-flash-image",
                    contents: imagePrompt,
                });

                // Extract generated image
                let generatedImage = null;
                const parts = imageResponse.candidates?.[0]?.content?.parts || [];
                
                for (const part of parts) {
                    if (part.inlineData) {
                        generatedImage = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                        break;
                    }
                }

                // Build recommendation with why it suits
                const whyItSuits = getWhyItSuits(detectedShape, style.name);
                
                recommendations.push({
                    styleName: style.name,
                    description: style.desc,
                    whyItSuits: whyItSuits,
                    difficulty: style.difficulty,
                    maintenance: style.maintenance,
                    generatedImage: generatedImage
                });

            } catch (imgErr) {
                console.error(`Error generating image for ${style.name}:`, imgErr);
                // Add recommendation without image
                recommendations.push({
                    styleName: style.name,
                    description: style.desc,
                    whyItSuits: getWhyItSuits(detectedShape, style.name),
                    difficulty: style.difficulty,
                    maintenance: style.maintenance,
                    generatedImage: null
                });
            }
        }

        // Clean up uploaded file
        fs.unlinkSync(imagePath);

        res.json({
            faceAnalysis: {
                faceShape: faceAnalysis.faceShape,
                features: faceAnalysis.features,
                currentHair: faceAnalysis.currentHair
            },
            recommendations: recommendations
        });

    } catch (err) {
        console.error("Hair Analysis Error:", err);
        if (req.file) {
            fs.unlinkSync(req.file.path); // Clean up on error
        }
        res.status(500).json({ error: "Hair analysis failed: " + err.message });
    }
});

// Chat endpoint with proper markdown and code handling
app.post("/chat", async (req, res) => {
    try {
        const { contents } = req.body;

        const cleanContents = contents.filter(content =>
            content.parts &&
            content.parts.length > 0 &&
            content.parts[0].text &&
            content.parts[0].text.trim().length > 0
        );

        // Get the last user message
        const lastUserMessage = cleanContents[cleanContents.length - 1];
        const userText = lastUserMessage.parts[0].text;

        const systemPrompt = `You are a professional hair stylist AI assistant. You help users with:
        - Hair styling advice and recommendations
        - Hair care tips and routines  
        - Product recommendations
        - Styling techniques and tutorials
        - Hair health and maintenance advice
        
        Format your responses with proper markdown when needed:
        - Use **bold** for emphasis
        - Use *italics* for styling terms
        - Use bullet points for lists
        - Use numbered lists for step-by-step instructions
        
        Be friendly, professional, and knowledgeable about hair styling trends and techniques.
        
        User question: ${userText}`;

        const prompt = [{ text: systemPrompt }];

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-image",
            contents: prompt,
        });

        // Get text from response
        let replyText = '';
        if (response.text) {
            replyText = response.text;
        } else if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.text) {
                    replyText += part.text;
                }
            }
        } else {
            throw new Error("Could not extract text from chat response");
        }

        res.json({ reply: replyText });

    } catch (err) {
        console.error("Chat Error:", err);
        res.status(500).json({ error: "Chat failed: " + err.message });
    }
});


// Get available styles endpoint
app.get("/styles", (req, res) => {
    const allStyles = {};
    for (const [shape, styles] of Object.entries(STYLE_LIBRARY)) {
        allStyles[shape] = styles.map(s => ({
            name: s.name,
            description: s.desc,
            difficulty: s.difficulty,
            maintenance: s.maintenance
        }));
    }
    res.json(allStyles);
});

// Serve static image files explicitly
app.get('/saloon.jpg', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'saloon.jpg'));
});

app.get('/gentlemen.png', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'gentlemen.png'));
});

app.get('/scissor.png', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'scissor.png'));
});

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'hair-salon.html'));
});

const port = process.env.PORT || 9000;

// Start server (local development)
if (!process.env.VERCEL) {
    app.listen(port, () => {
        console.log(`🧠 Express + Gemini running on http://localhost:${port}`);
        console.log(`Open http://localhost:${port} in your browser`);
    });
}

// Export for Vercel serverless
export default app;