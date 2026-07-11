import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";

type Props = {
  label: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
};

export default function SelectField({
  label,
  value,
  options,
  onSelect,
}: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>

        <TouchableOpacity
          style={styles.input}
          onPress={() => setVisible(true)}
        >
          <Text
            style={[
              styles.value,
              !value && styles.placeholder,
            ]}
          >
            {value || "Select Category"}
          </Text>

          <Ionicons
            name="chevron-down"
            size={22}
            color={COLORS.gray}
          />
        </TouchableOpacity>
      </View>

      <Modal
        transparent
        visible={visible}
        animationType="fade"
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setVisible(false)}
        >
          <View style={styles.sheet}>
            <Text style={styles.title}>
              Choose Category
            </Text>

            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    onSelect(item);
                    setVisible(false);
                  }}
                >
                  <Text style={styles.optionText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },

  label: {
    marginBottom: 8,
    fontWeight: "600",
    color: COLORS.gray,
  },

  input: {
    height: 56,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  value: {
    fontSize: 16,
    color: COLORS.black,
  },

  placeholder: {
    color: "#94A3B8",
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    maxHeight: "55%",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  option: {
    paddingVertical: 18,
  },

  optionText: {
    fontSize: 18,
    color: COLORS.black,
  },
});