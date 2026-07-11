import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";

export default function FloatingButton({
  onPress,
}: {
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <Ionicons
        name="add"
        size={34}
        color="white"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",

    right: 24,

    bottom: 34,

    width: 72,

    height: 72,

    borderRadius: 36,

    backgroundColor: COLORS.primary,

    justifyContent: "center",

    alignItems: "center",

    shadowColor: "#2563EB",

    shadowOffset: {
      width: 0,
      height: 12,
    },

    shadowOpacity: 0.3,

    shadowRadius: 18,

    elevation: 12,
  },
});