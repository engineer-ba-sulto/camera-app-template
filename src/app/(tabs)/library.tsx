import { useImageAnalysis } from "@/hooks/useImageAnalysis";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Button, Image, Text, View } from "react-native";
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
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-gray-900">Library</Text>
      {image ? (
        <View className="items-center mb-5">
          <Image
            source={{ uri: image }}
            className="aspect-video w-full rounded-lg border-2 border-gray-300"
          />
          <Button
            title="AI分析開始"
            onPress={startAnalysis}
            disabled={isLoading}
          />
          <Button title="画像をクリア" onPress={clearImage} />
        </View>
      ) : (
        <Button title="ライブラリから選択" onPress={pickImage} />
      )}
    </SafeAreaView>
  );
}
