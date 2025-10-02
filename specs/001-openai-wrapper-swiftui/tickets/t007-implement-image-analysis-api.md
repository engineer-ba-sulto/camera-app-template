# T007: [バックエンド] 画像分析 API エンドポイントの実装

このタスクでは、クライアントから画像とプロンプトを受け取り、AI サービスを呼び出して結果をストリーミングで返す API エンドポイントを実装します。

## 1. API ルートディレクトリとファイルの作成

Expo Router の規約に従い、`src/app/api/` ディレクトリを作成し、その中に `analyze-image.ts` ファイルを作成します。

```
src/
└── app/
    └── api/
        └── analyze-image.ts
```

## 2. API エンドポイントの実装

`contracts/openapi.yaml` と `data-model.md` に基づいて、`/api/analyze-image` の POST エンドポイントを実装します。

**`src/app/api/analyze-image.ts`**

```typescript
import { streamText } from "ai";
import { getOpenAIModel } from "../../../utils/aiService";
import { ImageAnalysisRequestSchema } from "../../../types";

// APIルートのエッジランタイムを有効化
export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as string;
    const prompt = formData.get("prompt") as string;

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

    return result.toAIStreamResponse();
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
```
