/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API 1: Healthcheck
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // API 2: Server-side Gemini chat (Eko-ARPE AI Eco-Assistant)
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { messages, lang } = req.body;
      const key = process.env.GEMINI_API_KEY;

      if (!key) {
        // Return structured helpful advice when the developer/user hasn't attached a key yet, avoiding crashes!
        const alertMsg = lang === 'fr'
          ? 'Bonjour ! Je fonctionne actuellement en mode hors-ligne car la clé API (GEMINI_API_KEY) n’est pas configurée dans les Secrets d’AI Studio. Activez-la dans les paramètres pour libérer toute l’IA d’ARPE ! En attendant, ARPE œuvre durement pour protéger les pangolins géants et reboiser le bassin forestier du Cameroun.'
          : 'Hello! I am currently running in offline preview mode because the GEMINI_API_KEY is not configured in the AI Studio Secrets panel. Add it to unlock fully live conversations! Meanwhile, ARPE works hard to protect giant pangolins and restore forests in Cameroon.';
        return res.json({ text: alertMsg, offline: true });
      }

      // Lazy initialization as required by our guidelines to prevent startup crashes when keys are absent
      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Prepare system instructions for Cameroon biodiversity & NGO ecology expert
      const systemInstruction = lang === 'fr'
        ? 'Vous êtes Eko-ARPE, un assistant virtuel écologique intelligent pour l’ONG ARPE (Action pour le Respect et la Protection de l’Environnement), fondée au Cameroun en 2016 par Adamou Marcelin. Vous êtes un expert chaleureux des forêts du Bassin du Congo, de la conservation du pangolin géant, de l’agroforesterie au Sahel, de la gouvernance participative avec les populations autochtones Baka, et des initiatives PlanetAR de réalité virtuelle éducative. Répondez de manière professionnelle, inspirante, courte et articulée. Si on vous demande comment faire un don ou s’engager, redirigez l’utilisateur de manière polie vers les sections correspondantes de notre site d’ARPE.'
        : 'You are Eko-ARPE, an intelligent ecological virtual assistant representing ARPE (Action pour le Respect et la Protection de l’Environnement), a premier NGO founded in Cameroon in 2016 by Adamou Marcelin. You are a passionate expert on Congo Basin forests, giant pangolin conservation (Mpem & Djim National Park), Sahel green-reforestation barriers, participative land-tenure with Baka indigenous communities, and our PlanetAR VR education program. Respond professionally, encouragingly, concisely, and with concrete facts. Politely remind users of donation and volunteer paths on our website when relevant.';

      // Get last query
      const userMessage = messages && messages.length > 0 ? messages[messages.length - 1].content : 'Hello';

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: userMessage,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || 'Error generating response';
      return res.json({ text: reply, offline: false });

    } catch (error: any) {
      console.error('Gemini API Error in backend:', error);
      return res.status(500).json({ error: error.message || 'Server error' });
    }
  });

  // API 3: Newsletter Sim
  app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    // Return a successful simulated response
    return res.json({ success: true, message: 'Successfully subscribed to ARPE circular' });
  });

  // API 4: Contact submit Sim
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    return res.json({ success: true, ticketId: `ARPE-2026-${Math.floor(1000 + Math.random() * 9000)}` });
  });

  // API 5: Simulated Donation Stream
  app.post('/api/donate', (req, res) => {
    const { amount, programId, donorName, email } = req.body;
    return res.json({
      success: true,
      transactionId: `TXN-ARPE-${Date.now().toString().slice(-6)}`,
      receiptMsg: `Thank you, ${donorName || 'generous donor'}! Your gift of ${amount || 50}€ was successfully allocated to the ${programId || 'General Rainforest'} project. An EU/UN tax-exemption card was dispatched to ${email || 'your email'}.`
    });
  });

  // API 6: Export Compiled Website (Static HTML/CSS/JS in a zip)
  app.get('/api/export/static', async (req, res) => {
    try {
      console.log('Starting client static build for export...');
      
      // Dynamic imports for child_process and util
      const { exec } = await import('child_process');
      const { promisify } = await import('util');
      const execPromise = promisify(exec);
      
      // Build the React front-end dynamically to ensure the export is pristine
      await execPromise('npx vite build');
      console.log('Client static build completed successfully.');

      const distPath = path.join(process.cwd(), 'dist');
      if (!fs.existsSync(distPath)) {
        return res.status(500).json({ error: 'Failed to locate static compiled directory.' });
      }

      // Configure headers for streaming zip download
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename=arpe_cameroun_site_statique.zip');

      const archiver = (await import('archiver')).default;
      const archive = archiver('zip', { zlib: { level: 9 } });

      archive.on('error', (err) => {
        console.error('Archiver error in static api:', err);
        if (!res.headersSent) {
          res.status(500).send({ error: err.message });
        }
      });

      archive.pipe(res);
      archive.directory(distPath, false);
      await archive.finalize();

    } catch (error: any) {
      console.error('Error in static export endpoint:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: error.message || 'Error occurred compiling the site files.' });
      }
    }
  });

  // API 7: Export Complete developer source code (Vite + React + TS Setup inside a zip)
  app.get('/api/export/source', async (req, res) => {
    try {
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename=arpe_cameroun_code_source.zip');

      const archiver = (await import('archiver')).default;
      const archive = archiver('zip', { zlib: { level: 9 } });

      archive.on('error', (err) => {
        console.error('Archiver error in source api:', err);
        if (!res.headersSent) {
          res.status(500).send({ error: err.message });
        }
      });

      archive.pipe(res);
      
      // Gather active components and resources
      archive.directory('src/', 'src');
      
      const configFiles = [
        'package.json',
        'tsconfig.json',
        'vite.config.ts',
        'index.html',
        'server.ts',
        '.env.example',
        'metadata.json',
        '.gitignore'
      ];

      for (const file of configFiles) {
        const filePath = path.join(process.cwd(), file);
        if (fs.existsSync(filePath)) {
          archive.file(filePath, { name: file });
        }
      }

      await archive.finalize();

    } catch (error: any) {
      console.error('Error in source export endpoint:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: error.message || 'Error occurred packaging the source files.' });
      }
    }
  });

  // Vite middleware setup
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
