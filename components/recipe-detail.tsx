"use client"

import { useState } from "react"
import { ArrowLeft, Clock, ChefHat, Leaf, Users, Sparkles, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Recipe } from "@/lib/types"
import { API_ENDPOINTS } from "@/lib/api-config"

interface RecipeDetailProps {
  recipe: Recipe
}

const recipeImages: Record<string, string> = {
  rec_101: "/paneer-butter-masala-indian-curry.jpg",
  rec_102: "/spaghetti-carbonara-pasta.jpg",
  rec_103: "/vegetable-stir-fry-chinese.jpg",
  rec_104: "/chicken-tikka-masala.png",
  rec_105: "/caesar-salad-fresh.jpg",
  rec_106: "/pad-thai-noodles.png",
  rec_107: "/mushroom-risotto-italian.jpg",
  rec_108: "/tacos-al-pastor-mexican.jpg",
  rec_109: "/greek-salad-feta.jpg",
  rec_110: "/butter-chicken-indian.jpg",
  rec_111: "/avocado-toast-egg.png",
  rec_112: "/beef-pho-vietnamese-soup.jpg",
}

const difficultyColors = {
  easy: "bg-accent text-accent-foreground",
  medium: "bg-primary/20 text-primary",
  hard: "bg-destructive/20 text-destructive",
}

export function RecipeDetail({ recipe }: RecipeDetailProps) {
  const [isSimplifying, setIsSimplifying] = useState(false)
  const [simplifiedInstructions, setSimplifiedInstructions] = useState<string | null>(null)

  const handleSimplify = async () => {
    setIsSimplifying(true)
    try {
      const response = await fetch(API_ENDPOINTS.aiSimplify, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instructions: recipe.instructions,
          recipeName: recipe.name,
        }),
      })
      const data = await response.json()
      if (data.simplified) {
        setSimplifiedInstructions(data.simplified)
      }
    } catch (error) {
      console.error("Failed to simplify:", error)
    } finally {
      setIsSimplifying(false)
    }
  }

  const instructionSteps = recipe.instructions
    .split(/Step \d+:/)
    .filter((step) => step.trim())
    .map((step) => step.trim())

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Recipes
      </Link>

      <div className="grid gap-8 md:grid-cols-[1fr,300px]">
        <div className="space-y-6">
          <div className="relative aspect-video rounded-xl overflow-hidden">
            <img
              src={recipeImages[recipe.id] || recipe.image}
              alt={recipe.name}
              className="object-cover w-full h-full"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {recipe.isVegetarian && (
                <Badge className="bg-accent text-accent-foreground">
                  <Leaf className="w-3 h-3 mr-1" />
                  Vegetarian
                </Badge>
              )}
              <Badge className={difficultyColors[recipe.difficulty]}>{recipe.difficulty}</Badge>
              <Badge variant="outline">{recipe.cuisine}</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{recipe.name}</h1>
            <div className="flex flex-wrap gap-4 text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {recipe.prepTimeMinutes} minutes
              </span>
              <span className="flex items-center gap-2">
                <ChefHat className="h-5 w-5" />
                {recipe.difficulty} level
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Serves 2-4
              </span>
            </div>
          </div>

          <Separator />

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Instructions</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSimplify}
                disabled={isSimplifying}
                className="gap-2 bg-transparent"
              >
                {isSimplifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Simplify with AI
              </Button>
            </CardHeader>
            <CardContent>
              {simplifiedInstructions ? (
                <div className="space-y-4">
                  <div className="p-4 bg-accent/30 rounded-lg border border-accent">
                    <p className="text-sm font-medium text-accent-foreground mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      AI Simplified Version
                    </p>
                    <div className="prose prose-sm max-w-none whitespace-pre-wrap">{simplifiedInstructions}</div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSimplifiedInstructions(null)}>
                    Show Original
                  </Button>
                </div>
              ) : (
                <ol className="space-y-4">
                  {instructionSteps.map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <p className="pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="capitalize">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {recipe.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
