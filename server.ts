import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      geminiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
  }
  return geminiClient;
}

// 1. API ROUTES FIRST
app.post('/api/chat', async (req, res) => {
  const { prompt, language } = req.body;
  
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Fallback reply if Gemini isn't configured with a key
  const fallbackReplyFr = `Je regrette, mon modèle d'assimilation cognitive n'est pas encore couplé à une clé d'API active. Voici l'essentiel sur NOVIS HOLDING CAMEROUN :\n\n• **Siège** : Yaoundé-Bastos, Derrière l'Ambassade de Chine.\n• **RCCM** : CM-NSI-01-2026-B13-00309.\n• **Gérant** : EGOLO EFOUDEBE Achille Thierry.\n• **Capital** : 100 000 FCFA.\n• **Activités** : Participation financière, Financement d'entreprises, Maturation de projets d'envergure (agro-industrie, énergie solaire, logistique Bastos, éco-construction).\n\nN'hésitez pas à poser une autre question spécifique ou à joindre nos cadres via la page Contact !`;

  const fallbackReplyEn = `I apologize, but my cognitive model is not linked to an active API key yet. Here are the core details about NOVIS HOLDING CAMEROUN :\n\n• **HQ** : Yaoundé-Bastos, Behind the Chinese Embassy.\n• **RCCM** : CM-NSI-01-2026-B13-00309.\n• **Managing Director** : EGOLO EFOUDEBE Achille Thierry.\n• **Capital** : 100,000 FCFA.\n• **Activities** : Equity participation, SME growth financing, Project maturation (agro-industry, solar energy, urban logistics, eco-housing).\n\nPlease send us an inquiry on our Contact page to proceed further!`;

  try {
    const client = getGeminiClient();
    if (!client) {
      // Return beautiful fallback descriptive message
      return res.json({ reply: language === 'EN' ? fallbackReplyEn : fallbackReplyFr });
    }

    const systemInstruction = `You are the prestigious executive AI Assistant of "NOVIS HOLDING CAMEROUN SARL", a premium financial investment holding based in Yaoundé-Bastos, behind the Embassy of China.
Your job is to answer inquiries with professional composure, authority, and ultimate courtesy. 
Use the following official parameters to answer:
- Registered Name: NOVIS HOLDING CAMEROUN SARL.
- RCCM registration: CM-NSI-01-2026-B13-00309, registered in Cameroon under OHADA company laws.
- Managing Director: Mr. EGOLO EFOUDEBE Achille Thierry, an experienced financier and strategic builder.
- Corporate Capital: 100,000 FCFA (Founding partners private equity).
- Location: Yaoundé-Bastos, Behind the Chinese Embassy, Cameroon.
- Core Pillars of Operations (3 branches): 
  1. Participation Financière (strategic direct capital equity).
  2. Financement d'entreprises (flexible growth structured credits).
  3. Maturation de projets (engineering pre-feasibility, making ideas bankable).
- Current Major Projects in Maturation:
  - Complexe Agro-Industriel de la Sanaga (grain milling, 35% equity backing, food sovereignty).
  - Centrale Solaire Autonome de Garoua (hybride solar grid, 40% co-funding, zero-emissions).
  - Hub de Mobilité Urbaine et Logistique Bastos (electric vehicles logistics, last-mile metropolitan project).
  - Éco-Résidence & Matériaux Innovants (durability certified housing).
- Answer in short, highly elegant paragraphs, matching the language of the prompt (${language === 'EN' ? 'English' : 'French'}). Treat the user with supreme executive respect. Do not mention API keys or system variables.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    const reply = response.text || (language === 'EN' ? fallbackReplyEn : fallbackReplyFr);
    return res.json({ reply });

  } catch (err) {
    console.error('Gemini call error:', err);
    return res.json({ reply: language === 'EN' ? fallbackReplyEn : fallbackReplyFr });
  }
});

// 2. VITE MIDDLEWARE SETUP
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log('\n┌────────────────────────────────────────────────────────┐');
    console.log('│ 🚀 [NOVIS HOLDING] Server successfully started!        │');
    console.log('├────────────────────────────────────────────────────────┤');
    console.log(`│ 👉 Local:   http://localhost:${PORT}                       │`);
    console.log(`│ 👉 Network: http://127.0.0.1:${PORT}                       │`);
    console.log('│                                                        │');
    console.log('│ 💡 Press Ctrl+C in your terminal to stop the server    │');
    console.log('└────────────────────────────────────────────────────────┘\n');
  });
}

startServer();
