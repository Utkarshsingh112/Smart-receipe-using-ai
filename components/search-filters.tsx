"use client"

import { useState } from "react"
import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { cuisines, allTags } from "@/lib/recipes-data"
import type { SearchFilters as SearchFiltersType } from "@/lib/types"

interface SearchFiltersProps {
  filters: SearchFiltersType
  onFiltersChange: (filters: SearchFiltersType) => void
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [localFilters, setLocalFilters] = useState<SearchFiltersType>(filters)

  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, query: value || undefined })
  }

  const handleCuisineChange = (value: string) => {
    onFiltersChange({ ...filters, cuisine: value === "all" ? undefined : value })
  }

  const handleDifficultyChange = (value: string) => {
    onFiltersChange({ ...filters, difficulty: value === "all" ? undefined : value })
  }

  const handleVegetarianChange = (checked: boolean) => {
    setLocalFilters({ ...localFilters, isVegetarian: checked ? true : undefined })
  }

  const handlePrepTimeChange = (value: number[]) => {
    setLocalFilters({ ...localFilters, maxPrepTime: value[0] })
  }

  const handleTagToggle = (tag: string) => {
    const currentTags = localFilters.tags || []
    const newTags = currentTags.includes(tag) ? currentTags.filter((t) => t !== tag) : [...currentTags, tag]
    setLocalFilters({ ...localFilters, tags: newTags.length > 0 ? newTags : undefined })
  }

  const applyFilters = () => {
    onFiltersChange({ ...filters, ...localFilters })
    setIsOpen(false)
  }

  const clearFilters = () => {
    const clearedFilters: SearchFiltersType = { query: filters.query }
    setLocalFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  const activeFilterCount = [
    filters.cuisine,
    filters.difficulty,
    filters.isVegetarian,
    filters.maxPrepTime,
    filters.tags?.length,
  ].filter(Boolean).length

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search recipes or ingredients..."
            value={filters.query || ""}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Select value={filters.cuisine || "all"} onValueChange={handleCuisineChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Cuisine" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cuisines</SelectItem>
              {cuisines.map((cuisine) => (
                <SelectItem key={cuisine} value={cuisine}>
                  {cuisine}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.difficulty || "all"} onValueChange={handleDifficultyChange}>
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filter Recipes</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="vegetarian" className="text-sm font-medium">
                    Vegetarian Only
                  </Label>
                  <Switch
                    id="vegetarian"
                    checked={localFilters.isVegetarian || false}
                    onCheckedChange={handleVegetarianChange}
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Max Prep Time: {localFilters.maxPrepTime || 120} min</Label>
                  <Slider
                    value={[localFilters.maxPrepTime || 120]}
                    onValueChange={handlePrepTimeChange}
                    max={120}
                    min={10}
                    step={5}
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Tags</Label>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={localFilters.tags?.includes(tag) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => handleTagToggle(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={applyFilters} className="flex-1">
                    Apply Filters
                  </Button>
                  <Button variant="outline" onClick={clearFilters}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  )
}
