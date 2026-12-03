
const express = require("express");
const router = express.Router();

const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  likeRecipe,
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
router.patch("/:id/like", likeRecipe);
module.exports = router;
