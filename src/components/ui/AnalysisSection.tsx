import { Text, View } from "react-native";

export default function AnalysisSection({ analysis }: { analysis: string }) {
  return (
    <>
      {analysis && (
        <View className="flex-1 w-full px-2">
          <Text className="text-base leading-6 text-gray-800">{analysis}</Text>
        </View>
      )}
    </>
  );
}
