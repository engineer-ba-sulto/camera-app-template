# T003: [セットアップ] NativeWind の設定

このタスクでは、`NativeWind` をプロジェクトに設定し、Tailwind CSS を使用してコンポーネントのスタイリングができるようにします。

## 1. 依存関係のインストール

以下のコマンドを実行して、必要なパッケージをインストールします。

```bash
bun add nativewind tailwindcss
```

## 2. tailwind.config.js の作成と設定

プロジェクトのルートで `bun tailwindcss init` を実行して `tailwind.config.js` を作成し、以下の内容に更新します。

```bash
bun tailwindcss init
```

**`tailwind.config.js`**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

## 3. babel.config.js の設定

`babel.config.js` に `nativewind/babel` プラグインを追加します。

**`babel.config.js`**

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: ["nativewind/babel"],
  };
};
```

## 4. グローバルな CSS ファイルの作成

プロジェクトのルートに `global.css` を作成し、Tailwind CSS のディレクティブを記述します。

**`global.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 5. レイアウトファイルでグローバル CSS をインポート

`src/app/_layout.tsx` の先頭で `global.css` をインポートします。

**`src/app/_layout.tsx`**

```typescript
import "../../global.css";
// ... other imports

// ... rest of the file
```
