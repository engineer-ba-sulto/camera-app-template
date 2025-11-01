import AnalysisResult from "@/components/camera/AnalysisResult";
import CameraComponent from "@/components/camera/CameraView";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingIndicator from "@/components/shared/LoadingIndicator";
import { useImageAnalysis } from "@/hooks/useImageAnalysis";
import { useState } from "react";
import { Button, Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MainScreen() {
  const [image, setImage] = useState<string | null>(null);
  const { analysis, isLoading, error, analyzeImage, clearAnalysis } =
    useImageAnalysis();

  const handlePictureTaken = (base64Image: string) => {
    setImage(base64Image);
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
    <View className="flex-1">
      {!image ? (
        <View className="flex-1 bg-black">
          <CameraComponent onPictureTaken={handlePictureTaken} />
        </View>
      ) : (
        <SafeAreaView className="flex-1">
          <ScrollView>
            <Image
              source={{ uri: image }}
              className="aspect-square w-full rounded-lg border-2 border-gray-300"
            />
            <Button
              title="AI分析開始"
              onPress={startAnalysis}
              disabled={isLoading}
            />
            <Button title="画像をクリア" onPress={clearImage} />
            <LoadingIndicator isLoading={isLoading} />
            <ErrorMessage error={error!} />
            <AnalysisResult analysis={analysis} />
          </ScrollView>
        </SafeAreaView>
      )}
    </View>
  );
}
