
import "./App.css";

function App() {
  return (
    <div className="website">
      <header className="navbar">
        <a href="/" className="brand">
          <span className="brand-icon">✳</span>
          <span>The Sunday Table</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#recipes">Discover Recipes</a>
          <a href="#about">Our Story</a>
        </nav>

        <a href="#recipes" className="nav-button">
          Explore Recipes <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              A LITTLE INSPIRATION FOR YOUR TABLE
            </span>

            <h1>
              Good food.
              <br />
              <em>Shared stories.</em>
            </h1>

            <p className="hero-description">
              A place for recipes worth remembering, meals
              worth sharing, and stories that bring us together.
            </p>

            <div className="hero-actions">
              <a href="#recipes" className="primary-button">
                Find your next favourite <span>↗</span>
              </a>
              <a href="#about" className="text-link">
                Get to know us →
              </a>
            </div>

            <div className="hero-note">
              <span>✳</span>
              Made with love, served with stories.
            </div>
          </div>

          <div className="hero-gallery">
            <div className="gallery-main">
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000&auto=format&fit=crop&q=85"
                alt="A colourful spread of fresh food"
              />
              <span className="photo-label">
                FRESH FROM THE KITCHEN
              </span>
            </div>

            <div className="gallery-side">
              <div className="gallery-small">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&auto=format&fit=crop&q=85"
                  alt="A beautifully plated homemade meal"
                />
              </div>

              <div className="gallery-small second-photo">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&auto=format&fit=crop&q=85"
                  alt="Freshly baked bread"
                />
              </div>
            </div>

            <div className="gallery-note">
              <span>✳</span>
              <div>
                <strong>A table full of stories</strong>
                <small>Gather around something good.</small>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
