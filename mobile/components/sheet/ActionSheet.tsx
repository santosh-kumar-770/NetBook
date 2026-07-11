import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../constants/theme";

type Props = {
  visible: boolean;
  onClose: () => void;
};

type MenuItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
};

const MenuItem = ({ icon, title, onPress }: MenuItemProps) => (
  <TouchableOpacity
    style={styles.item}
    activeOpacity={0.8}
    onPress={onPress}
  >
    <Ionicons
      name={icon}
      size={24}
      color={COLORS.primary}
    />

    <Text style={styles.itemText}>
      {title}
    </Text>
  </TouchableOpacity>
);

export default function ActionSheet({
  visible,
  onClose,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <View style={styles.container}>
        <Pressable
          style={styles.overlay}
          onPress={onClose}
        />

        <View style={styles.sheet}>
          <View style={styles.handle} />

          <Text style={styles.title}>
            Create
          </Text>

          <MenuItem
            icon="rocket-outline"
            title="Start Session"
            onPress={() => {
              onClose();
              router.push("/event/create");
            }}
          />

          <MenuItem
            icon="person-outline"
            title="Add Person"
            onPress={() => {}}
          />

          <MenuItem
            icon="document-text-outline"
            title="Quick Note"
            onPress={() => {}}
          />

          <MenuItem
            icon="bulb-outline"
            title="Idea"
            onPress={() => {}}
          />

          <MenuItem
            icon="calendar-outline"
            title="Follow-up"
            onPress={() => {}}
          />

          <TouchableOpacity
            style={styles.cancel}
            onPress={onClose}
          >
            <Text style={styles.cancelText}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.30)",
  },

  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 35,
  },

  handle: {
    width: 55,
    height: 5,
    borderRadius: 20,
    backgroundColor: "#D1D5DB",
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: 18,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
  },

  itemText: {
    marginLeft: 18,
    fontSize: 18,
    color: COLORS.black,
    fontWeight: "500",
  },

  cancel: {
    marginTop: 12,
    backgroundColor: "#F3F4F6",
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
  },

  cancelText: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.black,
  },
});