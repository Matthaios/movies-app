import { getProviderMovies } from "@/features/discovery";
import { apiSuccess, apiError } from "@/lib/api/response";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const topMovies = await getProviderMovies(Number(id), {
      year: 2025,
    });

    if (!topMovies) {
      return apiError("Failed to fetch provider movies", 500);
    }

    return apiSuccess(topMovies);
  } catch (error) {
    console.error("Provider movies API error:", error);
    return apiError("Internal server error", 500, error);
  }
}

