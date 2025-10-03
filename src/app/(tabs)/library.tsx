import { useImageAnalysis } from "@/hooks/useImageAnalysis";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const [image, setImage] = useState<string | null>(null);
  const { analysis, isLoading, error, analyzeImage, clearAnalysis } =
    useImageAnalysis();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setImage(base64Image);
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
    <View className="flex-1">
      {image ? (
        <SafeAreaView className="flex-1 items-center">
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
            <IsLoadingSec isLoading={isLoading} />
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
          {isLoading && (
            <View className="p-4 mb-5 rounded-lg bg-white w-full">
              <Text className="text-base text-center text-primary font-medium">
                分析中...
              </Text>
            </View>
          )}

          {error && (
            <View className="p-4 mb-5 rounded-lg bg-white w-full">
              <Text className="text-base text-center text-error font-medium">
                エラー: {error}
              </Text>
            </View>
          )}

          {analysis && (
            <View className="flex-1 w-full px-2">
              <Text className="text-base leading-6 text-gray-800">
                {analysis}
              </Text>
            </View>
          )}
        </ScrollView>
        </SafeAreaView>
      ) : (
        <View className="flex-1 items-center justify-center">
          <Text className="text-center mb-5 text-base text-gray-800">
            画像を選択するには下のボタンを押してください
          </Text>
          <Button title="ライブラリから選択" onPress={pickImage} />
        </View>
      )}
    </View>
  );
}
