import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { saveToLibraryAsync, usePermissions } from "expo-media-library";
import { useRef, useState } from "react";
import { Alert, Button, Text, TouchableOpacity, View } from "react-native";

interface CameraComponentProps {
  onPictureTaken?: (imageUri: string) => void;
  onImagePicked?: (imageUri: string) => void;
}

export default function CameraComponent({
  onPictureTaken,
  onImagePicked,
}: CameraComponentProps) {
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaLibraryPermission, requestMediaLibraryPermission] =
    usePermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View className="flex-1 justify-center">
        <Text className="text-center mb-5 text-base text-gray-800">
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
        const photo = await cameraRef.current.takePictureAsync({
          base64: true,
          quality: 0.8,
        });

        // メディアライブラリの権限をチェック
        if (!mediaLibraryPermission?.granted) {
          const permissionResult = await requestMediaLibraryPermission();
          if (!permissionResult.granted) {
            Alert.alert(
              "権限が必要",
              "写真をライブラリに保存するには権限が必要です"
            );
            return;
          }
        }

        // 写真をフォトライブラリに保存
        const asset = await saveToLibraryAsync(photo.uri);
        Alert.alert("写真を保存しました", "フォトライブラリに保存されました");

        // コールバックを呼び出してメイン画面に画像を渡す
        if (onPictureTaken && photo.base64) {
          const base64Image = `data:image/jpeg;base64,${photo.base64}`;
          onPictureTaken(base64Image);
        }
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
        base64: true,
      });

      if (!result.canceled && result.assets[0].base64) {
        Alert.alert(
          "画像を選択しました",
          `選択した画像: ${result.assets[0].uri}`
        );

        // コールバックを呼び出してメイン画面に画像を渡す
        if (onImagePicked) {
          const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
          onImagePicked(base64Image);
        }
      }
    } catch (error) {
      Alert.alert("エラー", "画像の選択に失敗しました");
      console.error("画像選択エラー:", error);
    }
  }

  return (
    <View className="flex-1 bg-black">
      {/* カメラビューのコンテナ */}
      <View className="flex-1 justify-center items-center">
        <View className="aspect-square w-full rounded-lg overflow-hidden">
          <CameraView
            ref={cameraRef}
            facing={facing}
            style={{ width: "100%", height: "100%" }}
          />
        </View>
      </View>

      {/* 枠線オーバーレイ */}
      <View className="absolute inset-0 justify-center items-center pointer-events-none">
        <View className="aspect-square w-full border-2 border-white/70 rounded-lg">
          {/* 中央の十字線 */}
          <View
            className="absolute top-1/2 left-0 right-0 h-px bg-white/50"
            style={{ transform: [{ translateY: -0.5 }] }}
          />
          <View
            className="absolute left-1/2 top-0 bottom-0 w-px bg-white/50"
            style={{ transform: [{ translateX: -0.5 }] }}
          />

          {/* 角のマーカー */}
          <View className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-white/70" />
          <View className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white/70" />
          <View className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-white/70" />
          <View className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white/70" />
        </View>
      </View>

      {/* コントロールボタン */}
      <View className="absolute bottom-0 left-0 right-0 p-8">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity
            className="w-16 h-16 rounded-full bg-white/30 justify-center items-center"
            onPress={pickImageFromLibrary}
          >
            <Text className="text-2xl text-white">📷</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="w-20 h-20 rounded-full bg-white justify-center items-center border-4 border-white/50"
            onPress={takePicture}
          >
            <View className="w-16 h-16 rounded-full bg-white" />
          </TouchableOpacity>

          <TouchableOpacity
            className="w-16 h-16 rounded-full bg-white/30 justify-center items-center"
            onPress={toggleCameraFacing}
          >
            <Text className="text-2xl text-white">🔄</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
