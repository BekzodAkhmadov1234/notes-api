import swaggerJsdoc from 'swagger-jsdoc';
import { SwaggerDefinition } from 'swagger-jsdoc';

const swaggerDefinition: SwaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Notes API',
    version: '1.0.0',
    description: 'REST API for managing notes with CRUD operations, pagination, and search functionality',
    contact: {
      name: 'API Support',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
  components: {
    schemas: {
      Note: {
        type: 'object',
        required: ['id', 'title', 'content', 'createdAt', 'updatedAt'],
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            description: 'Unique identifier for the note',
            example: '123e4567-e89b-12d3-a456-426614174000',
          },
          title: {
            type: 'string',
            description: 'Title of the note',
            example: 'My First Note',
          },
          content: {
            type: 'string',
            description: 'Content/body of the note',
            example: 'This is the content of my first note.',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Timestamp when the note was created',
            example: '2024-01-01T00:00:00.000Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Timestamp when the note was last updated',
            example: '2024-01-01T00:00:00.000Z',
          },
        },
      },
      CreateNoteRequest: {
        type: 'object',
        required: ['title', 'content'],
        properties: {
          title: {
            type: 'string',
            description: 'Title of the note',
            example: 'My First Note',
            minLength: 1,
          },
          content: {
            type: 'string',
            description: 'Content/body of the note',
            example: 'This is the content of my first note.',
            minLength: 1,
          },
        },
      },
      UpdateNoteRequest: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            description: 'Title of the note',
            example: 'Updated Note Title',
            minLength: 1,
          },
          content: {
            type: 'string',
            description: 'Content/body of the note',
            example: 'Updated note content.',
            minLength: 1,
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            description: 'Error message',
            example: 'Note not found',
          },
          details: {
            type: 'array',
            items: {
              type: 'string',
            },
            description: 'Additional error details (for validation errors)',
            example: ['title is required', 'content cannot be empty'],
          },
        },
      },
      PaginatedResponse: {
        type: 'object',
        properties: {
          data: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/Note',
            },
            description: 'Array of notes',
          },
          total: {
            type: 'integer',
            description: 'Total number of notes',
            example: 100,
          },
          page: {
            type: 'integer',
            description: 'Current page number',
            example: 1,
          },
          limit: {
            type: 'integer',
            description: 'Number of items per page',
            example: 10,
          },
          totalPages: {
            type: 'integer',
            description: 'Total number of pages',
            example: 10,
          },
          hasNextPage: {
            type: 'boolean',
            description: 'Whether there is a next page',
            example: true,
          },
          hasPreviousPage: {
            type: 'boolean',
            description: 'Whether there is a previous page',
            example: false,
          },
        },
      },
      SearchResponse: {
        type: 'object',
        properties: {
          notes: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/Note',
            },
            description: 'Array of notes matching the search query',
          },
          count: {
            type: 'integer',
            description: 'Number of notes found',
            example: 5,
          },
        },
      },
      HealthResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'string',
            description: 'Health status of the API',
            example: 'ok',
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            description: 'Current server timestamp',
            example: '2024-01-01T00:00:00.000Z',
          },
        },
      },
    },
  },
  tags: [
    {
      name: 'Health',
      description: 'Health check endpoints',
    },
    {
      name: 'Notes',
      description: 'CRUD operations for notes',
    },
  ],
};

const options: swaggerJsdoc.Options = {
  definition: swaggerDefinition,
  apis: ['./src/routes/*.ts', './src/app.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
