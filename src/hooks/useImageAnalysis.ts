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

        if (!value) continue;

        const chunk = decoder.decode(value, { stream: true });
        analysisText += chunk;
      }
      resolve(analysisText);
    } catch (error) {
      console.error("Stream processing error:", error);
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

      // Content-Typeをチェックしてストリーミングレスポンスかどうかを判定
      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        // JSONレスポンスの場合
        const jsonData = await response.json();

        if (jsonData.success && jsonData.analysis) {
          // 成功レスポンス
          setAnalysis(jsonData.analysis);
        } else {
          // エラーレスポンス
          throw new Error(
            jsonData.message || jsonData.error || "Unknown error occurred"
          );
        }
      } else {
        // その他の形式のレスポンス（ストリーミングなど）
        if (!response.body) {
          throw new Error("Response body is empty.");
        }

        // ストリーミングレスポンスを処理
        try {
          const reader = response.body.getReader();
          const analysisText = await processStreamingResponse(reader);
          setAnalysis(analysisText);
        } catch (streamError) {
          throw new Error(
            `ストリーミングレスポンスの処理中にエラーが発生しました: ${streamError instanceof Error ? streamError.message : "Unknown error"}`
          );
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
