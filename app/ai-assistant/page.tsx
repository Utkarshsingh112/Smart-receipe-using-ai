import { Header } from "@/components/header"
import { AIAssistant } from "@/components/ai-assistant"

export const metadata = {
  title: "AI Assistant | Smart Recipe Explorer",
  description: "Get AI-powered recipe suggestions based on your available ingredients",
}

export default function AIAssistantPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-3 text-balance">AI Recipe Assistant</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Tell us what ingredients you have, and our AI will suggest delicious recipes you can make.
            </p>
          </div>
          <AIAssistant />
        </div>
      </main>
    </div>
  )
}
