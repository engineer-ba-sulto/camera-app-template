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
        const photo = await cameraRef.current.takePictureAsync({
          base64: true,
          quality: 0.8,
        });
        console.log("撮影した写真:", photo);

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
        console.log("保存されたアセット:", asset);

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
        console.log("選択した画像:", result.assets[0]);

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
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.libraryButton}
            onPress={pickImageFromLibrary}
          >
            <Text style={styles.buttonText}>📷</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shutterButton} onPress={takePicture}>
            <View style={styles.shutterButtonInner} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.flipButton}
            onPress={toggleCameraFacing}
          >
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
