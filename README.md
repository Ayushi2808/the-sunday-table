<<<<<<< HEAD
# The Sunday Table – Community Recipe Sharing Platform

The Sunday Table is a full-stack community recipe-sharing platform where food enthusiasts can discover, share, and explore recipes. Users can contribute recipes, browse dishes by category, search using ingredients or cuisine, and interact with recipes through likes and an ingredient checklist.

Built as part of **Codenova Internship – Task 4: Community Recipe Sharing Platform**, this project focuses on recipe contributions, community interaction, and a responsive user experience.

## Live Demo

🚀 **Live Website:** Coming Soon

**Backend API:** Coming Soon

## Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Recipe Feed
![Recipe Feed](screenshots/recipe-feed.png)

### Create Recipe
![Share Recipe](screenshots/share-recipe.png)

### Recipe Details
![Recipe Details](screenshots/details-of-recipe.png)

### About
![About](screenshots/about.png)

## Features

- **Recipe Creation:** Create and share recipes with title, description, preparation time, cooking time, difficulty, ingredients, and cooking instructions.
- **Community Recipe Feed:** Explore recipes shared on the platform through recipe cards.
- **Category Filtering:** Filter recipes by Breakfast, Lunch, Dessert, and Vegan.
- **Search Functionality:** Search recipes dynamically by title, ingredient keyword, or cuisine type.
- **Recipe Details:** View complete recipe information, including ingredients and step-by-step instructions.
- **Ingredient Checklist:** Interactive checklist to mark ingredients while preparing a recipe.
- **Like Interaction:** Like or unlike recipes with dynamically updated like counts.
- **Recipe Management:** Delete recipes through the recipe interface.
- **Responsive Design:** Access the platform across desktop, tablet, and mobile screens.
- **Database Persistence:** Recipe information and interactions are stored in MongoDB Atlas.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios |
| Development Tools | VS Code, npm |
| Version Control | Git and GitHub |
| Deployment | Vercel (Frontend), Render (Backend) – planned |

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
│   ├── .env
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
│   ├── package.json
│   └── .env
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

## Installation & Setup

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
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

**Note:** Never commit `.env` files, MongoDB credentials, or other sensitive configuration values to GitHub.

## Database Architecture

The Sunday Table uses **MongoDB Atlas** as its cloud database and **Mongoose** for schema definition and database operations.

Recipe information is stored in the `recipes` collection.

Each recipe document contains fields such as:

| Field | Description |
|---|---|
| title | Name of the recipe |
| description | Recipe description |
| prepTime | Preparation time |
| cookTime | Cooking time |
| servings | Number of servings |
| difficulty | Recipe difficulty level |
| category | Recipe category |
| cuisine | Cuisine type |
| ingredients | List of recipe ingredients |
| instructions | Step-by-step cooking instructions |
| imageUrl | Recipe image URL |
| likes | Current number of likes |
| likedBy | Visitor IDs used to track likes |

Recipe creation, retrieval, updates, deletion, and like interactions are handled through the backend API and persisted in MongoDB.

## Application Architecture

The application follows a client-server architecture.

1. **Frontend:** React renders the recipe feed, creation form, search interface, category filters, and recipe details.
2. **API Communication:** Axios sends HTTP requests from the frontend to the Express backend.
3. **Routing:** Express routes direct requests to the appropriate controller functions.
4. **Controllers:** Controller functions handle recipe operations and application logic.
5. **Database:** Mongoose communicates with MongoDB Atlas to store and retrieve recipe information.
6. **Reactive Updates:** React state updates the recipe feed and like counters after successful API interactions without requiring a full page reload.

## API Overview

**Base URL:**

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

```http
PATCH /api/recipes/:id/like
```

**Request Body:**

```json
{
  "visitorId": "unique-browser-visitor-id"
}
```

The application uses a browser-generated visitor ID to track likes and prevent repeated likes from the same visitor.

## Deliverables & Acceptance Criteria

This project addresses the core requirements of Codenova Internship Task 4.

| Internship Requirement | Implementation |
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
| Deployment / walkthrough | Deployment in progress |

## Future Improvements

- User authentication and authorization.
- Individual recipe ownership and access control.
- Save favorite recipes to user profiles.
- Recipe ratings and community comments.
- Image upload functionality.
- Advanced filtering by cooking time and difficulty.

## GitHub Repository

**The Sunday Table – View Source Code**

https://github.com/Ayushi2808/the-sunday-table

## Author

**Ayushi Jain**

GitHub: https://github.com/Ayushi2808

---

