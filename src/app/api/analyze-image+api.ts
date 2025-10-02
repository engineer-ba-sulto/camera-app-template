import { streamText } from "ai";
import { ImageAnalysisRequestSchema } from "../../types";
import { getGeminiModel } from "../../utils/aiService";

// FormData型の拡張
declare global {
  interface FormData {
    get(name: string): string | File | null;
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const image = (formData as any).get("image") as string | null;
    const prompt = (formData as any).get("prompt") as string | null;

    // 必須フィールドのチェック
    if (!image || !prompt) {
      const missingFields = [];
      if (!image) missingFields.push("image");
      if (!prompt) missingFields.push("prompt");

      return new Response(
        JSON.stringify({
          error: `Missing required fields: ${missingFields.join(", ")}`,
          message: "画像とプロンプトの両方が必要です",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Zod を使ってリクエストデータをバリデーション
    const validation = ImageAnalysisRequestSchema.safeParse({ image, prompt });
    if (!validation.success) {
      return new Response(
        JSON.stringify({
          error: "Validation failed",
          message: "リクエストデータの形式が正しくありません",
          details: validation.error.flatten(),
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const model = getGeminiModel("flash-lite");

    const result = await streamText({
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

    // ストリーミングではなく、完全なテキストを収集して返す
    let fullText = "";
    for await (const chunk of result.textStream) {
      fullText += chunk;
    }

    return new Response(
      JSON.stringify({
        analysis: fullText,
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
