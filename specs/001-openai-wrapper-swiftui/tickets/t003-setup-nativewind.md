# T003: [セットアップ] NativeWind の設定

このタスクでは、`NativeWind` をプロジェクトに設定し、Tailwind CSS を使用してコンポーネントのスタイリングができるようにします。

## 1. 依存関係のインストール

以下のコマンドを実行して、必要なパッケージをインストールします。

```bash
bun add nativewind react-native-reanimated@~3.17.4 react-native-safe-area-context@5.4.0
bun add -D tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11
```

## 2. tailwind.config.js の作成と設定

プロジェクトのルートで `npx tailwindcss init` を実行して `tailwind.config.js` を作成し、以下の内容に更新します。

```bash
npx tailwindcss init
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

`babel.config.js` に `nativewind/babel` プリセットと JSX 設定を追加します。

**`babel.config.js`**

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

## 4. Metro 設定の追加

`metro.config.js` を作成し、NativeWind の Metro 設定を追加します。

**`metro.config.js`**

```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: "./global.css" });
```

## 5. グローバルな CSS ファイルの作成

プロジェクトのルートに `global.css` を作成し、Tailwind CSS のディレクティブを記述します。

**`global.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 6. TypeScript 型定義の追加

`nativewind-env.d.ts` ファイルを作成し、NativeWind の型定義を追加します。

**`nativewind-env.d.ts`**

```typescript
/// <reference types="nativewind/types" />
```

## 7. レイアウトファイルでグローバル CSS をインポート

`src/app/_layout.tsx` の先頭で `global.css` をインポートします。

**`src/app/_layout.tsx`**

```typescript
import "../../global.css";
// ... other imports

// ... rest of the file
```

## 実装完了 ✅

NativeWind の設定が正常に完了しました。以下の作業が実行されました：

1. ✅ `nativewind`、`react-native-reanimated`、`react-native-safe-area-context`、`tailwindcss`、`prettier-plugin-tailwindcss` パッケージのインストール
2. ✅ `tailwind.config.js` の作成と設定
3. ✅ `babel.config.js` の作成と NativeWind プリセットの追加（JSX 設定含む）
4. ✅ `metro.config.js` の作成と NativeWind の Metro 設定
5. ✅ `global.css` ファイルの作成
6. ✅ `nativewind-env.d.ts` での TypeScript 型定義の追加
7. ✅ `src/app/_layout.tsx` でのグローバル CSS のインポート

これで、プロジェクト内で Tailwind CSS クラスを使用してコンポーネントのスタイリングが可能になりました。

### 使用例

```tsx
import { View, Text } from "react-native";

export default function Example() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to NativeWind!
      </Text>
    </View>
  );
}
```
