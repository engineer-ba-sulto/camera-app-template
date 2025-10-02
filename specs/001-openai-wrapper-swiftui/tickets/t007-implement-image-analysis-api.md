# T007: [バックエンド] 画像分析 API エンドポイントの実装

このタスクでは、クライアントから画像とプロンプトを受け取り、AI サービスを呼び出して結果をストリーミングで返す API エンドポイントを実装します。

## 1. API ルートディレクトリとファイルの作成

[Expo Router API Routes](https://docs.expo.dev/router/reference/api-routes/) の規約に従い、`src/app/` ディレクトリに `analyze-image+api.ts` ファイルを作成します。

```
src/
└── app/
    └── analyze-image+api.ts
```

**重要**: Expo Routerでは、API Routesは `+api.ts` 拡張子を使用し、`app/` ディレクトリに直接配置します。

## 2. API エンドポイントの実装

`contracts/openapi.yaml` と `data-model.md` に基づいて、`/analyze-image` の POST エンドポイントを実装します。

**`src/app/analyze-image+api.ts`**

```typescript
import { streamText } from "ai";
import { getOpenAIModel } from "../utils/aiService";
import { ImageAnalysisRequestSchema } from "../types";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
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

## 3. Expo Router の設定

### 3.1 app.json の設定

API Routesを使用するために、`app.json` でサーバー出力を有効化する必要があります：

```json
{
  "web": {
    "output": "server"
  }
}
```

### 3.2 開発サーバーの起動

```bash
npx expo start
```

### 3.3 エンドポイントのテスト

```bash
curl -X POST http://localhost:8081/analyze-image \
  -F "image=data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..." \
  -F "prompt=この画像に写っているものを説明してください。"
```

## 4. セキュリティの考慮事項

Expo Router API Routesは以下のセキュリティ機能を提供します：

- **サンドボックス環境**: ルートハンドラーはクライアントコードから分離された環境で実行
- **環境変数の保護**: サーバーサイドでのみアクセス可能な環境変数
- **シークレットの保護**: `+api.ts` ファイル内のシークレットはクライアントバンドルに含まれない

## 5. デプロイメント

### 5.1 本番用エクスポート

```bash
npx expo export --platform web
```

### 5.2 EAS Hosting でのデプロイ

```bash
npx eas build --platform web
```

詳細なデプロイメント手順は [Expo Router API Routes ドキュメント](https://docs.expo.dev/router/reference/api-routes/) を参照してください。
