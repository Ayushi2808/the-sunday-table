
import { useEffect, useState } from "react";
import "./App.css";
import API from "./services/api";
import RecipeForm from "./components/RecipeForm";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [checkedIngredients, setCheckedIngredients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  // Create or retrieve a unique visitor ID

const filteredRecipes = recipes.filter((recipe) => {
  const search = searchTerm.toLowerCase().trim();

  const matchesSearch =
    recipe.title?.toLowerCase().includes(search) ||
    recipe.cuisine?.toLowerCase().includes(search) ||
    recipe.ingredients?.some((ingredient) =>
      ingredient.toLowerCase().includes(search)
    );

  const matchesCategory =
    activeCategory === "All" ||
    recipe.category?.toLowerCase() === activeCategory.toLowerCase();

  return matchesSearch && matchesCategory;
});
  const [visitorId] = useState(() => {
    let id = localStorage.getItem("sundayTableVisitorId");

    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("sundayTableVisitorId", id);
    }

    return id;
  });

  // Like or unlike a recipe
  const handleLike = async (recipeId) => {
    try {
      const response = await API.patch(`/recipes/${recipeId}/like`, {
        visitorId,
      });

      const updatedRecipe = response.data.data;

      setRecipes((previous) =>
        previous.map((recipe) =>
          recipe._id === recipeId ? updatedRecipe : recipe
        )
      );

      setSelectedRecipe((previous) =>
        previous?._id === recipeId ? updatedRecipe : previous
      );
    } catch (error) {
      console.error("Unable to update like:", error);
    }
  };

  const handleDelete = async (recipeId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this recipe?"
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`/recipes/${recipeId}`);

    setRecipes((previous) =>
      previous.filter((recipe) => recipe._id !== recipeId)
    );

    setSelectedRecipe(null);
    setCheckedIngredients([]);

    alert("Recipe deleted successfully!");
  } catch (error) {
    console.error("Unable to delete recipe:", error);
    alert(
      error.response?.data?.message ||
      "Unable to delete recipe. Please try again."
    );
  }
};

  // Fetch recipes from backend
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await API.get("/recipes");
        setRecipes(response.data.data);
      } catch (err) {
        console.error("Error fetching recipes:", err);
        setError("Unable to load recipes. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  return (
    <div className="website">

      {/* Navigation */}
      <header className="navbar">
        <a href="/" className="brand">
          <span className="brand-icon">✳</span>
          The Sunday Table
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#recipes">Discover Recipes</a>
          <a href="#about">Our Story</a>
          <a href="#share-recipe">Share a Recipe</a>
        </nav>

        <a href="#recipes" className="nav-button">
          Explore Recipes <span>↗</span>
        </a>
      </header>

      <main>

        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">

            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              RECIPES MADE TO BE SHARED
            </div>

            <h1>
              Good food,
              <br />
              <em>good company.</em>
            </h1>

            <p className="hero-description">
              Discover recipes worth remembering, explore
              flavours from around the world, and share
              the stories behind every meal.
            </p>

            <div className="hero-actions">
              <a href="#recipes" className="primary-button">
                Explore the recipes <span>↗</span>
              </a>

              <a href="#about" className="text-link">
                Our little story <span>→</span>
              </a>
            </div>

            <div className="hero-footer">
              <span className="footer-star">✳</span>
              <span>
                Gather around. There's always room for one more.
              </span>
            </div>

          </div>

          {/* Food Photography */}
          <div className="hero-visual">

            <div className="photo-main">
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&auto=format&fit=crop&q=85"
                alt="A colourful spread of fresh homemade food"
              />

              <div className="photo-overlay">
                <span>THE ART OF EVERYDAY COOKING</span>
                <p>Made with a little extra love.</p>
              </div>
            </div>

            <div className="photo-top">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&auto=format&fit=crop&q=85"
                alt="A beautifully prepared homemade meal"
              />
            </div>

            <div className="photo-bottom">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&auto=format&fit=crop&q=85"
                alt="Freshly baked artisan bread"
              />
            </div>

            <div className="visual-stamp">
              <span>✳</span>
              <p>COOK</p>
              <p>SHARE</p>
              <p>REPEAT</p>
            </div>

          </div>
        </section>

        {/* Featured Recipes Section */}
        <section className="featured-section" id="recipes">

          <div className="section-heading">
            <div>
              <span className="section-eyebrow">
                A LITTLE SOMETHING FOR EVERYONE
              </span>

              <h2>
                A few <em>favourites.</em>
              </h2>
            </div>

            <p>
              From comforting classics to something new,
              find a dish that makes your day a little more special.
            </p>
          </div>

          {/* Recipe Search */}
<div className="recipe-search">
  <input
    type="text"
    placeholder="Search by recipe, ingredient or cuisine..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>

{/* Category Filters */}
<div className="category-filters">
  {["All", "Breakfast", "Lunch", "Dessert", "Vegan"].map((category) => (
    <button
      key={category}
      type="button"
      className={activeCategory === category ? "active" : ""}
      onClick={() => setActiveCategory(category)}
    >
      {category}
    </button>
  ))}
</div>

          {/* Recipe Cards */}
          <div className="recipe-grid">
            {loading ? (
              <p>Loading recipes...</p>
            ) : error ? (
              <p>{error}</p>
            ) : recipes.length === 0 ? (
  <p>
    No recipes available yet. Be the first to share one!
  </p>
) : filteredRecipes.length === 0 ? (
  <p>No recipes found. Try another search.</p>
) : (
  filteredRecipes.map((recipe) => (
                <article
                  className="recipe-card"
                  key={recipe._id}
                  onClick={() => {
                    setSelectedRecipe(recipe);
                    setCheckedIngredients([]);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="recipe-image">
                    <img
  src={
    recipe.imageUrl ||
    "https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
  }
  alt={recipe.title}
/>

                    <span className="recipe-tag">
                      {recipe.cuisine}
                    </span>
                  </div>

                  <div className="recipe-info">
                    <span className="recipe-category">
                      {recipe.category}
                    </span>

                    <h3>{recipe.title}</h3>

                    <p>{recipe.description}</p>

                    <div className="recipe-meta">
                      <span>
                        ◷ {recipe.prepTime + recipe.cookTime} min
                      </span>

                      <span>{recipe.difficulty}</span>
                    </div>

                    {/* Card Like Button */}
                    <button
                      type="button"
                      className="recipe-card-like"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(recipe._id);
                      }}
                    >
                      {recipe.likedBy?.includes(visitorId) ? "♥" : "♡"}
                      {" "}{recipe.likes || 0} Likes
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Recipe Detail Modal */}
          {selectedRecipe && (
            <div
              className="recipe-modal-overlay"
              onClick={() => {
                setSelectedRecipe(null);
                setCheckedIngredients([]);
              }}
            >
              <div
                className="recipe-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="recipe-modal-close"
                  onClick={() => {
                    setSelectedRecipe(null);
                    setCheckedIngredients([]);
                  }}
                >
                  ×
                </button>

                <img
  src={
    selectedRecipe.imageUrl ||
    "https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
  }
  alt={selectedRecipe.title}
  className="recipe-modal-image"
/>

                <div className="recipe-modal-content">

                  <span className="recipe-category">
                    {selectedRecipe.category} · {selectedRecipe.cuisine}
                  </span>

                  <h2>{selectedRecipe.title}</h2>

                  <p>{selectedRecipe.description}</p>

                  <div className="recipe-detail-meta">
                    <span>
                      Preparation: {selectedRecipe.prepTime} min
                    </span>

                    <span>
                      Cooking: {selectedRecipe.cookTime} min
                    </span>

                    <span>
                      Serves: {selectedRecipe.servings}
                    </span>

                    <span>{selectedRecipe.difficulty}</span>
                  </div>

                  {/* Modal Like / Unlike Button */}
                  <div className="recipe-like-section">
                    <button
                      type="button"
                      className="recipe-like-button"
                      onClick={() => handleLike(selectedRecipe._id)}
                    >
                      {selectedRecipe.likedBy?.includes(visitorId)
                        ? "♥"
                        : "♡"}

                      {" "}{selectedRecipe.likes || 0} Likes

                      {selectedRecipe.likedBy?.includes(visitorId)
                        ? " · Unlike"
                        : " · Like"}
                    </button>
                  </div>

                  {/* Delete Recipe Button */}
<div className="recipe-delete-section">
  <button
    type="button"
    className="recipe-delete-button"
    onClick={() => handleDelete(selectedRecipe._id)}
  >
    Delete Recipe
  </button>
</div>

                  {/* Ingredients Checklist */}
                  <h3>Ingredients</h3>

                  <div className="ingredient-list">
                    {selectedRecipe.ingredients.map(
                      (ingredient, index) => (
                        <label
                          key={index}
                          className="ingredient-item"
                        >
                          <input
                            type="checkbox"
                            checked={checkedIngredients.includes(index)}
                            onChange={() => {
                              setCheckedIngredients((previous) =>
                                previous.includes(index)
                                  ? previous.filter(
                                      (item) => item !== index
                                    )
                                  : [...previous, index]
                              );
                            }}
                          />

                          <span>{ingredient}</span>
                        </label>
                      )
                    )}
                  </div>

                  {/* Cooking Instructions */}
                  <h3>Cooking Instructions</h3>

                  <ol className="instruction-list">
                    {selectedRecipe.instructions.map(
                      (step, index) => (
                        <li key={index}>{step}</li>
                      )
                    )}
                  </ol>

                </div>
              </div>
            </div>
          )}

          <div className="featured-footer">
            <a href="#recipes" className="discover-link">
              Discover all recipes <span>↗</span>
            </a>
          </div>

        </section>

      {/* Share a Recipe */}
      <RecipeForm
  onRecipeCreated={(newRecipe) => {
    setRecipes((previous) => [newRecipe, ...previous]);
  }}
/>
        

        {/* Our Story */}
        <section className="story-section" id="about">

          <div className="story-photo-wrap">
            <img
              src="https://images.squarespace-cdn.com/content/v1/5e976b23507ded4b22494593/1607976128978-5YCXLU6HURSW0HUCZA5D/Feed%2BYour%2BPeople%2BDal"
              alt="People sharing a homemade Indian meal"
              className="story-photo"
            />

            <div className="photo-caption">
              <span>✳</span>
              <p>
                THE BEST THINGS
                <br />
                ARE SHARED
              </p>
            </div>

            <span className="photo-index">
              01 — THE SUNDAY TABLE
            </span>
          </div>

          <div className="story-content">

            <span className="story-eyebrow">
              <span></span> MORE THAN JUST FOOD
            </span>

            <h2>
              Some memories
              <br />
              are made around
              <br />
              <em>the table.</em>
            </h2>

            <p className="story-intro">
              Think about it. Some of your favourite moments
              probably happened over a meal.
            </p>

            <p>
              The extra roti someone saved for you. The recipe
              your mother makes without measuring a single
              ingredient. The laughter that lasts long after
              the plates are empty.
            </p>

            <p>
              That's what The Sunday Table is about. A place
              to discover something delicious, preserve the
              recipes we grew up with, and share the ones
              we'll remember tomorrow.
            </p>

            <div className="story-quote">
              "Because every recipe has a story.
              And every story deserves to be shared."
            </div>

            <a href="#recipes" className="story-link">
              FIND SOMETHING TO COOK <span>↗</span>
            </a>

          </div>
        </section>

      </main>
    </div>
  );
}

export default App;


