import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { COLORS, SHADOW } from "../../constants/theme";
import { Event } from "../../types/event";

type Props = {
  event: Event;
};

export default function SessionCard({ event }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() =>
        router.push(`/workspace/${event.id}`)
      }
    >
      <View style={styles.icon}>
        <Ionicons
          name="calendar-outline"
          size={22}
          color={COLORS.primary}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>
          {event.title}
        </Text>

        <Text style={styles.subtitle}>
          {event.city} • {event.event_type}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color={COLORS.gray}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    ...SHADOW,
  },

  icon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 4,
    color: COLORS.gray,
  },
});