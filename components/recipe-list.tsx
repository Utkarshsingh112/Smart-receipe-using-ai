"use client"

import { useState } from "react"
import useSWR from "swr"
import { RecipeCard } from "./recipe-card"
import { SearchFilters } from "./search-filters"
import type { Recipe, SearchFilters as SearchFiltersType } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"
import { API_ENDPOINTS } from "@/lib/api-config"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function buildQueryString(filters: SearchFiltersType): string {
  const params = new URLSearchParams()
  if (filters.query) params.set("query", filters.query)
  if (filters.cuisine) params.set("cuisine", filters.cuisine)
  if (filters.isVegetarian !== undefined) params.set("isVegetarian", String(filters.isVegetarian))
  if (filters.maxPrepTime) params.set("maxPrepTime", String(filters.maxPrepTime))
  if (filters.difficulty) params.set("difficulty", filters.difficulty)
  if (filters.tags?.length) params.set("tags", filters.tags.join(","))
  if (filters.ingredients?.length) params.set("ingredients", filters.ingredients.join(","))
  return params.toString()
}

export function RecipeList() {
  const [filters, setFilters] = useState<SearchFiltersType>({})
  const queryString = buildQueryString(filters)

  const {
    data: recipes,
    isLoading,
    error,
  } = useSWR<Recipe[]>(`${API_ENDPOINTS.recipes}${queryString ? `?${queryString}` : ""}`, fetcher)

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Failed to load recipes. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SearchFilters filters={filters} onFiltersChange={setFilters} />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-4/3 rounded-lg" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : recipes && recipes.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            Showing {recipes.length} recipe{recipes.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No recipes found matching your criteria.</p>
          <button onClick={() => setFilters({})} className="mt-2 text-primary hover:underline">
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}
