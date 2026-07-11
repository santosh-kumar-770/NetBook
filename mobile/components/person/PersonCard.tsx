import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Person } from "../../types/person";
import { COLORS, SHADOW } from "../../constants/theme";

type Props = {
  person: Person;
};

export default function PersonCard({ person }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={() =>
        router.push(`/person/${person.id}`)
      }
    >
      <View style={styles.avatar}>
        <Ionicons
          name="person"
          size={28}
          color="white"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>
          {person.name}
        </Text>

        <Text style={styles.role}>
          {person.role}
        </Text>

        <Text style={styles.company}>
          {person.company}
        </Text>
      </View>

      <View style={styles.right}>
        <View style={styles.rating}>
          <Text style={styles.star}>
            ⭐ {person.rating}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={18}
          color="#9CA3AF"
          style={{ marginTop: 10 }}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    ...SHADOW,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.black,
  },

  role: {
    marginTop: 4,
    color: COLORS.gray,
    fontSize: 15,
  },

  company: {
    marginTop: 2,
    color: COLORS.gray,
  },

  right: {
    alignItems: "center",
  },

  rating: {
    backgroundColor: "#FFF7E6",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
  },

  star: {
    fontWeight: "700",
  },
});