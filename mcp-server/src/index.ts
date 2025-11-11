#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";

// Configuration
const API_BASE_URL = process.env.RECIPE_API_URL || "http://localhost:3000/api";

// Define the tools
const tools: Tool[] = [
  {
    name: "get_all_recipes",
    description: "Retrieve all recipes from the database. Returns a list of all available recipes with their details including title, description, ingredients, instructions, prep time, cook time, and servings.",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "get_recipe_by_id",
    description: "Get a specific recipe by its ID. Returns detailed information about a single recipe including all its fields.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "number",
          description: "The unique identifier of the recipe",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "create_recipe",
    description: "Create a new recipe in the database. Requires title, ingredients, and instructions. Optional fields include description, prep_time, cook_time, and servings.",
    inputSchema: {
      type: "object",
      properties: {
        title: {
          type: "string",
          description: "The title/name of the recipe",
        },
        description: {
          type: "string",
          description: "A brief description of the recipe (optional)",
        },
        ingredients: {
          type: "string",
          description: "List of ingredients needed for the recipe",
        },
        instructions: {
          type: "string",
          description: "Step-by-step cooking instructions",
        },
        prep_time: {
          type: "number",
          description: "Preparation time in minutes (optional)",
        },
        cook_time: {
          type: "number",
          description: "Cooking time in minutes (optional)",
        },
        servings: {
          type: "number",
          description: "Number of servings (optional)",
        },
      },
      required: ["title", "ingredients", "instructions"],
    },
  },
  {
    name: "update_recipe",
    description: "Update an existing recipe by its ID. All fields are optional except the ID - only provided fields will be updated.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "number",
          description: "The unique identifier of the recipe to update",
        },
        title: {
          type: "string",
          description: "The new title/name of the recipe (optional)",
        },
        description: {
          type: "string",
          description: "The new description (optional)",
        },
        ingredients: {
          type: "string",
          description: "The new list of ingredients (optional)",
        },
        instructions: {
          type: "string",
          description: "The new cooking instructions (optional)",
        },
        prep_time: {
          type: "number",
          description: "The new preparation time in minutes (optional)",
        },
        cook_time: {
          type: "number",
          description: "The new cooking time in minutes (optional)",
        },
        servings: {
          type: "number",
          description: "The new number of servings (optional)",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "delete_recipe",
    description: "Delete a recipe from the database by its ID. This action cannot be undone.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "number",
          description: "The unique identifier of the recipe to delete",
        },
      },
      required: ["id"],
    },
  },
];

// Create server instance
const server = new Server(
  {
    name: "recipe-api-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools,
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "get_all_recipes": {
        const response = await axios.get(`${API_BASE_URL}/recipes`);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case "get_recipe_by_id": {
        const { id } = args as { id: number };
        const response = await axios.get(`${API_BASE_URL}/recipes/${id}`);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case "create_recipe": {
        const recipeData = args as {
          title: string;
          description?: string;
          ingredients: string;
          instructions: string;
          prep_time?: number;
          cook_time?: number;
          servings?: number;
        };
        const response = await axios.post(`${API_BASE_URL}/recipes`, recipeData);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case "update_recipe": {
        const { id, ...updateData } = args as {
          id: number;
          title?: string;
          description?: string;
          ingredients?: string;
          instructions?: string;
          prep_time?: number;
          cook_time?: number;
          servings?: number;
        };
        const response = await axios.put(
          `${API_BASE_URL}/recipes/${id}`,
          updateData
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case "delete_recipe": {
        const { id } = args as { id: number };
        const response = await axios.delete(`${API_BASE_URL}/recipes/${id}`);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const statusCode = error.response?.status || 500;
      const errorMessage = error.response?.data?.error || error.message;
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                error: errorMessage,
                statusCode,
              },
              null,
              2
            ),
          },
        ],
        isError: true,
      };
    }
    throw error;
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Recipe API MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
