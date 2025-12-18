import { Router } from 'express';
import { NoteController } from '../controllers/note.controller';
import { validateCreateNote, validateUpdateNote } from '../middlewares/validation.middleware';

export function createNoteRoutes(): Router {
  const router = Router();
  const noteController = new NoteController();

  router.get('/', noteController.getAll);

  router.get('/:id', noteController.getById);

  router.post('/', validateCreateNote, noteController.create);

  router.put('/:id', validateUpdateNote, noteController.update);

  router.delete('/:id', noteController.delete);

  return router;
}

