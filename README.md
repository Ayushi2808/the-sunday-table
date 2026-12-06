# The Sunday Table – Community Recipe Sharing Platform

**Good food. Shared stories.**

The Sunday Table is a full-stack community recipe-sharing platform designed to bring food enthusiasts together. It allows users to discover recipes, share their own creations, explore dishes by category, search for recipes using ingredients or cuisine, and interact with the community through likes.

Built as part of **Codenova Internship – Task 4: Community Recipe Sharing Platform**, the project demonstrates full-stack development, REST API integration, database persistence, and responsive user interface design.

## Live Demo

- **Live Website:** [The Sunday Table](https://the-sunday-table-roan.vercel.app)
- **Backend API:** [The Sunday Table API](https://the-sunday-table.onrender.com)
- **GitHub Repository:** [View Source Code](https://github.com/Ayushi2808/the-sunday-table)

## Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Recipe Feed
![Recipe Feed](screenshots/recipe-feed.png)

### Share a Recipe
![Share Recipe](screenshots/share-recipe.png)

### Recipe Details
![Recipe Details](screenshots/details-of-recipe.png)

### About Section
![About](screenshots/about.png)

## Features

- **Recipe Creation:** Share recipes with titles, descriptions, preparation and cooking times, difficulty levels, ingredients, and cooking instructions.
- **Community Recipe Feed:** Explore recipes displayed in an organized card-based layout.
- **Category Filtering:** Browse recipes by Breakfast, Lunch, Dessert, and Vegan categories.
- **Search Functionality:** Search dynamically by recipe title, ingredient, or cuisine.
- **Recipe Details:** View complete recipe information, including ingredients and step-by-step instructions.
- **Ingredient Checklist:** Interactively check off ingredients while preparing a recipe.
- **Like Interaction:** Like or unlike recipes with dynamically updated like counts.
- **Recipe Management:** Delete recipes through the recipe interface.
- **Responsive Design:** Optimized for desktop, tablet, and mobile screens.
- **Database Persistence:** Recipe information and interactions are stored in MongoDB Atlas.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios |
| Deployment | Vercel (Frontend), Render (Backend) |
| Version Control | Git and GitHub |
| Development Tools | VS Code, npm |

## Project Structure

```text
the-sunday-table/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── recipeController.js
│   ├── models/
│   │   └── Recipe.js
│   ├── routes/
│   │   └── recipeRoutes.js
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   │   └── RecipeForm.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── screenshots/
│   ├── about.png
│   ├── details-of-recipe.png
│   ├── homepage.png
│   ├── recipe-feed.png
│   └── share-recipe.png
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Ayushi2808/the-sunday-table.git
cd the-sunday-table
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend development server:

```bash
npm run dev
```

Backend runs locally at:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs locally at:

```text
http://localhost:5173
```

**Note:** Never commit `.env` files, database credentials, or other sensitive configuration values to GitHub.

## Database Architecture

The application uses **MongoDB Atlas** as its cloud database and **Mongoose** for schema definition and database operations.

Recipe information is stored in the `recipes` collection.

Each recipe document contains fields such as:

| Field | Description |
|---|---|
| title | Recipe name |
| description | Recipe description |
| prepTime | Preparation time |
| cookTime | Cooking time |
| servings | Number of servings |
| difficulty | Recipe difficulty level |
| category | Recipe category |
| cuisine | Cuisine type |
| ingredients | List of ingredients |
| instructions | Step-by-step cooking instructions |
| imageUrl | Recipe image URL |
| likes | Current number of likes |
| likedBy | Visitor IDs used to track likes |

Recipe creation, retrieval, updates, deletion, and like interactions are handled through the backend API and persisted in MongoDB.

## Application Architecture

The application follows a client-server architecture.

1. **Frontend:** React renders the recipe feed, recipe creation form, search interface, category filters, and recipe details.
2. **API Communication:** Axios sends HTTP requests from the frontend to the Express backend.
3. **Routing:** Express routes incoming requests to the appropriate controller functions.
4. **Controllers:** Controller functions handle recipe operations and application logic.
5. **Database:** Mongoose communicates with MongoDB Atlas to store and retrieve recipe information.
6. **Reactive Updates:** React state updates the recipe feed and like counters after successful API interactions without requiring a full page reload.

## API Overview

**Production Base URL:**

```text
https://the-sunday-table.onrender.com/api
```

**Local Base URL:**

```text
http://localhost:5000/api
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/recipes` | Retrieve all recipes |
| GET | `/recipes/:id` | Retrieve a recipe by ID |
| POST | `/recipes` | Create a new recipe |
| PUT | `/recipes/:id` | Update an existing recipe |
| DELETE | `/recipes/:id` | Delete a recipe |
| PATCH | `/recipes/:id/like` | Like or unlike a recipe |

### Like API

**Endpoint:**

```text
PATCH /api/recipes/:id/like
```

**Request Body:**

```json
{
  "visitorId": "unique-browser-visitor-id"
}
```

The application uses a browser-generated visitor ID to track likes and prevent repeated likes from the same visitor.

## Internship Deliverables and Acceptance Criteria

This project addresses the core requirements of Codenova Internship Task 4.

| Requirement | Implementation Status |
|---|---|
| Recipe creation form | Implemented |
| Recipe feed with category tags | Implemented |
| Recipe detail view | Implemented |
| Ingredient checklist | Implemented |
| Like/favorite counter | Implemented |
| Search by title | Implemented |
| Search by ingredient | Implemented |
| Search by cuisine | Implemented |
| Category filtering | Implemented |
| Database persistence | MongoDB Atlas |
| Reactive interactions | React state and API updates |
| Full-stack source code | GitHub repository |
| Live deployment | Vercel and Render |

## Future Improvements

- User authentication and authorization.
- Individual recipe ownership and access control.
- Saving favorite recipes to user profiles.
- Recipe ratings and community comments.
- Image upload functionality.
- Advanced filtering by cooking time and difficulty.

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend communicates with the deployed backend through the `VITE_API_URL` environment variable.

## Author

**Ayushi Jain**

- [GitHub](https://github.com/Ayushi2808)

---

*The Sunday Table – Good food. Shared stories.*
