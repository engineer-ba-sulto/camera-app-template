import { z } from "zod";

// 画像分析リクエストのスキーマ
export const imageAnalysisRequestSchema = z.object({
  image: z.string().refine((val) => val.startsWith("data:image/"), {
    message: "Image must be a base64 encoded string with data URI scheme.",
  }),
  prompt: z.string().min(1, "Prompt must not be empty"),
});
