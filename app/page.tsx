import { Header } from "@/components/header"
import { RecipeList } from "@/components/recipe-list"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Discover Delicious Recipes</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Explore our collection of recipes from around the world. Use filters to find the perfect dish for any
            occasion.
          </p>
        </div>
        <RecipeList />
      </main>
    </div>
  )
}
