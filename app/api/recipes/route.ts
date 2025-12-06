import { type NextRequest, NextResponse } from "next/server"
import type { SearchFilters } from "@/lib/types"
import connectDB from "@/lib/mongodb"
import RecipeModel from "@/lib/models/Recipe"

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const searchParams = request.nextUrl.searchParams

    const filters: SearchFilters = {
      query: searchParams.get("query") || undefined,
      cuisine: searchParams.get("cuisine") || undefined,
      isVegetarian:
        searchParams.get("isVegetarian") === "true"
          ? true
          : searchParams.get("isVegetarian") === "false"
            ? false
            : undefined,
      maxPrepTime: searchParams.get("maxPrepTime") ? Number.parseInt(searchParams.get("maxPrepTime")!) : undefined,
      difficulty: searchParams.get("difficulty") || undefined,
      tags: searchParams.get("tags") ? searchParams.get("tags")!.split(",") : undefined,
      ingredients: searchParams.get("ingredients") ? searchParams.get("ingredients")!.split(",") : undefined,
    }

    const query: any = {}

    if (filters.query) {
      query.$text = { $search: filters.query }
    }

    if (filters.cuisine) {
      query.cuisine = new RegExp(`^${filters.cuisine}$`, "i")
    }

    if (filters.isVegetarian !== undefined) {
      query.isVegetarian = filters.isVegetarian
    }

    if (filters.maxPrepTime) {
      query.prepTimeMinutes = { $lte: filters.maxPrepTime }
    }

    if (filters.difficulty) {
      query.difficulty = filters.difficulty
    }

    if (filters.tags && filters.tags.length > 0) {
      query.tags = { $in: filters.tags }
    }

    if (filters.ingredients && filters.ingredients.length > 0) {
      query.ingredients = {
        $in: filters.ingredients.map((ing) => new RegExp(ing, "i")),
      }
    }

    const recipes = await RecipeModel.find(query).lean()

    return NextResponse.json(recipes)
  } catch (error) {
    console.error("Error fetching recipes:", error)
    return NextResponse.json({ error: "Failed to fetch recipes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const recipe = await RecipeModel.create(body)

    return NextResponse.json(recipe, { status: 201 })
  } catch (error) {
    console.error("Error creating recipe:", error)
    return NextResponse.json({ error: "Failed to create recipe" }, { status: 500 })
  }
}
