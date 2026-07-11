import { View, Text, StyleSheet } from "react-native";

import { COLORS, SHADOW } from "../../constants/theme";

type Props = {
  title: string;

  value: number;
};

export default function StatCard({ title, value }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.number}>{value}</Text>

      <Text style={styles.label}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,

    margin: 8,

    backgroundColor: COLORS.card,

    borderRadius: 24,

    paddingVertical: 28,

    alignItems: "center",

    ...SHADOW,
  },

  number: {
    fontSize: 34,

    fontWeight: "800",

    color: COLORS.primary,
  },

  label: {
    marginTop: 8,

    color: COLORS.gray,

    fontSize: 15,
  },
});