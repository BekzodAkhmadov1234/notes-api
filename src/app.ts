import express, { Express } from 'express';
import { createNoteRoutes } from './routes/note.routes';
import { errorHandler } from './middlewares/error.middleware';

export function createApp(): Express {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/notes', createNoteRoutes());

  app.use(errorHandler);

  return app;
}

