import { StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";
import CameraComponent from "@/components/ui/CameraView";

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Camera App</Text>
      <View style={styles.cameraContainer}>
        <CameraComponent />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  cameraContainer: {
    flex: 1,
    width: "100%",
    marginTop: 20,
  },
});
