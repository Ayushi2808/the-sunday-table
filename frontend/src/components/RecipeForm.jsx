
import { useState } from "react";
import API from "../services/api";

function RecipeForm({ onRecipeCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    prepTime: "",
    difficulty: "Easy",
    ingredients: "",
    instructions: "",
    category: "",
    cuisine: "",
    description: "",
    imageUrl: "",
    cookTime: "",
    servings: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const recipeData = {
        ...formData,
        prepTime: Number(formData.prepTime),
        cookTime: Number(formData.cookTime),
        servings: Number(formData.servings),
        ingredients: formData.ingredients
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        instructions: formData.instructions
          .split("\n")
          .map((step) => step.trim())
          .filter(Boolean),
      };

      const response = await API.post("/recipes", recipeData);

      // Send the newly created recipe to App.jsx
      onRecipeCreated(response.data.data);

      setMessage("Your recipe has been shared successfully!");

      setFormData({
        title: "",
        prepTime: "",
        difficulty: "Easy",
        ingredients: "",
        instructions: "",
        category: "",
        cuisine: "",
        description: "",
        imageUrl: "",
        cookTime: "",
        servings: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to share your recipe. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="recipe-form-section" id="share-recipe">
      <div className="recipe-form-heading">
        <span className="section-eyebrow">PASS IT AROUND</span>
        <h2>Share a <em>recipe.</em></h2>
        <p>
          Every good recipe deserves to be shared.
          Add yours to our table.
        </p>
      </div>

      <form className="recipe-form" onSubmit={handleSubmit}>
        <label>
          Recipe title
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Homemade Masala Dosa"
            required
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tell us about your recipe..."
            required
          />
        </label>

        <label>
          Preparation time (minutes)
          <input
            type="number"
            name="prepTime"
            min="0"
            value={formData.prepTime}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Cooking time (minutes)
          <input
            type="number"
            name="cookTime"
            min="0"
            value={formData.cookTime}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Servings
          <input
            type="number"
            name="servings"
            min="1"
            value={formData.servings}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Difficulty
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>

        <label>
          Category
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dessert">Dessert</option>
            <option value="Vegan">Vegan</option>
          </select>
        </label>

        <label>
          Cuisine
          <input
            type="text"
            name="cuisine"
            value={formData.cuisine}
            onChange={handleChange}
            placeholder="Indian, Italian, Chinese..."
            required
          />
        </label>

        <label>
          Ingredients (one per line)
          <textarea
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            placeholder={"2 cups flour\n1 cup milk\n1 teaspoon salt"}
            required
          />
        </label>

        <label>
          Cooking instructions (one step per line)
          <textarea
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
            placeholder={"Prepare the ingredients\nCook until ready\nServe hot"}
            required
          />
        </label>

        <label>
          Food image URL (optional)
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Paste an image URL"
          />
        </label>

        {message && <p className="form-success">{message}</p>}
        {error && <p className="form-error">{error}</p>}

        <button
          type="submit"
          className="primary-button"
          disabled={loading}
        >
          {loading ? "Sharing..." : "Share my recipe ↗"}
        </button>
      </form>
    </section>
  );
}

export default RecipeForm;
