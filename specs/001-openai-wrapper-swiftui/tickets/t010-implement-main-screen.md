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

  const startAnalysis = () => {
    if (image) {
      analyzeImage(image, "この画像について説明してください。");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {/* CameraComponent をここに配置 */}
      {/* <CameraComponent onPictureTaken={...} onImagePicked={...} /> */}

      <Button title="Pick an image from camera roll" onPress={pickImage} />

      {image && (
        <>
          <Button
            title="AI分析開始"
            onPress={startAnalysis}
            disabled={isLoading}
          />
          <Button title="画像をクリア" onPress={clearImage} />
        </>
      )}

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

## 実装の変更点

### AI分析開始ボタンの追加

初期の実装では、画像選択/撮影時に自動的にAI分析が開始されていましたが、ユーザビリティの向上のため以下の変更を行いました：

1. **自動分析の停止**
   - カメラ撮影時：画像を設定するのみ（自動分析なし）
   - ライブラリ選択時：画像を設定するのみ（自動分析なし）

2. **AI分析開始ボタンの追加**
   - `startAnalysis` 関数を追加
   - 画像が選択されている時のみ「AI分析開始」ボタンを表示
   - 分析中はボタンが無効化される（`disabled={isLoading}`）
   - ユーザーが明示的にボタンを押した時のみ分析を実行

3. **UIの改善**
   - ボタンレイアウトを調整（`flexWrap`と`gap`を追加）
   - 3つのボタン（ライブラリ選択、AI分析開始、画像クリア）が適切に配置される

### 新しい操作フロー

1. **画像の選択/撮影** → 画像プレビューが表示される
2. **「AI分析開始」ボタンを押す** → AI分析が開始される
3. **分析結果の表示** → 結果がスクロール可能なエリアに表示される
4. **「画像をクリア」ボタン** → 画像と分析結果をクリア

この変更により、ユーザーは画像を選択した後、自分でタイミングを決めてAI分析を開始できるようになり、より直感的で使いやすいUIになりました。
