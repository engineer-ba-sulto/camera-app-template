# T011: [フロントエンド] ナビゲーションとレイアウトの設定 ✅

このタスクでは、Expo Router を使用して、アプリの基本的なレイアウトとタブベースのナビゲーションを設定します。

## 1. ルートレイアウトの確認

`src/app/_layout.tsx` がアプリ全体のルートレイアウトを定義します。ここでフォントの読み込みやグローバルなプロバイダーを設定します。

**`src/app/_layout.tsx`**

```typescript
import "../../global.css"; // NativeWind 用
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  // ... （既存のコード）

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: "modal" }} />
    </Stack>
  );
}
```

## 2. タブレイアウトの設定

`src/app/(tabs)/_layout.tsx` がタブバーの構造と各タブのアイコンなどを定義します。

**`src/app/(tabs)/_layout.tsx`**

```typescript
import React from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Camera",
          tabBarIcon: ({ color }) => <TabBarIcon name="camera" color={color} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: "Settings", // 将来的な設定画面用
          tabBarIcon: ({ color }) => <TabBarIcon name="cog" color={color} />,
        }}
      />
    </Tabs>
  );
}
```

## 3. 不要なファイルの削除

`src/app/(tabs)/two.tsx`を削除
`src/components`配下をすべて削除
