import { Request, Response, NextFunction } from 'express';

const validateNoteField = (
  value: any,
  fieldName: string,
  required: boolean
): string | null => {
  if (required && (value === undefined || value === null)) {
    return `${fieldName} is required`;
  }
  if (value !== undefined && value !== null) {
    if (typeof value !== 'string') {
      return `${fieldName} must be a string`;
    }
    if (value.trim().length === 0) {
      return `${fieldName} cannot be empty`;
    }
  }
  return null;
};

const validateNote = (required: boolean) => (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { title, content } = req.body;
  const errors: string[] = [];

  const titleError = validateNoteField(title, 'title', required);
  const contentError = validateNoteField(content, 'content', required);

  if (titleError) errors.push(titleError);
  if (contentError) errors.push(contentError);

  if (errors.length > 0) {
    res.status(400).json({ error: 'Validation failed', details: errors });
    return;
  }

  const validatedData: { title?: string; content?: string } = {};
  if (title !== undefined) validatedData.title = title.trim();
  if (content !== undefined) validatedData.content = content.trim();

  req.body = validatedData;
  next();
};

export const validateCreateNote = validateNote(true);
export const validateUpdateNote = validateNote(false);

