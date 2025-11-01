import { Text, View } from "react-native";

export default function ErrorMessage({ error }: { error: string }) {
  return (
    <>
      {error && (
        <View className="p-4 mb-5 rounded-lg bg-white w-full">
          <Text className="text-base text-center text-error font-medium">
            エラー: {error}
          </Text>
        </View>
      )}
    </>
  );
}
