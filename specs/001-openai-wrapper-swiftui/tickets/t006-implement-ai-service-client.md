# T006: [バックエンド] AI サービスクライアントの実装 ✅

このタスクでは、Vercel AI SDK を使用して、AI モデルと通信するためのサービスクライアントを実装します。

## 1. AI サービスクライアントファイルの作成

`src/utils/aiService.ts` ファイルを作成します。

## 2. AI サービスクライアントの実装

環境変数から API キーを安全に読み込み、Vercel AI SDK を初期化する関数を作成します。ここでは OpenAI を例として実装します。

**`src/utils/aiService.ts`**

```typescript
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
```

**注意:** このファイルはサーバーサイドのコードであり、API キーがクライアントにバンドルされることはありません。

## 3. 依存関係のインストール

必要なパッケージをインストールします：

```bash
bun add @ai-sdk/openai
```

- `@ai-sdk/openai@2.0.42` がインストールされました

## 4. 実装の確認

実装されたファイル：

- `src/utils/aiService.ts` - AIサービスクライアント
- 環境変数 `OPENAI_API_KEY` を使用してAPIキーを管理
- `getOpenAIModel()` 関数でgpt-4o-miniモデルを取得

この実装により、アプリケーションでAIモデルとの通信が可能になりました。
