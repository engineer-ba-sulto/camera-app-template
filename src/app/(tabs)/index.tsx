import CameraComponent from "@/components/ui/CameraView";
import { useImageAnalysis } from "@/hooks/useImageAnalysis";
import { useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
    <View className="flex-1 bg-gray-100">
      {!image ? (
        <View className="flex-1">
          <CameraComponent
            onPictureTaken={handlePictureTaken}
            onImagePicked={handleImagePicked}
          />
        </View>
      ) : (
        <SafeAreaView className="flex-1 bg-gray-100">
          <Text className="text-2xl font-bold text-center mb-5 text-gray-800 p-5">
            AI Camera App
          </Text>
          <View className="flex-1 p-5">
            <View className="items-center mb-5">
              <Text className="text-base font-semibold mb-2.5 text-gray-800">
                選択された画像:
              </Text>
              <Image
                source={{ uri: image }}
                className="w-full h-64 rounded-lg border-2 border-gray-300"
                resizeMode="contain"
              />
            </View>
          </View>
        </SafeAreaView>
      )}

      {image && (
        <>
          <View className="flex-row justify-around flex-wrap mb-5 w-full gap-2.5 p-5">
            <Button
              title="AI分析開始"
              onPress={startAnalysis}
              disabled={isLoading}
            />
            <Button title="画像をクリア" onPress={clearImage} />
          </View>

          {isLoading && (
            <View className="p-4 mb-5 rounded-lg bg-white w-full mx-5">
              <Text className="text-base text-center text-primary font-medium">
                分析中...
              </Text>
            </View>
          )}

          {error && (
            <View className="p-4 mb-5 rounded-lg bg-white w-full mx-5">
              <Text className="text-base text-center text-error font-medium">
                エラー: {error}
              </Text>
            </View>
          )}

          {analysis && (
            <View className="flex-1 w-full px-5">
              <Text className="text-lg font-semibold mb-2.5 text-gray-800">
                AI分析結果:
              </Text>
              <ScrollView className="flex-1 bg-white rounded-lg p-4 border border-gray-300">
                <Text className="text-base leading-6 text-gray-800">
                  {analysis}
                </Text>
              </ScrollView>
            </View>
          )}
        </>
      )}
    </View>
  );
}
