import { useCallback, useState } from "react";

export interface UseImageAnalysisReturn {
  analysis: string;
  isLoading: boolean;
  error: string | null;
  analyzeImage: (image: string, prompt: string) => Promise<void>;
  clearAnalysis: () => void;
}

export function useImageAnalysis(): UseImageAnalysisReturn {
  const [analysis, setAnalysis] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeImage = useCallback(async (image: string, prompt: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysis("");

    try {
      // FormDataを作成してAPIに送信
      const formData = new FormData();
      formData.append("image", image);
      formData.append("prompt", prompt);

      const response = await fetch("/api/analyze-image", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      if (!response.body) {
        throw new Error("Response body is empty.");
      }

      // ストリーミングレスポンスを処理
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });

        // Vercel AI SDKのストリーミング形式をパース
        // 通常は "0:" で始まるJSON形式のチャンクが送信される
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.trim() === "") continue;

          try {
            // "0:" プレフィックスを除去してJSONをパース
            if (line.startsWith("0:")) {
              const jsonStr = line.substring(2);
              const parsed = JSON.parse(jsonStr);

              // テキストチャンクの場合、分析結果に追加
              if (parsed && typeof parsed === "string") {
                setAnalysis((prev) => prev + parsed);
              }
            } else if (line.startsWith("{") && line.endsWith("}")) {
              // 直接JSONオブジェクトの場合
              const parsed = JSON.parse(line);
              if (parsed.type === "text" && parsed.value) {
                setAnalysis((prev) => prev + parsed.value);
              }
            }
          } catch (parseError) {
            // パースエラーは無視（部分的なチャンクの可能性）
            console.warn("Failed to parse chunk:", line, parseError);
          }
        }
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      console.error("Image analysis error:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearAnalysis = useCallback(() => {
    setAnalysis("");
    setError(null);
  }, []);

  return {
    analysis,
    isLoading,
    error,
    analyzeImage,
    clearAnalysis,
  };
}
