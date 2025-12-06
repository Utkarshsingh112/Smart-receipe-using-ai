import { notFound } from "next/navigation"
import { RecipeDetail } from "@/components/recipe-detail"
import { Header } from "@/components/header"
import type { Recipe } from "@/lib/types"

interface RecipePageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: RecipePageProps) {
  const { id } = await params
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/recipes/${id}`, { cache: 'no-store' })
    if (!res.ok) {
      return { title: "Recipe Not Found" }
    }
    const recipe: Recipe = await res.json()
    return {
      title: `${recipe.name} | Smart Recipe Explorer`,
      description: `Learn how to make ${recipe.name}. ${recipe.cuisine} cuisine, ${recipe.prepTimeMinutes} minutes, ${recipe.difficulty} difficulty.`,
    }
  } catch {
    return { title: "Recipe Not Found" }
  }
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params
  let recipe: Recipe | null = null
  
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/recipes/${id}`, { cache: 'no-store' })
    if (res.ok) {
      recipe = await res.json()
    }
  } catch (error) {
    console.error('Error fetching recipe:', error)
  }

  if (!recipe) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <RecipeDetail recipe={recipe} />
      </main>
    </div>
  )
}
