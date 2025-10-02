# T010: [フロントエンド] メイン画面の実装

このタスクでは、`CameraView` コンポーネントと `useImageAnalysis` フックを組み合わせて、アプリのメイン画面を構築します。

## 1. メイン画面ファイルの特定

メイン画面は `src/app/(tabs)/index.tsx` です。このファイルを編集します。

## 2. メイン画面の実装

カメラでの撮影、ライブラリからの画像選択、および分析結果の表示機能を実装します。

**`src/app/(tabs)/index.tsx`**

```typescript
import { useState } from "react";
import { View, Text, Button, Image, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import CameraComponent from "../../components/ui/CameraView"; // 仮のパス
import { useImageAnalysis } from "../../hooks/useImageAnalysis";

export default function MainScreen() {
  const [image, setImage] = useState<string | null>(null);
  const { analysis, isLoading, error, analyzeImage } = useImageAnalysis();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setImage(base64Image);
      analyzeImage(base64Image, "この画像について説明してください。");
    }
  };

  // `CameraComponent` から撮影した画像を受け取る処理も必要
  // (CameraComponent の改修が必要)

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {/* CameraComponent をここに配置 */}
      {/* <CameraComponent onPictureTaken={...} /> */}

      <Button title="Pick an image from camera roll" onPress={pickImage} />

      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 200, height: 200, marginVertical: 20 }}
        />
      )}

      {isLoading && <Text>Analyzing...</Text>}

      {error && <Text style={{ color: "red" }}>Error: {error}</Text>}

      {analysis && (
        <ScrollView>
          <Text style={{ fontSize: 16 }}>{analysis}</Text>
        </ScrollView>
      )}
    </View>
  );
}
```
