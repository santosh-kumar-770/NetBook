import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../constants/theme";

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>No Networking Events Yet</Text>

      <Text style={styles.subtitle}>
        Create your first event and start documenting every meaningful connection.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.black,
    textAlign: "center",
  },

  subtitle: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 26,
    color: COLORS.gray,
    textAlign: "center",
  },
});