import CameraComponent from "@/components/ui/CameraView";
import { useImageAnalysis } from "@/hooks/useImageAnalysis";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function MainScreen() {
  const [image, setImage] = useState<string | null>(null);
  const { analysis, isLoading, error, analyzeImage, clearAnalysis } =
    useImageAnalysis();

  const handlePictureTaken = (base64Image: string) => {
    setImage(base64Image);
    // 自動分析は停止し、ユーザーがボタンを押すまで待機
  };

  const handleImagePicked = (base64Image: string) => {
    setImage(base64Image);
    // 自動分析は停止し、ユーザーがボタンを押すまで待機
  };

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
      // 自動分析は停止し、ユーザーがボタンを押すまで待機
    }
  };

  const startAnalysis = () => {
    if (image) {
      analyzeImage(image, "この画像について説明してください。");
    }
  };

  const clearImage = () => {
    setImage(null);
    clearAnalysis();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Camera App</Text>

      <View style={styles.cameraContainer}>
        <CameraComponent
          onPictureTaken={handlePictureTaken}
          onImagePicked={handleImagePicked}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="ライブラリから選択" onPress={pickImage} />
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
      </View>

      {image && (
        <View style={styles.imageContainer}>
          <Text style={styles.imageLabel}>選択された画像:</Text>
          <Image source={{ uri: image }} style={styles.previewImage} />
        </View>
      )}

      {isLoading && (
        <View style={styles.statusContainer}>
          <Text style={styles.loadingText}>分析中...</Text>
        </View>
      )}

      {error && (
        <View style={styles.statusContainer}>
          <Text style={styles.errorText}>エラー: {error}</Text>
        </View>
      )}

      {analysis && (
        <View style={styles.analysisContainer}>
          <Text style={styles.analysisLabel}>AI分析結果:</Text>
          <ScrollView style={styles.analysisScrollView}>
            <Text style={styles.analysisText}>{analysis}</Text>
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  cameraContainer: {
    height: 300,
    width: "100%",
    marginBottom: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "wrap",
    marginBottom: 20,
    width: "100%",
    gap: 10,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  imageLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  previewImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ddd",
  },
  statusContainer: {
    padding: 15,
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: "#fff",
    width: "100%",
  },
  loadingText: {
    fontSize: 16,
    textAlign: "center",
    color: "#007AFF",
    fontWeight: "500",
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
    color: "#FF3B30",
    fontWeight: "500",
  },
  analysisContainer: {
    flex: 1,
    width: "100%",
  },
  analysisLabel: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  analysisScrollView: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  analysisText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },
});
