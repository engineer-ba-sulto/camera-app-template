import { createOpenAI } from "@ai-sdk/openai";

// 環境変数からAPIキーを読み込み、OpenAIクライアントを初期化
// process.env はサーバーサイド（APIルート）でのみ利用可能
const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const getOpenAIModel = () => {
  // ここでモデル名を指定 (例: 'gpt-4o-mini')
  // 将来的に他のモデル (Anthropic, Google) に切り替える場合は、
  // この部分を拡張します。
  return openai("gpt-4o-mini");
};
