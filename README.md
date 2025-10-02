# Camera App Template

AI画像分析機能を持つReact Nativeカメラアプリのテンプレートです。

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

#### 2.1 .envファイルの作成

プロジェクトのルートディレクトリで、`.env.example`をコピーして`.env`ファイルを作成します：

```bash
cp .env.example .env
```

#### 2.2 OpenAI API キーの設定

`.env`ファイルを開き、実際のOpenAI APIキーを設定します：

```env
OPENAI_API_KEY="your-actual-openai-api-key-here"
```

**注意**:

- `.env`ファイルは機密情報を含むため、Gitにコミットされません
- 実際のAPIキーは`.env`ファイルにのみ記述し、`.env.example`にはプレースホルダーのみを記述してください

#### 2.3 オプション設定

必要に応じて、以下のオプション設定も行えます：

```env
# OpenAI Organization ID（組織固有のAPIキーを使用する場合）
OPENAI_ORG_ID="your-org-id-here"

# カスタムOpenAI API Base URL（カスタムエンドポイントを使用する場合）
OPENAI_API_BASE_URL="https://your-custom-endpoint.com/v1"
```

### 3. アプリの起動

```bash
# 開発サーバーの起動
npm start

# iOSシミュレーターで起動
npm run ios

# Androidエミュレーターで起動
npm run android

# Webブラウザで起動
npm run web
```

## 環境変数の使用方法

アプリケーション内で環境変数を使用する場合は、`src/types/env.ts`で定義された型安全な関数を使用してください：

```typescript
import { getOpenAIConfig, validateEnv } from "@/types/env";

// 環境変数の検証
validateEnv();

// OpenAI設定の取得
const config = getOpenAIConfig();
console.log(config.apiKey); // 型安全にAPIキーにアクセス
```

## トラブルシューティング

### 環境変数が読み込まれない場合

1. `.env`ファイルがプロジェクトのルートディレクトリに存在することを確認
2. `.env`ファイルの構文が正しいことを確認（引用符の使用など）
3. アプリを再起動して環境変数の変更を反映

### APIキーが無効な場合

1. OpenAIのダッシュボードでAPIキーが有効であることを確認
2. APIキーに適切な権限が設定されていることを確認
3. 使用量制限に達していないことを確認

## 開発

このプロジェクトは以下の技術スタックを使用しています：

- React Native (Expo)
- TypeScript
- NativeWind (Tailwind CSS)
- OpenAI API
- Expo Camera
- Expo Image Picker

## ライセンス

MIT License
