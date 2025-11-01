import { GeminiModelType } from "@/types";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";

export const getOpenAIModel = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
  }

  const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  return openai("gpt-4o-mini");
};

export const getGeminiModel = (type: GeminiModelType) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
  }

  const gemini = createGoogleGenerativeAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

	return gemini(
    type === "flash" ? "gemini-2.5-flash" : "gemini-2.5-flash-lite"
  );
};
