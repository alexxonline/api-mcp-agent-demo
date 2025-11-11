const express = require('express');
const recipeController = require('./recipeController');

const router = express.Router();

// GET all recipes
router.get('/recipes', recipeController.getAllRecipes);

// GET recipe by ID
router.get('/recipes/:id', recipeController.getRecipeById);

// POST create new recipe
router.post('/recipes', recipeController.createRecipe);

// PUT update recipe
router.put('/recipes/:id', recipeController.updateRecipe);

// DELETE recipe
router.delete('/recipes/:id', recipeController.deleteRecipe);

module.exports = router;
