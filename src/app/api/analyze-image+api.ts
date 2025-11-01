import { ImageAnalysisRequest } from "@/types";
import { getGeminiModel } from "@/lib/aiService";
import { imageAnalysisRequestSchema } from "@/zod/imageAnalysisRequest.schema";
import { generateText } from "ai";

export async function POST(request: Request) {
  try {
    const body: ImageAnalysisRequest = await request.json();

    // Zod を使ってリクエストデータをバリデーション
    const validation = imageAnalysisRequestSchema.safeParse(body);
    if (!validation.success) {
      return new Response(
        JSON.stringify({
          error: "Validation failed",
          message: "リクエストデータの形式が正しくありません",
          details: validation.error,
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const model = getGeminiModel("flash-lite");

    const result = await generateText({
      model,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: validation.data.prompt },
            { type: "image", image: validation.data.image },
          ],
        },
      ],
    });

    return new Response(
      JSON.stringify({
        analysis: result.text,
        success: true,
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache",
        },
      }
    );
  } catch (error) {
    console.error("Image analysis API error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";

    return new Response(
      JSON.stringify({
        error: "Internal Server Error",
        message: "画像分析中にエラーが発生しました",
        details: errorMessage,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
