import app from './src/server-app.ts';
import { ensureTablesExist } from './src/db/index.ts';
import path from 'path';
import fs from 'fs';
import express from 'express';

function resolvePort(rawPort: string | undefined): number {
  if (!rawPort) return 3000;
  const trimmed = rawPort.trim();
  if (!/^\d+$/.test(trimmed)) return 3000;
  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    return 3000;
  }
  return parsed;
}

async function startServer() {
  const PORT = resolvePort(process.env.PORT);
  const NODE_ENV = process.env.NODE_ENV || 'development';

  // Logo fallback serving (supports both jpeg and older jpg extensions gracefully)
  const serveLogoFallback = (_req: express.Request, res: express.Response) => {
    const publicPath = path.join(process.cwd(), 'public', 'logo.jpeg');
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    }
    const assetsPath = path.join(process.cwd(), 'src', 'assets', 'logo.jpeg');
    if (fs.existsSync(assetsPath)) {
      return res.sendFile(assetsPath);
    }
    const distPath = path.join(process.cwd(), 'dist', 'logo.jpeg');
    if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send('Logo not found');
  };

  app.get('/logo.jpeg', serveLogoFallback);
  app.get('/logo.jpg', serveLogoFallback);

  // Integrate Vite server in development or serve static dist directory in production
  if (NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'API route not found.' });
      }
      return res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express server running on http://0.0.0.0:${PORT} (NODE_ENV=${NODE_ENV})`);
    void ensureTablesExist();
  });
}

startServer();
