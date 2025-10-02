# T009: [フロントエンド] 画像分析フックの作成

このタスクでは、撮影または選択された画像をバックエンド API に送信し、ストリーミング応答を処理するためのカスタムフック `useImageAnalysis` を作成します。

## 1. フックディレクトリとファイルの作成

`src/hooks/` ディレクトリを作成し、その中に `useImageAnalysis.ts` ファイルを作成します。

```
src/
└── hooks/
    └── useImageAnalysis.ts
```

## 2. `useImageAnalysis` フックの実装

このフックは、画像分析の状態（ローディング、結果、エラー）を管理し、API にリクエストを送信する関数を提供します。

**`src/hooks/useImageAnalysis.ts`**

```typescript
import { useState } from "react";
import { readStreamableValue } from "ai/rsc";

export function useImageAnalysis() {
  const [analysis, setAnalysis] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeImage = async (image: string, prompt: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysis("");

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("prompt", prompt);

      const response = await fetch("/api/analyze-image", {
        method: "POST",
        body: formData,
      });

      if (!response.body) {
        throw new Error("Response body is empty.");
      }

      // Vercel AI SDK のレスポンスをストリームで処理
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        // "0:\"..." のような形式をパースする必要がある
        // ここでは簡易的に文字列を追加していく
        const lines = chunk.split("\\n");
        lines.forEach((line) => {
          if (line.startsWith("0:")) {
            try {
              const json = JSON.parse(JSON.parse(line.substring(2)));
              if (json.type === "text") {
                setAnalysis((prev) => prev + json.value);
              }
            } catch (e) {
              // パースエラーは無視
            }
          }
        });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return { analysis, isLoading, error, analyzeImage };
}
```