*The Sunday Table – Good food. Shared stories.*
=======
# The Sunday Table – Community Recipe Sharing Platform

The Sunday Table is a full-stack community recipe-sharing platform where food enthusiasts can discover, share, and explore recipes. Users can contribute recipes, browse dishes by category, search using ingredients or cuisine, and interact with recipes through likes and an ingredient checklist.

Built as part of **Codenova Internship – Task 4: Community Recipe Sharing Platform**, this project focuses on recipe contributions, community interaction, and a responsive user experience.

## Live Demo

🚀 **Live Website:** Coming Soon

**Backend API:** Coming Soon

## Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Recipe Feed
![Recipe Feed](screenshots/recipe-feed.png)

### Create Recipe
![Share Recipe](screenshots/share-recipe.png)

### Recipe Details
![Recipe Details](screenshots/details-of-recipe.png)

### About
![About](screenshots/about.png)

## Features

- **Recipe Creation:** Create and share recipes with title, description, preparation time, cooking time, difficulty, ingredients, and cooking instructions.
- **Community Recipe Feed:** Explore recipes shared on the platform through recipe cards.
- **Category Filtering:** Filter recipes by Breakfast, Lunch, Dessert, and Vegan.
- **Search Functionality:** Search recipes dynamically by title, ingredient keyword, or cuisine type.
- **Recipe Details:** View complete recipe information, including ingredients and step-by-step instructions.
- **Ingredient Checklist:** Interactive checklist to mark ingredients while preparing a recipe.
- **Like Interaction:** Like or unlike recipes with dynamically updated like counts.
- **Recipe Management:** Delete recipes through the recipe interface.
- **Responsive Design:** Access the platform across desktop, tablet, and mobile screens.
- **Database Persistence:** Recipe information and interactions are stored in MongoDB Atlas.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios |
| Development Tools | VS Code, npm |
| Version Control | Git and GitHub |
| Deployment | Vercel (Frontend), Render (Backend) – planned |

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
│   ├── .env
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
│   ├── package.json
│   └── .env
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

## Installation & Setup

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
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

**Note:** Never commit `.env` files, MongoDB credentials, or other sensitive configuration values to GitHub.

## Database Architecture

The Sunday Table uses **MongoDB Atlas** as its cloud database and **Mongoose** for schema definition and database operations.

Recipe information is stored in the `recipes` collection.

Each recipe document contains fields such as:

| Field | Description |
|---|---|
| title | Name of the recipe |
| description | Recipe description |
| prepTime | Preparation time |
| cookTime | Cooking time |
| servings | Number of servings |
| difficulty | Recipe difficulty level |
| category | Recipe category |
| cuisine | Cuisine type |
| ingredients | List of recipe ingredients |
| instructions | Step-by-step cooking instructions |
| imageUrl | Recipe image URL |
| likes | Current number of likes |
| likedBy | Visitor IDs used to track likes |

Recipe creation, retrieval, updates, deletion, and like interactions are handled through the backend API and persisted in MongoDB.

## Application Architecture

The application follows a client-server architecture.

1. **Frontend:** React renders the recipe feed, creation form, search interface, category filters, and recipe details.
2. **API Communication:** Axios sends HTTP requests from the frontend to the Express backend.
3. **Routing:** Express routes direct requests to the appropriate controller functions.
4. **Controllers:** Controller functions handle recipe operations and application logic.
5. **Database:** Mongoose communicates with MongoDB Atlas to store and retrieve recipe information.
6. **Reactive Updates:** React state updates the recipe feed and like counters after successful API interactions without requiring a full page reload.

## API Overview

**Base URL:**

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

```http
PATCH /api/recipes/:id/like
```

**Request Body:**

```json
{
  "visitorId": "unique-browser-visitor-id"
}
```

The application uses a browser-generated visitor ID to track likes and prevent repeated likes from the same visitor.

## Deliverables & Acceptance Criteria

This project addresses the core requirements of Codenova Internship Task 4.

| Internship Requirement | Implementation |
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
| Deployment / walkthrough | Deployment in progress |

## Future Improvements

- User authentication and authorization.
- Individual recipe ownership and access control.
- Save favorite recipes to user profiles.
- Recipe ratings and community comments.
- Image upload functionality.
- Advanced filtering by cooking time and difficulty.

## GitHub Repository

**The Sunday Table – View Source Code**

https://github.com/Ayushi2808/the-sunday-table

## Author

**Ayushi Jain**

GitHub: https://github.com/Ayushi2808

---

*The Sunday Table – Good food. Shared stories.*
>>>>>>> 282861e (Add project screenshots and update README)
