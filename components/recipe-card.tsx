import { Clock, ChefHat, Leaf } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Recipe } from "@/lib/types"
import Link from "next/link"

interface RecipeCardProps {
  recipe: Recipe
}

const difficultyColors = {
  easy: "bg-accent text-accent-foreground",
  medium: "bg-primary/20 text-primary",
  hard: "bg-destructive/20 text-destructive",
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

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipe/${recipe.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
        <div className="relative aspect-4/3 overflow-hidden">
          <img
            src={recipeImages[recipe.id] || recipe.image}
            alt={recipe.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          {recipe.isVegetarian && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-accent text-accent-foreground">
                <Leaf className="w-3 h-3 mr-1" />
                Veg
              </Badge>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <Badge className={difficultyColors[recipe.difficulty]}>{recipe.difficulty}</Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {recipe.name}
          </h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {recipe.prepTimeMinutes} min
            </span>
            <span className="flex items-center gap-1">
              <ChefHat className="w-4 h-4" />
              {recipe.cuisine}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {recipe.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {recipe.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{recipe.tags.length - 3}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
