import mongoose, { Schema, Model } from "mongoose"
import type { Recipe } from "../types"

// Mongoose schema for Recipe
const RecipeSchema = new Schema<Recipe>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      index: true,
    },
    cuisine: {
      type: String,
      required: true,
      index: true,
    },
    isVegetarian: {
      type: Boolean,
      required: true,
      index: true,
    },
    prepTimeMinutes: {
      type: Number,
      required: true,
      index: true,
    },
    ingredients: {
      type: [String],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
      index: true,
    },
    instructions: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      required: true,
      index: true,
    },
    image: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  },
)

// Create text index for search functionality
RecipeSchema.index({ name: "text", ingredients: "text", tags: "text" })

// Prevent model recompilation during hot reload in development
const RecipeModel: Model<Recipe> =
  mongoose.models.Recipe || mongoose.model<Recipe>("Recipe", RecipeSchema)

export default RecipeModel
