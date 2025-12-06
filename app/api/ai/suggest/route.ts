import { GoogleGenerativeAI } from "@google/generative-ai";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { ingredients } = await request.json();

    if (!ingredients || ingredients.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one ingredient" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
      console.error("Google API key is not configured");
      return NextResponse.json(
        { error: "API key not configured. Please check your .env.local file" },
        { status: 500 }
      );
    }

    console.log("Initializing Gemini AI with API key:", apiKey.substring(0, 10) + "...");

    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Use gemini-2.0-flash - available for v1 API
    const model = genAI.getGenerativeModel({ 
      model: "models/gemini-2.0-flash"
    });

    const prompt = `You are a helpful cooking assistant. Based on these available ingredients: ${ingredients.join(", ")}, suggest 3 recipe ideas. For each recipe, provide:
1. Recipe name
2. Brief description (1-2 sentences)
3. Estimated cooking time
4. Difficulty level (easy, medium, hard)

Format your response as a clean, readable list. Be creative but practical with the suggestions.`;

    console.log("Sending prompt to Gemini API...");
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    console.log("Successfully received response from Gemini API");
    return NextResponse.json({ suggestion: text });
    
  } catch (error: any) {
    console.error("AI suggestion error:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return NextResponse.json({ 
      error: "Failed to generate suggestions. Please check your API key and try again.",
      details: error.message || "Unknown error"
    }, { status: 500 });
  }
}