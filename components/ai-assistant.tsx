"use client"

import type React from "react"

import { useState } from "react"
import { Sparkles, Plus, X, Loader2, ChefHat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { API_ENDPOINTS } from "@/lib/api-config"

const popularIngredients = [
  "chicken",
  "tomato",
  "onion",
  "garlic",
  "rice",
  "pasta",
  "eggs",
  "cheese",
  "butter",
  "cream",
  "paneer",
  "potato",
]

export function AIAssistant() {
  const [ingredients, setIngredients] = useState<string[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const addIngredient = (ingredient: string) => {
    const trimmed = ingredient.trim().toLowerCase()
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed])
      setInputValue("")
    }
  }

  const removeIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter((i) => i !== ingredient))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addIngredient(inputValue)
    }
  }

  const handleSubmit = async () => {
    if (ingredients.length === 0) {
      setError("Please add at least one ingredient")
      return
    }

    setIsLoading(true)
    setError(null)
    setSuggestion(null)

    try {
      const response = await fetch(API_ENDPOINTS.aiSuggest, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      })

      const data = await response.json()

      if (data.error) {
        setError(data.error)
      } else {
        setSuggestion(data.suggestion)
      }
    } catch (err) {
      setError("Failed to get suggestions. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const clearAll = () => {
    setIngredients([])
    setSuggestion(null)
    setError(null)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChefHat className="h-5 w-5 text-primary" />
            What ingredients do you have?
          </CardTitle>
          <CardDescription>Add ingredients from your kitchen and get personalized recipe suggestions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Type an ingredient and press Enter..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1"
            />
            <Button onClick={() => addIngredient(inputValue)} disabled={!inputValue.trim()}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {ingredients.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ingredient) => (
                <Badge key={ingredient} variant="secondary" className="pl-3 pr-1 py-1 text-sm flex items-center gap-1">
                  {ingredient}
                  <button onClick={() => removeIngredient(ingredient)} className="ml-1 p-0.5 hover:bg-muted rounded">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              <Button variant="ghost" size="sm" onClick={clearAll} className="text-muted-foreground">
                Clear all
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Quick add popular ingredients:</p>
            <div className="flex flex-wrap gap-2">
              {popularIngredients
                .filter((ing) => !ingredients.includes(ing))
                .slice(0, 8)
                .map((ingredient) => (
                  <Badge
                    key={ingredient}
                    variant="outline"
                    className="cursor-pointer hover:bg-secondary transition-colors"
                    onClick={() => addIngredient(ingredient)}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    {ingredient}
                  </Badge>
                ))}
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button
            onClick={handleSubmit}
            disabled={isLoading || ingredients.length === 0}
            className="w-full gap-2"
            size="lg"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {isLoading ? "Generating suggestions..." : "Get Recipe Suggestions"}
          </Button>
        </CardContent>
      </Card>

      {suggestion && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Recipe Suggestions
            </CardTitle>
            <CardDescription>Based on: {ingredients.join(", ")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap">{suggestion}</div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
