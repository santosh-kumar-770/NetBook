import { View, Text, StyleSheet } from "react-native";

import { COLORS } from "../../constants/theme";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NetBook</Text>

      <Text style={styles.subtitle}>
        Meaningful connections,
      </Text>

      <Text style={styles.subtitle}>
        beautifully organized.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 30,
  },

  title: {
    fontSize: 40,
    fontWeight: "800",

    color: COLORS.black,

    letterSpacing: -1,
  },

  subtitle: {
    marginTop: 2,

    fontSize: 16,

    color: COLORS.gray,
  },
});