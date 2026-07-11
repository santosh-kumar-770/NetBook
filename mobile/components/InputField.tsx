import { View, Text, TextInput, StyleSheet } from "react-native";
import { COLORS } from "../constants/theme";

type Props = {
  label: string;
  placeholder: string;
};

export default function InputField({
  label,
  placeholder,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
      </Text>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },

  label: {
    fontSize: 15,
    marginBottom: 8,
    color: COLORS.gray,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "white",

    borderRadius: 18,

    borderWidth: 1,

    borderColor: "#E2E8F0",

    paddingHorizontal: 18,

    height: 58,

    fontSize: 16,
  },
});