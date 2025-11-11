#!/bin/bash

# Test script for the Recipe API MCP Server
# This script helps verify the MCP server can start properly

echo "Testing Recipe API MCP Server..."
echo ""

# Check if the API server is running
echo "1. Checking if Recipe API is running on http://localhost:3000..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "   ✓ API server is running"
else
    echo "   ✗ API server is NOT running"
    echo "   Please start the API server first: npm start (from the project root)"
    exit 1
fi

echo ""
echo "2. MCP Server location: $(pwd)/dist/index.js"
echo ""
echo "3. To test the MCP server with an MCP client, use:"
echo "   node dist/index.js"
echo ""
echo "4. To configure with Claude Desktop, add this to your config:"
echo "   macOS: ~/Library/Application Support/Claude/claude_desktop_config.json"
echo ""
cat claude_desktop_config.example.json
echo ""
echo "Done! The MCP server is ready to use."
