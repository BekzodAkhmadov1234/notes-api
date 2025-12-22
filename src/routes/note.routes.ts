import { Router } from 'express';
import { NoteController } from '../controllers/note.controller';
import { validateCreateNote, validateUpdateNote } from '../middlewares/validation.middleware';

export function createNoteRoutes(): Router {
  const router = Router();
  const noteController = new NoteController();

  /**
   * @swagger
   * /api/notes:
   *   get:
   *     summary: Get all notes with pagination or search
   *     description: Retrieve a paginated list of notes or search notes by keyword. Use query parameter 'q' for search, or 'page' and 'limit' for pagination.
   *     tags: [Notes]
   *     parameters:
   *       - in: query
   *         name: q
   *         schema:
   *           type: string
   *         description: Search keyword to filter notes by title or content
   *         example: "important"
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *           minimum: 1
   *           default: 1
   *         description: Page number for pagination
   *         example: 1
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *           minimum: 1
   *           default: 10
   *         description: Number of items per page
   *         example: 10
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               oneOf:
   *                 - $ref: '#/components/schemas/PaginatedResponse'
   *                 - $ref: '#/components/schemas/SearchResponse'
   *             examples:
   *               paginated:
   *                 summary: Paginated response
   *                 value:
   *                   data:
   *                     - id: "123e4567-e89b-12d3-a456-426614174000"
   *                       title: "My First Note"
   *                       content: "This is the content"
   *                       createdAt: "2024-01-01T00:00:00.000Z"
   *                       updatedAt: "2024-01-01T00:00:00.000Z"
   *                   total: 100
   *                   page: 1
   *                   limit: 10
   *                   totalPages: 10
   *                   hasNextPage: true
   *                   hasPreviousPage: false
   *               search:
   *                 summary: Search response
   *                 value:
   *                   notes:
   *                     - id: "123e4567-e89b-12d3-a456-426614174000"
   *                       title: "Important Note"
   *                       content: "This is important"
   *                       createdAt: "2024-01-01T00:00:00.000Z"
   *                       updatedAt: "2024-01-01T00:00:00.000Z"
   *                   count: 1
   *       500:
   *         description: Internal server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.get('/', noteController.getAll);

  /**
   * @swagger
   * /api/notes/{id}:
   *   get:
   *     summary: Get a note by ID
   *     description: Retrieve a specific note by its unique identifier
   *     tags: [Notes]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Unique identifier of the note
   *     responses:
   *       200:
   *         description: Note found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Note'
   *             example:
   *               id: "123e4567-e89b-12d3-a456-426614174000"
   *               title: "My First Note"
   *               content: "This is the content of my first note."
   *               createdAt: "2024-01-01T00:00:00.000Z"
   *               updatedAt: "2024-01-01T00:00:00.000Z"
   *       404:
   *         description: Note not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *             example:
   *               error: "Note with id 123e4567-e89b-12d3-a456-426614174000 not found"
   *       500:
   *         description: Internal server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.get('/:id', noteController.getById);

  /**
   * @swagger
   * /api/notes:
   *   post:
   *     summary: Create a new note
   *     description: Create a new note with title and content. Both fields are required.
   *     tags: [Notes]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateNoteRequest'
   *           example:
   *             title: "My New Note"
   *             content: "This is the content of my new note."
   *     responses:
   *       201:
   *         description: Note created successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Note'
   *             example:
   *               id: "123e4567-e89b-12d3-a456-426614174000"
   *               title: "My New Note"
   *               content: "This is the content of my new note."
   *               createdAt: "2024-01-01T00:00:00.000Z"
   *               updatedAt: "2024-01-01T00:00:00.000Z"
   *       400:
   *         description: Validation error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *             example:
   *               error: "Validation failed"
   *               details:
   *                 - "title is required"
   *                 - "content cannot be empty"
   *       500:
   *         description: Internal server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.post('/', validateCreateNote, noteController.create);

  /**
   * @swagger
   * /api/notes/{id}:
   *   put:
   *     summary: Update a note
   *     description: Update an existing note. Both title and content are optional, but at least one must be provided.
   *     tags: [Notes]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Unique identifier of the note to update
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UpdateNoteRequest'
   *           example:
   *             title: "Updated Note Title"
   *             content: "Updated note content."
   *     responses:
   *       200:
   *         description: Note updated successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Note'
   *             example:
   *               id: "123e4567-e89b-12d3-a456-426614174000"
   *               title: "Updated Note Title"
   *               content: "Updated note content."
   *               createdAt: "2024-01-01T00:00:00.000Z"
   *               updatedAt: "2024-01-01T12:00:00.000Z"
   *       400:
   *         description: Validation error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *             example:
   *               error: "Validation failed"
   *               details:
   *                 - "title cannot be empty"
   *       404:
   *         description: Note not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *             example:
   *               error: "Note with id 123e4567-e89b-12d3-a456-426614174000 not found"
   *       500:
   *         description: Internal server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.put('/:id', validateUpdateNote, noteController.update);

  /**
   * @swagger
   * /api/notes/{id}:
   *   delete:
   *     summary: Delete a note
   *     description: Delete a note by its unique identifier
   *     tags: [Notes]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *           format: uuid
   *         description: Unique identifier of the note to delete
   *     responses:
   *       204:
   *         description: Note deleted successfully
   *       404:
   *         description: Note not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *             example:
   *               error: "Note with id 123e4567-e89b-12d3-a456-426614174000 not found"
   *       500:
   *         description: Internal server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.delete('/:id', noteController.delete);

  return router;
}

