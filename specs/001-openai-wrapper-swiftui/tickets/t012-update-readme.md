# T012: [ドキュメント] README の更新

このタスクでは、プロジェクトの `README.md` を更新し、`quickstart.md` の内容を基に、プロジェクトの概要、セットアップ方法、実行手順を記述します。

## 1. README.md の更新

プロジェクトのルートにある `README.md` を編集します。`quickstart.md` の内容を参考に、以下のセクションを含めます。

- **プロジェクト名と概要**: アプリが何をするものなのかを簡潔に説明します。
- **主な機能**: カメラでの撮影、画像選択、AI による画像分析など。
- **技術スタック**: Expo, React Native, Vercel AI SDK, NativeWind など。
- **セットアップ手順**:
  1. リポジトリのクローン
  2. 依存関係のインストール (`bun install`)
  3. 環境変数の設定 (`.env` ファイルの作成)
- **実行方法**:
  - `bun start` で開発サーバーを起動
  - `i` で iOS シミュレータ、`a` で Android エミュレータを起動
- **プロジェクト構造**: `src` ディレクトリベースの構造について簡単に説明します。

**`README.md` (サンプル)**

````markdown
# AI Camera App Template

これは、撮影または選択した画像を AI で分析する機能を持つ、React Native (Expo) 製のモバイルアプリケーションテンプレートです。

## 主な機能

- **カメラ撮影**: `expo-camera` を利用したリアルタイムカメラ機能
- **画像選択**: デバイスのライブラリから画像を選択
- **AI による画像分析**: Vercel AI SDK を経由して、マルチモーダル AI モデルが画像を分析し、説明を生成します。

## 技術スタック

- React Native / Expo
- TypeScript
- Expo Router
- Vercel AI SDK
- NativeWind (for Tailwind CSS)
- Zod (for validation)

## セットアップ

1.  **リポジトリをクローン:**

    ```bash
    git clone <repository-url>
    cd camera-app-template
    ```

2.  **依存関係をインストール:**

    ```bash
    bun install
    ```

3.  **環境変数を設定:**
    `.env.example` をコピーして `.env` ファイルを作成し、お使いの AI サービスの API キーを設定してください。
    ```.env
    OPENAI_API_KEY="sk-..."
    ```

## 実行方法

```bash
# 開発サーバーを起動
bun start

# 起動後、表示されるメニューに従って操作
# 'i' -> iOS シミュレータで開く
# 'a' -> Android エミュレータで開く
```
````

```

```
