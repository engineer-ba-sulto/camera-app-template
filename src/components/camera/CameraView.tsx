import { CameraView, useCameraPermissions } from "expo-camera";
import { saveToLibraryAsync, usePermissions } from "expo-media-library";
import { useRef, useState } from "react";
import { Alert, Button, Text, TouchableOpacity, View } from "react-native";

export default function CameraComponent({
  onPictureTaken,
}: {
  onPictureTaken?: (imageUri: string) => void;
}) {
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaLibraryPermission, requestMediaLibraryPermission] =
    usePermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission || !permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View className="flex-1 w-full justify-center">
        <Text className="text-center mb-5 text-base text-gray-300">
          カメラを表示するには権限が必要です
        </Text>
        <Button onPress={requestPermission} title="権限を許可する" />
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

  return (
    <View className="flex-1 bg-black">
      {/* カメラビューのコンテナ */}
      <View className="flex-1">
        <View className="aspect-square w-full rounded-lg overflow-hidden">
          <CameraView
            ref={cameraRef}
            facing={facing}
            style={{ width: "100%", height: "100%" }}
          />
        </View>

        {/* 枠線オーバーレイ */}
        <View className="absolute inset-0 pointer-events-none">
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
      </View>

      {/* シャッターボタン */}
      <View className="absolute bottom-24 left-0 right-0 p-8">
        <View className="flex justify-center items-center">
          <TouchableOpacity
            className="w-20 h-20 rounded-full bg-white justify-center items-center border-4 border-white/50"
            onPress={takePicture}
          >
            <View className="w-16 h-16 rounded-full bg-white justify-center items-center">
              <Text className="text-2xl text-white">📷</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* カメラ切り替えボタン */}
      <View className="absolute bottom-24 left-0 right-0 p-8">
        <View className="flex justify-center items-end">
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
