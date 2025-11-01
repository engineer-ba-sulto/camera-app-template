import { ActivityIndicator, View } from "react-native";

export default function LoadingIndicator({
  isLoading,
}: {
  isLoading: boolean;
}) {
  return (
    <>
      {isLoading && (
        <View className="p-4 mb-5 rounded-lg w-full">
          <ActivityIndicator size="large" />
        </View>
      )}
    </>
  );
}
