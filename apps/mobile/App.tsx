import { PRODUCT } from "@repo/brand";
import { Text, View } from "react-native";

/** Expo app boundary for installed family/staff experiences. */
export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: "600" }}>{PRODUCT.name}</Text>
      <Text>{PRODUCT.tagline}</Text>
    </View>
  );
}
