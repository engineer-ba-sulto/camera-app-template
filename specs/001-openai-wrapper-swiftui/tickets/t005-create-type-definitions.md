# T005: [バックエンド] 型定義の作成

このタスクでは、アプリケーション全体で使用されるデータ構造の型定義と、データのバリデーション（検証）を行うための Zod スキーマを作成します。

## 1. 型定義ファイルの作成

`src/types/index.ts` ファイルを作成します。

## 2. Zod スキーマと TypeScript の型の定義

`data-model.md` に基づいて、リクエストとレスポンスの Zod スキーマを定義します。Zod の `infer` を使って、スキーマから TypeScript の型を自動的に生成します。

**`src/types/index.ts`**

```typescript
import { z } from "zod";

// 画像分析リクエストのスキーマ
export const ImageAnalysisRequestSchema = z.object({
  image: z.string().refine((val) => val.startsWith("data:image/"), {
    message: "Image must be a base64 encoded string with data URI scheme.",
  }),
  prompt: z.string().min(1),
});

// Zod スキーマから TypeScript の型を生成
export type ImageAnalysisRequest = z.infer<typeof ImageAnalysisRequestSchema>;

// Vercel AI SDK のストリーミングレスポンスは複雑なため、
// ここでは簡略化された型を定義します。
// 実際のレスポンス形式は data-model.md を参照してください。
export interface ImageAnalysisResponseChunk {
  type: "text" | "tool-call" | "tool-result" | "error";
  value: string;
}
```
