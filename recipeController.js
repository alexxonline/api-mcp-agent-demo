const db = require('./database');

const recipeController = {
  // Get all recipes
  getAllRecipes: (req, res) => {
    const sql = 'SELECT * FROM recipes ORDER BY created_at DESC';
    
    db.all(sql, [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({
        message: 'success',
        data: rows
      });
    });
  },

  // Get recipe by ID
  getRecipeById: (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM recipes WHERE id = ?';
    
    db.get(sql, [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Recipe not found' });
      }
      res.json({
        message: 'success',
        data: row
      });
    });
  },

  // Create new recipe
  createRecipe: (req, res) => {
    const { title, description, ingredients, instructions, prep_time, cook_time, servings } = req.body;
    
    if (!title || !ingredients || !instructions) {
      return res.status(400).json({ error: 'Title, ingredients, and instructions are required' });
    }

    const sql = `
      INSERT INTO recipes (title, description, ingredients, instructions, prep_time, cook_time, servings)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [title, description, ingredients, instructions, prep_time, cook_time, servings];
    
    db.run(sql, params, function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        message: 'Recipe created successfully',
        data: { id: this.lastID }
      });
    });
  },

  // Update recipe
  updateRecipe: (req, res) => {
    const { id } = req.params;
    const { title, description, ingredients, instructions, prep_time, cook_time, servings } = req.body;
    
    const sql = `
      UPDATE recipes 
      SET title = COALESCE(?, title),
          description = COALESCE(?, description),
          ingredients = COALESCE(?, ingredients),
          instructions = COALESCE(?, instructions),
          prep_time = COALESCE(?, prep_time),
          cook_time = COALESCE(?, cook_time),
          servings = COALESCE(?, servings),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const params = [title, description, ingredients, instructions, prep_time, cook_time, servings, id];
    
    db.run(sql, params, function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Recipe not found' });
      }
      res.json({
        message: 'Recipe updated successfully',
        data: { id, changes: this.changes }
      });
    });
  },

  // Delete recipe
  deleteRecipe: (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM recipes WHERE id = ?';
    
    db.run(sql, [id], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Recipe not found' });
      }
      res.json({
        message: 'Recipe deleted successfully',
        data: { id, changes: this.changes }
      });
    });
  }
};

module.exports = recipeController;
