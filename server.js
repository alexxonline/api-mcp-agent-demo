const express = require('express');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Recipe API',
    endpoints: {
      'GET /api/recipes': 'Get all recipes',
      'GET /api/recipes/:id': 'Get recipe by ID',
      'POST /api/recipes': 'Create new recipe',
      'PUT /api/recipes/:id': 'Update recipe',
      'DELETE /api/recipes/:id': 'Delete recipe'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
