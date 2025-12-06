import dotenv from "dotenv"
import { resolve } from "path"

// Load environment variables from .env.local BEFORE importing other modules
dotenv.config({ path: resolve(process.cwd(), ".env.local") })

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seed...")

    // Import after dotenv is loaded
    const { default: connectDB } = await import("../lib/mongodb")
    const { default: RecipeModel } = await import("../lib/models/Recipe")
    const { recipes } = await import("../lib/recipes-data")

    // Connect to MongoDB
    await connectDB()
    console.log("✅ Connected to MongoDB")

    // Clear existing recipes
    await RecipeModel.deleteMany({})
    console.log("🗑️  Cleared existing recipes")

    // Insert seed data
    const insertedRecipes = await RecipeModel.insertMany(recipes)
    console.log(`✅ Inserted ${insertedRecipes.length} recipes`)

    console.log("🎉 Database seeded successfully!")
    process.exit(0)
  } catch (error) {
    console.error("❌ Error seeding database:", error)
    process.exit(1)
  }
}

seedDatabase()
