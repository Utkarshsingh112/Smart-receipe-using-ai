import { GoogleGenerativeAI } from "@google/generative-ai";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { instructions, recipeName } = await request.json();

    if (!instructions) {
      return NextResponse.json(
        { error: "Please provide recipe instructions" },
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

    const prompt = `You are a helpful cooking assistant. Simplify and explain the following recipe instructions for "${recipeName || "the provided recipe"}" in simple, beginner-friendly language. Break down any complex cooking terms and provide helpful tips.

Original instructions:
${instructions}

Please provide:
1. A simplified step-by-step guide
2. Any helpful tips for beginners
3. Common mistakes to avoid

Format your response as markdown. Keep your response friendly and encouraging.`;

    console.log("Sending prompt to Gemini API...");
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    console.log("Successfully received response from Gemini API");
    return NextResponse.json({ simplified: text });
    
  } catch (error: any) {
    console.error("AI simplify error:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return NextResponse.json({ 
      error: "Failed to simplify instructions. Please check your API key and try again.",
      details: error.message || "Unknown error"
    }, { status: 500 });
  }
}