# Notes API

A RESTful API for managing notes built with Node.js, Express, and TypeScript. This API allows users to create, read, update, and delete notes with data validation, error handling, pagination, and search functionality.

## Features

- ✅ **CRUD Operations**: Create, Read, Update, and Delete notes
- ✅ **Data Validation**: Validates incoming request data
- ✅ **Error Handling**: Centralized error handling with meaningful error messages
- ✅ **Pagination**: List notes with pagination support
- ✅ **Search**: Search notes by keyword in title or content
- ✅ **RESTful Design**: Follows REST API best practices
- ✅ **TypeScript**: Full type safety and better code quality
- ✅ **Data Persistence**: Stores data in JSON file
- ✅ **API Documentation**: Interactive Swagger/OpenAPI documentation

## Base URL

```
http://localhost:3000
```

## API Documentation (Swagger)

The API includes interactive Swagger/OpenAPI documentation that allows you to explore and test all endpoints directly from your browser.

### Accessing Swagger UI

Once the server is running, navigate to:

```
http://localhost:3000/api-docs
```

### Features

- **Interactive API Explorer**: Browse all available endpoints organized by tags
- **Try It Out**: Test endpoints directly from the browser with real requests
- **Request/Response Examples**: See example request bodies and response formats
- **Schema Definitions**: View detailed data models and validation rules
- **Error Responses**: Understand all possible error responses for each endpoint

### How to Use

1. **Start the server**:
   ```bash
   npm run dev
   ```

2. **Open Swagger UI**:
   - Navigate to `http://localhost:3000/api-docs` in your browser
   - You'll see the interactive API documentation interface

3. **Test an Endpoint**:
   - Click on any endpoint to expand its details
   - Click the **"Try it out"** button
   - Fill in any required parameters or request body
   - Click **"Execute"** to send the request
   - View the response below

4. **Explore Schemas**:
   - Scroll down to the **Schemas** section at the bottom
   - Click on any schema (e.g., `Note`, `CreateNoteRequest`) to see its structure

The Swagger documentation is automatically generated from code annotations and stays in sync with the API implementation.

## API Endpoints

### Health Check

**GET** `http://localhost:3000/health`

Check if the API is running.

---

### Get All Notes

**GET** `http://localhost:3000/api/notes`

Retrieve all notes with optional pagination or search.

**Query Parameters:**
- `page` (optional): Page number for pagination (default: 1)
  - Example: `GET http://localhost:3000/api/notes?page=2`
- `limit` (optional): Number of items per page (default: 10)
  - Example: `GET http://localhost:3000/api/notes?limit=20`
- `q` (optional): Search keyword to filter notes by title or content
  - Example: `GET http://localhost:3000/api/notes?q=development`

**Examples:**
- `GET http://localhost:3000/api/notes?page=1&limit=10`
- `GET http://localhost:3000/api/notes?q=development`

---

### Get Note by ID

**GET** `http://localhost:3000/api/notes/:id`

Retrieve a specific note by its ID.

**Example:**
- `GET http://localhost:3000/api/notes/550e8400-e29b-41d4-a716-446655440000`

---

### Create Note

**POST** `http://localhost:3000/api/notes`

Create a new note.

**Request Body:**
```json
{
  "title": "My New Note",
  "content": "This is the content of my new note."
}
```

---

### Update Note

**PUT** `http://localhost:3000/api/notes/:id`

Update an existing note. Both `title` and `content` are optional, but at least one must be provided.

**Example:**
- `PUT http://localhost:3000/api/notes/550e8400-e29b-41d4-a716-446655440000`

**Request Body:**
```json
{
  "title": "Updated Note Title",
  "content": "Updated note content."
}
```

---

### Delete Note

**DELETE** `http://localhost:3000/api/notes/:id`

Delete a note by its ID.

**Example:**
- `DELETE http://localhost:3000/api/notes/550e8400-e29b-41d4-a716-446655440000`
