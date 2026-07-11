import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

type Props = {
  visible: boolean;
  onClose: () => void;
  eventId: string;
};

export default function ActionSheet({
  visible,
  onClose,
  eventId,
}: Props) {

  function navigate(path: string) {
    onClose();

    router.push({
      pathname: path as any,
      params: {
        eventId,
      },
    });
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <Pressable
        style={styles.overlay}
        onPress={onClose}
      />

      <View style={styles.sheet}>

        <View style={styles.handle} />

        <Text style={styles.title}>
          Create
        </Text>

        <Menu
          icon="person-outline"
          title="Add Person"
          onPress={() =>
            navigate("/person/create")
          }
        />

        <Menu
          icon="document-text-outline"
          title="Add Note"
          onPress={() =>
            navigate("/note/create")
          }
        />

        <Menu
          icon="bulb-outline"
          title="Add Idea"
          onPress={() =>
            navigate("/idea/create")
          }
        />

        <Menu
          icon="calendar-outline"
          title="Add Follow-up"
          onPress={() =>
            navigate("/followup/create")
          }
        />

      </View>

    </Modal>
  );
}

function Menu({
  icon,
  title,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={24}
        color={COLORS.primary}
      />

      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,.25)",
  },

  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingBottom: 36,
  },

  handle: {
    width: 60,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#D1D5DB",
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 18,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
  },

  text: {
    fontSize: 18,
    marginLeft: 18,
    fontWeight: "600",
  },

});