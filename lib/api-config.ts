// API Configuration
// For Next.js API routes, we use relative paths (no base URL needed)
// In production, this will automatically work with your deployment URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export const API_ENDPOINTS = {
  recipes: `${API_BASE_URL}/api/recipes`,
  recipe: (id: string) => `${API_BASE_URL}/api/recipes/${id}`,
  aiSuggest: `${API_BASE_URL}/api/ai/suggest`,
  aiSimplify: `${API_BASE_URL}/api/ai/simplify`,
} as const;

