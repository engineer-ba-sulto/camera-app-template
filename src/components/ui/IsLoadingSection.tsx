import { Text, View } from "react-native";

export default function IsLoadingSection({ isLoading }: { isLoading: boolean }) {
  return (
    <>
      {isLoading && (
        <View className="p-4 mb-5 rounded-lg bg-white w-full">
          <Text className="text-base text-center text-primary font-medium">
            分析中...
          </Text>
        </View>
      )}
    </>
  );
}
