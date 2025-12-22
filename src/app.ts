import express, { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import { createNoteRoutes } from './routes/note.routes';
import { errorHandler } from './middlewares/error.middleware';
import { swaggerSpec } from './config/swagger';

export function createApp(): Express {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  /**
   * @swagger
   * /health:
   *   get:
   *     summary: Health check endpoint
   *     description: Returns the health status of the API and current timestamp
   *     tags: [Health]
   *     responses:
   *       200:
   *         description: API is healthy
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/HealthResponse'
   *             example:
   *               status: ok
   *               timestamp: '2024-01-01T00:00:00.000Z'
   */
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/notes', createNoteRoutes());

  app.use(errorHandler);

  return app;
}

