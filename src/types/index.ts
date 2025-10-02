import { z } from "zod";

// 画像分析リクエストのスキーマ
export const ImageAnalysisRequestSchema = z.object({
  image: z.string().refine((val) => val.startsWith("data:image/"), {
    message: "Image must be a base64 encoded string with data URI scheme.",
  }),
  prompt: z.string().min(1, "Prompt must not be empty"),
});

// Zod スキーマから TypeScript の型を生成
export type ImageAnalysisRequest = z.infer<typeof ImageAnalysisRequestSchema>;

// 画像分析レスポンスチャンクのスキーマ
export const ImageAnalysisResponseChunkSchema = z.object({
  type: z.enum(["text", "tool-call", "tool-result", "error"]),
  value: z.string(),
});

// Zod スキーマから TypeScript の型を生成
export type ImageAnalysisResponseChunk = z.infer<
  typeof ImageAnalysisResponseChunkSchema
>;

// ストリーミングレスポンス全体の型（Vercel AI SDKの形式に対応）
export interface ImageAnalysisStreamResponse {
  chunks: ImageAnalysisResponseChunk[];
}

// エラーレスポンスの型
export interface ImageAnalysisError {
  error: string;
  message: string;
  statusCode: number;
}

// API レスポンスの統合型
export type ImageAnalysisApiResponse =
  | ImageAnalysisStreamResponse
  | ImageAnalysisError;

// カメラ関連の型定義
export interface CameraPermission {
  granted: boolean;
  canAskAgain: boolean;
  status: "granted" | "denied" | "undetermined";
}

// 画像選択結果の型
export interface ImageSelectionResult {
  uri: string;
  width: number;
  height: number;
  type: "image" | "video";
  fileName?: string;
  fileSize?: number;
}

// アプリケーションの状態管理用の型
export interface AppState {
  isLoading: boolean;
  error: string | null;
  analysisResult: string | null;
  selectedImage: ImageSelectionResult | null;
}

export type GeminiModelType = "flash" | "flash-lite";
