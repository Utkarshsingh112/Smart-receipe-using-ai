export interface Recipe {
  id: string
  name: string
  cuisine: string
  isVegetarian: boolean
  prepTimeMinutes: number
  ingredients: string[]
  difficulty: "easy" | "medium" | "hard"
  instructions: string
  tags: string[]
  image?: string
}

export interface SearchFilters {
  query?: string
  cuisine?: string
  isVegetarian?: boolean
  maxPrepTime?: number
  difficulty?: string
  tags?: string[]
  ingredients?: string[]
}
