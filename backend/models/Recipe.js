
const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    ingredients: {
      type: [String],
      required: true,
    },

    instructions: {
      type: [String],
      required: true,
    },

    prepTime: {
      type: Number,
      required: true,
    },

    cookTime: {
      type: Number,
      required: true,
    },

    servings: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    cuisine: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },

    imageUrl: {
      type: String,
      default: "",
    },

    author: {
      type: String,
      default: "The Sunday Table",
    },
    likes: {
  type: Number,
  default: 0,
},
likedBy: {
  type: [String],
  default: [],
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Recipe", recipeSchema);
