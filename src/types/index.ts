import { imageAnalysisRequestSchema } from "@/zod/imageAnalysisRequest.schema";
import { z } from "zod";

// Zod スキーマから TypeScript の型を生成
export type ImageAnalysisRequest = z.infer<typeof imageAnalysisRequestSchema>;

export type GeminiModelType = "flash" | "flash-lite";
