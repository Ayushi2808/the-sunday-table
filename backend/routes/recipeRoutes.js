
const express = require("express");
const router = express.Router();

const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
} = require("../controllers/recipeController");

// Get all recipes and create a recipe
router.route("/")
  .get(getRecipes)
  .post(createRecipe);

// Get, update and delete a specific recipe
router.route("/:id")
  .get(getRecipeById)
  .put(updateRecipe)
  .delete(deleteRecipe);

module.exports = router;
