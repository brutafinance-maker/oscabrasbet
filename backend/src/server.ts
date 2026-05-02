import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import backendApp from './app.ts';

async function startServer() {
  const app = express();
  // PORTA DINÂMICA PARA DEPLOY (Render)
  const PORT = Number(process.env.PORT) || 3000;

  // 1. Acoplar o Backend Express na rota /api
  app.use(backendApp);

  // 2. Configurar o Vite para o Frontend
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // ESCUTANDO EM 0.0.0.0 (Obrigatório para Cloud/Render)
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Servidor pronto na porta ${PORT}`);
    console.log(`📊 API disponível em /api/games`);
  });
}

startServer();
