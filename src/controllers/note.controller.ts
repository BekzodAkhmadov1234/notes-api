import { Request, Response, NextFunction } from 'express';
import { NoteService } from '../services/note.service';
import { parsePaginationParams } from '../utils/pagination';
import { asyncHandler } from '../middlewares/error.middleware';

export class NoteController {
  private noteService: NoteService;

  constructor() {
    this.noteService = new NoteService();
  }

  getAll = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const keyword = req.query.q as string | undefined;

    if (keyword) {
      const notes = await this.noteService.search(keyword);
      res.json({ notes, count: notes.length });
      return;
    }
    const { page, limit } = parsePaginationParams(req.query.page as string, req.query.limit as string);
    const result = await this.noteService.getAllPaginated(page, limit);
    res.json(result);
  });

  getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const note = await this.noteService.getById(req.params.id);
    if (!note) {
      res.status(404).json({ error: `Note with id ${req.params.id} not found` });
      return;
    }
    res.json(note);
  });

  create = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { title, content } = req.body;
    const note = await this.noteService.create(title, content);
    res.status(201).json(note);
  });

  update = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { title, content } = req.body;
    const note = await this.noteService.update(req.params.id, title, content);
    if (!note) {
      res.status(404).json({ error: `Note with id ${req.params.id} not found` });
      return;
    }
    res.json(note);
  });

  delete = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const deleted = await this.noteService.delete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: `Note with id ${req.params.id} not found` });
      return;
    }
    res.status(204).send();
  });
}

