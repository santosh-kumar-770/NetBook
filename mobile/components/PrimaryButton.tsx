import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/theme";

export default function PrimaryButton({
  title,
}: {
  title: string;
}) {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,

    height: 58,

    borderRadius: 18,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 18,
  },

  text: {
    color: "white",

    fontSize: 17,

    fontWeight: "700",
  },
});