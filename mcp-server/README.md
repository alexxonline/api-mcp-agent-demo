# Recipe API MCP Server

This is a Model Context Protocol (MCP) server that provides LLMs with access to the Recipe API methods.

## Features

The MCP server exposes the following tools for LLM interaction:

- **get_all_recipes**: Retrieve all recipes from the database
- **get_recipe_by_id**: Get a specific recipe by its ID
- **create_recipe**: Create a new recipe with title, ingredients, and instructions
- **update_recipe**: Update an existing recipe by its ID
- **delete_recipe**: Delete a recipe from the database

## Installation

1. Install dependencies:
```bash
cd mcp-server
npm install
```

2. Build the TypeScript code:
```bash
npm run build
```

## Usage

### Running Standalone

You can run the MCP server directly:

```bash
node dist/index.js
```

### Configuration

The server connects to the Recipe API at `http://localhost:3000/api` by default. You can change this by setting the `RECIPE_API_URL` environment variable:

```bash
RECIPE_API_URL=http://your-api-url:port/api node dist/index.js
```

### Using with Claude Desktop

Add this configuration to your Claude Desktop config file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "recipe-api": {
      "command": "node",
      "args": ["/Users/naranjax/projects/apimcp/mcp-server/dist/index.js"],
      "env": {
        "RECIPE_API_URL": "http://localhost:3000/api"
      }
    }
  }
}
```

### Using with Other MCP Clients

The server uses stdio transport and follows the MCP protocol specification. It can be integrated with any MCP-compatible client.

## Available Tools

### get_all_recipes
Retrieves all recipes from the database.

**Parameters**: None

**Example Response**:
```json
{
  "message": "success",
  "data": [
    {
      "id": 1,
      "title": "Chocolate Chip Cookies",
      "description": "Classic homemade cookies",
      "ingredients": "flour, butter, sugar, chocolate chips",
      "instructions": "Mix and bake at 350F",
      "prep_time": 15,
      "cook_time": 12,
      "servings": 24
    }
  ]
}
```

### get_recipe_by_id
Gets a specific recipe by its ID.

**Parameters**:
- `id` (number, required): The recipe ID

**Example**:
```json
{
  "id": 1
}
```

### create_recipe
Creates a new recipe.

**Parameters**:
- `title` (string, required): Recipe title
- `ingredients` (string, required): List of ingredients
- `instructions` (string, required): Cooking instructions
- `description` (string, optional): Recipe description
- `prep_time` (number, optional): Preparation time in minutes
- `cook_time` (number, optional): Cooking time in minutes
- `servings` (number, optional): Number of servings

**Example**:
```json
{
  "title": "Pasta Carbonara",
  "description": "Classic Italian pasta dish",
  "ingredients": "pasta, eggs, bacon, parmesan cheese, black pepper",
  "instructions": "1. Boil pasta 2. Fry bacon 3. Mix with eggs and cheese",
  "prep_time": 10,
  "cook_time": 15,
  "servings": 4
}
```

### update_recipe
Updates an existing recipe. Only the provided fields will be updated.

**Parameters**:
- `id` (number, required): The recipe ID to update
- `title` (string, optional): New title
- `description` (string, optional): New description
- `ingredients` (string, optional): New ingredients
- `instructions` (string, optional): New instructions
- `prep_time` (number, optional): New prep time
- `cook_time` (number, optional): New cook time
- `servings` (number, optional): New servings count

**Example**:
```json
{
  "id": 1,
  "prep_time": 20,
  "cook_time": 15
}
```

### delete_recipe
Deletes a recipe from the database.

**Parameters**:
- `id` (number, required): The recipe ID to delete

**Example**:
```json
{
  "id": 1
}
```

## Development

The server is built with:
- [@modelcontextprotocol/sdk](https://github.com/modelcontextprotocol/typescript-sdk) - MCP TypeScript SDK
- [axios](https://axios-http.com/) - HTTP client for API requests
- [TypeScript](https://www.typescriptlang.org/) - Type-safe development

### Project Structure

```
mcp-server/
├── src/
│   └── index.ts       # Main MCP server implementation
├── dist/              # Compiled JavaScript (generated)
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── README.md          # This file
```

## Requirements

- Node.js 18 or higher
- The Recipe API server must be running and accessible
- Network access to the API endpoint

## Error Handling

The server handles various error scenarios:
- API connection errors
- Invalid recipe IDs (404)
- Missing required fields (400)
- Server errors (500)

Errors are returned in a structured format with status codes and descriptive messages.
