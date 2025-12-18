import { Note } from '../models/note.model';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as path from 'path';
import { paginate, PaginatedResult } from '../utils/pagination';

export class NoteService {
  private dataFilePath: string;

  constructor() {
    this.dataFilePath = path.join(__dirname, '../data/notes.json');
    this.ensureDataFileExists();
  }

  private ensureDataFileExists(): void {
    const dataDir = path.dirname(this.dataFilePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.dataFilePath)) {
      fs.writeFileSync(this.dataFilePath, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  private readNotes(): Note[] {
    try {
      const data = fs.readFileSync(this.dataFilePath, 'utf-8');
      const notes = JSON.parse(data);
      return notes.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
    } catch (error) {
      return [];
    }
  }

  private writeNotes(notes: Note[]): void {
    fs.writeFileSync(this.dataFilePath, JSON.stringify(notes, null, 2), 'utf-8');
  }

  async getAll(): Promise<Note[]> {
    return this.readNotes();
  }

  async getById(id: string): Promise<Note | null> {
    const notes = this.readNotes();
    return notes.find((note) => note.id === id) || null;
  }

  async create(title: string, content: string): Promise<Note> {
    const notes = this.readNotes();
    const now = new Date();
    const newNote: Note = {
      id: uuidv4(),
      title,
      content,
      createdAt: now,
      updatedAt: now,
    };
    notes.push(newNote);
    this.writeNotes(notes);
    return newNote;
  }

  async update(id: string, title?: string, content?: string): Promise<Note | null> {
    const notes = this.readNotes();
    const index = notes.findIndex((note) => note.id === id);
    if (index === -1) {
      return null;
    }

    if (title !== undefined) {
      notes[index].title = title;
    }
    if (content !== undefined) {
      notes[index].content = content;
    }
    notes[index].updatedAt = new Date();

    this.writeNotes(notes);
    return notes[index];
  }

  async delete(id: string): Promise<boolean> {
    const notes = this.readNotes();
    const index = notes.findIndex((note) => note.id === id);
    if (index === -1) {
      return false;
    }
    notes.splice(index, 1);
    this.writeNotes(notes);
    return true;
  }

  async search(keyword: string): Promise<Note[]> {
    const notes = this.readNotes();
    const lowerKeyword = keyword.toLowerCase();
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerKeyword) ||
        note.content.toLowerCase().includes(lowerKeyword)
    );
  }

  async getAllPaginated(page: number, limit: number): Promise<PaginatedResult<Note>> {
    const notes = await this.getAll();
    return paginate(notes, page, limit);
  }
}

