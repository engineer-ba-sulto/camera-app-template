import { streamText } from "ai";
import { ImageAnalysisRequestSchema } from "../types";
import { getOpenAIModel } from "../utils/aiService";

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
      return new Response(
        JSON.stringify({ error: "Missing required fields: image and prompt" }),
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
        JSON.stringify({ error: validation.error.flatten() }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const model = getOpenAIModel();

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

    return result.toTextStreamResponse();
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
