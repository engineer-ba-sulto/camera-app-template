import { useCallback, useState } from "react";

// ストリーミングレスポンスを処理するヘルパー関数
function processStreamingResponse(
  reader: ReadableStreamDefaultReader<Uint8Array>
): Promise<string> {
  return new Promise(async (resolve, reject) => {
    const decoder = new TextDecoder();
    let analysisText = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.trim() === "") continue;

          try {
            // Vercel AI SDKのストリーミング形式をパース
            if (line.startsWith("0:")) {
              const jsonStr = line.substring(2);
              const parsed = JSON.parse(jsonStr);
              if (parsed && typeof parsed === "string") {
                analysisText += parsed;
              }
            } else if (line.startsWith("{") && line.endsWith("}")) {
              const parsed = JSON.parse(line);
              if (parsed.type === "text" && parsed.value) {
                analysisText += parsed.value;
              }
            }
          } catch (parseError) {
            // パースエラーは無視（部分的なチャンクの可能性）
          }
        }
      }
      resolve(analysisText);
    } catch (error) {
      reject(error);
    }
  });
}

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
          errorData.message ||
            errorData.error ||
            `HTTP error! status: ${response.status}`
        );
      }

      if (!response.body) {
        throw new Error("Response body is empty.");
      }

      // ストリーミングレスポンスを処理
      const reader = response.body.getReader();
      const analysisText = await processStreamingResponse(reader);
      setAnalysis(analysisText);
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
