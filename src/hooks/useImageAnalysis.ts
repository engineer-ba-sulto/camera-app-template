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
          errorData.message ||
            errorData.error ||
            `HTTP error! status: ${response.status}`
        );
      }

      // APIは常にJSONレスポンスを返す
      const jsonData = await response.json();

      if (jsonData.success && jsonData.analysis) {
        setAnalysis(jsonData.analysis);
      } else {
        throw new Error(
          jsonData.message || jsonData.error || "Unknown error occurred"
        );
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
