# Recipes MCP Server + Fast-Agent Demo

This is a demonstration of a Model Context Protocol (MCP) server that connects to a local Recipe API and exposes it via stdio to an AI agent running the fast-agent framework.

## Architecture

- **Local API**: A simple REST API for managing recipes built with Node.js, Express, and SQLite
- **MCP Server**: TypeScript-based MCP server (in `mcp-server/`) that wraps the Recipe API
- **Fast-Agent**: Python-based AI agent (in `fast-agent/`) that interacts with the MCP server via stdio

## Installation

```bash
npm install
```

## Usage

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:3000`

## Testing

Run the test suite:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

The test suite uses Playwright to test all API endpoints including:
- Recipe creation, retrieval, update, and deletion
- Validation and error handling
- Edge cases and non-existent resources

## API Endpoints

### Get all recipes
```
GET /api/recipes
```

### Get recipe by ID
```
GET /api/recipes/:id
```

### Create new recipe
```
POST /api/recipes
Content-Type: application/json

{
  "title": "Recipe Title",
  "description": "Optional description",
  "ingredients": "List of ingredients",
  "instructions": "Cooking instructions",
  "prep_time": 15,
  "cook_time": 30,
  "servings": 4
}
```

### Update recipe
```
PUT /api/recipes/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "ingredients": "Updated ingredients"
}
```

### Delete recipe
```
DELETE /api/recipes/:id
```

## Database Schema

The `recipes` table contains:
- `id`: Auto-incrementing primary key
- `title`: Recipe title (required)
- `description`: Recipe description
- `ingredients`: List of ingredients (required)
- `instructions`: Cooking instructions (required)
- `prep_time`: Preparation time in minutes
- `cook_time`: Cooking time in minutes
- `servings`: Number of servings
- `created_at`: Timestamp of creation
- `updated_at`: Timestamp of last update
