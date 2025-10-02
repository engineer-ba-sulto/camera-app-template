# T008: [フロントエンド] カメラコンポーネントの作成

このタスクでは、`expo-camera` を使用して、カメラのプレビュー、シャッターボタン、ライブラリ選択ボタンを含む UI コンポーネントを作成します。

## 1. コンポーネントディレクトリとファイルの作成

`src/components/ui/` ディレクトリを作成し、その中に `CameraView.tsx` ファイルを作成します。

```
src/
└── components/
    └── ui/
        └── CameraView.tsx
```

## 2. カメラコンポーネントの実装

`expo-camera` を使用してカメラ機能と権限要求を実装し、`NativeWind` でスタイリングします。

**`src/components/ui/CameraView.tsx`**

```typescript
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CameraComponent() {
  const [facing, setFacing] = useState("back");
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center" }}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "transparent",
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: "flex-end",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
```

## 3. 実装された機能の詳細

### 3.1 追加された依存関係

- `expo-media-library`: 写真をフォトライブラリに保存するために追加

### 3.2 実装された機能

#### 3.2.1 シャッターボタン

- 中央に配置された白い円形のシャッターボタン
- タップで写真を撮影
- 撮影後、自動的にフォトライブラリに保存
- 保存成功・失敗のフィードバック表示

#### 3.2.2 ライブラリ選択ボタン

- 左側に配置されたライブラリボタン
- `expo-image-picker`を使用してフォトライブラリから画像選択
- 画像編集機能付き（4:3のアスペクト比）
- 選択した画像の情報をコンソールに出力

#### 3.2.3 カメラ切り替えボタン

- 右側に配置されたカメラ切り替えボタン
- フロント/バックカメラの切り替え機能
- 絵文字アイコン（🔄）を使用

### 3.3 権限管理

#### 3.3.1 カメラ権限

- `useCameraPermissions()`を使用
- 権限がない場合は権限要求画面を表示

#### 3.3.2 メディアライブラリ権限

- `usePermissions()`を使用
- 写真保存時に自動的に権限要求
- 権限が拒否された場合は適切なエラーメッセージ

### 3.4 アプリ設定（app.json）

#### 3.4.1 iOS設定

```json
"ios": {
  "supportsTablet": true,
  "infoPlist": {
    "NSPhotoLibraryUsageDescription": "このアプリは撮影した写真をフォトライブラリに保存するためにアクセスが必要です。"
  }
}
```

#### 3.4.2 Android設定

```json
"android": {
  "permissions": [
    "android.permission.READ_EXTERNAL_STORAGE",
    "android.permission.WRITE_EXTERNAL_STORAGE"
  ]
}
```

### 3.5 最終的な実装コード

**完全な`src/components/ui/CameraView.tsx`**

```typescript
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { saveToLibraryAsync, usePermissions } from "expo-media-library";
import { useRef, useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CameraComponent() {
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaLibraryPermission, requestMediaLibraryPermission] =
    usePermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function takePicture() {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        console.log("撮影した写真:", photo);

        // メディアライブラリの権限をチェック
        if (!mediaLibraryPermission?.granted) {
          const permissionResult = await requestMediaLibraryPermission();
          if (!permissionResult.granted) {
            Alert.alert("権限が必要", "写真をライブラリに保存するには権限が必要です");
            return;
          }
        }

        // 写真をフォトライブラリに保存
        const asset = await saveToLibraryAsync(photo.uri);
        Alert.alert("写真を保存しました", "フォトライブラリに保存されました");
        console.log("保存されたアセット:", asset);
      } catch (error) {
        Alert.alert("エラー", "写真の撮影または保存に失敗しました");
        console.error("写真撮影・保存エラー:", error);
      }
    }
  }

  async function pickImageFromLibrary() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        Alert.alert("画像を選択しました", `選択した画像: ${result.assets[0].uri}`);
        console.log("選択した画像:", result.assets[0]);
      }
    } catch (error) {
      Alert.alert("エラー", "画像の選択に失敗しました");
      console.error("画像選択エラー:", error);
    }
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.libraryButton} onPress={pickImageFromLibrary}>
            <Text style={styles.buttonText}>📷</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shutterButton} onPress={takePicture}>
            <View style={styles.shutterButtonInner} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.flipButton} onPress={toggleCameraFacing}>
            <Text style={styles.buttonText}>🔄</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "transparent",
    margin: 64,
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  libraryButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  shutterButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  shutterButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "white",
  },
  flipButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 24,
    color: "white",
  },
  permissionText: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 16,
    color: "#333",
  },
});
```

## 4. 実装完了状況

- ✅ カメラプレビューの表示
- ✅ シャッターボタンの実装
- ✅ ライブラリ選択ボタンの実装
- ✅ カメラ切り替えボタンの実装
- ✅ 写真撮影機能
- ✅ フォトライブラリへの自動保存
- ✅ 権限管理（カメラ・メディアライブラリ）
- ✅ エラーハンドリング
- ✅ ユーザーフィードバック
- ✅ アプリ設定の更新

## 5. 使用方法

1. アプリを起動するとカメラプレビューが表示される
2. 左の📷ボタンでフォトライブラリから画像選択
3. 中央の⚪ボタンで写真撮影（自動的にフォトライブラリに保存）
4. 右の🔄ボタンでフロント/バックカメラ切り替え
5. 初回使用時は必要な権限が自動的に要求される
