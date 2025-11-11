const { test, expect } = require('@playwright/test');

test.describe('Recipe API Tests', () => {
  let createdRecipeId;

  test.beforeAll(async () => {
    // Clean up any existing test data if needed
  });

  test('GET / - should return API information', async ({ request }) => {
    const response = await request.get('/');
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data).toHaveProperty('message', 'Recipe API');
    expect(data).toHaveProperty('endpoints');
  });

  test('POST /api/recipes - should create a new recipe', async ({ request }) => {
    const newRecipe = {
      title: 'Test Chocolate Cake',
      description: 'A delicious chocolate cake recipe',
      ingredients: 'flour, sugar, cocoa powder, eggs, butter, milk',
      instructions: 'Mix ingredients and bake at 350F for 30 minutes',
      prep_time: 20,
      cook_time: 30,
      servings: 8
    };

    const response = await request.post('/api/recipes', {
      data: newRecipe
    });

    expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data).toHaveProperty('message', 'Recipe created successfully');
    expect(data.data).toHaveProperty('id');
    
    createdRecipeId = data.data.id;
  });

  test('POST /api/recipes - should fail without required fields', async ({ request }) => {
    const invalidRecipe = {
      title: 'Incomplete Recipe'
      // missing ingredients and instructions
    };

    const response = await request.post('/api/recipes', {
      data: invalidRecipe
    });

    expect(response.status()).toBe(400);
    const data = await response.json();
    expect(data).toHaveProperty('error');
  });

  test('GET /api/recipes - should return all recipes', async ({ request }) => {
    const response = await request.get('/api/recipes');
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data).toHaveProperty('message', 'success');
    expect(data).toHaveProperty('data');
    expect(Array.isArray(data.data)).toBeTruthy();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('GET /api/recipes/:id - should return a specific recipe', async ({ request }) => {
    const response = await request.get(`/api/recipes/${createdRecipeId}`);
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data).toHaveProperty('message', 'success');
    expect(data.data).toHaveProperty('id', createdRecipeId);
    expect(data.data).toHaveProperty('title', 'Test Chocolate Cake');
    expect(data.data).toHaveProperty('ingredients');
    expect(data.data).toHaveProperty('instructions');
  });

  test('GET /api/recipes/:id - should return 404 for non-existent recipe', async ({ request }) => {
    const response = await request.get('/api/recipes/99999');
    expect(response.status()).toBe(404);
    
    const data = await response.json();
    expect(data).toHaveProperty('error', 'Recipe not found');
  });

  test('PUT /api/recipes/:id - should update an existing recipe', async ({ request }) => {
    const updatedData = {
      title: 'Updated Chocolate Cake',
      prep_time: 25,
      servings: 10
    };

    const response = await request.put(`/api/recipes/${createdRecipeId}`, {
      data: updatedData
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data).toHaveProperty('message', 'Recipe updated successfully');
    
    // Verify the update
    const getResponse = await request.get(`/api/recipes/${createdRecipeId}`);
    const updatedRecipe = await getResponse.json();
    expect(updatedRecipe.data.title).toBe('Updated Chocolate Cake');
    expect(updatedRecipe.data.prep_time).toBe(25);
    expect(updatedRecipe.data.servings).toBe(10);
  });

  test('PUT /api/recipes/:id - should return 404 for non-existent recipe', async ({ request }) => {
    const response = await request.put('/api/recipes/99999', {
      data: { title: 'Non-existent' }
    });
    
    expect(response.status()).toBe(404);
    const data = await response.json();
    expect(data).toHaveProperty('error', 'Recipe not found');
  });

  test('DELETE /api/recipes/:id - should delete a recipe', async ({ request }) => {
    const response = await request.delete(`/api/recipes/${createdRecipeId}`);
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data).toHaveProperty('message', 'Recipe deleted successfully');
    
    // Verify deletion
    const getResponse = await request.get(`/api/recipes/${createdRecipeId}`);
    expect(getResponse.status()).toBe(404);
  });

  test('DELETE /api/recipes/:id - should return 404 for non-existent recipe', async ({ request }) => {
    const response = await request.delete('/api/recipes/99999');
    expect(response.status()).toBe(404);
    
    const data = await response.json();
    expect(data).toHaveProperty('error', 'Recipe not found');
  });

  test('POST /api/recipes - should create multiple recipes', async ({ request }) => {
    const recipes = [
      {
        title: 'Pasta Carbonara',
        description: 'Classic Italian pasta',
        ingredients: 'pasta, eggs, bacon, parmesan cheese',
        instructions: 'Cook pasta, mix with eggs and bacon',
        prep_time: 10,
        cook_time: 15,
        servings: 4
      },
      {
        title: 'Caesar Salad',
        description: 'Fresh salad with Caesar dressing',
        ingredients: 'romaine lettuce, croutons, parmesan, Caesar dressing',
        instructions: 'Toss all ingredients together',
        prep_time: 15,
        cook_time: 0,
        servings: 2
      }
    ];

    for (const recipe of recipes) {
      const response = await request.post('/api/recipes', {
        data: recipe
      });
      expect(response.status()).toBe(201);
    }

    // Verify all recipes were created
    const getResponse = await request.get('/api/recipes');
    const data = await getResponse.json();
    expect(data.data.length).toBeGreaterThanOrEqual(2);
  });
});
