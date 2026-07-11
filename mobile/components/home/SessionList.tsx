import {
  FlatList,
  ActivityIndicator,
  View,
  Text,
} from "react-native";

import SessionCard from "./SessionCard";
import { Event } from "../../types/event";
import { COLORS } from "../../constants/theme";

type Props = {
  events: Event[];
  loading: boolean;
};

export default function SessionList({
  events,
  loading,
}: Props) {
  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color={COLORS.primary}
      />
    );
  }

  if (!events.length) {
    return (
      <View
        style={{
          alignItems: "center",
          marginTop: 80,
        }}
      >
        <Text
          style={{
            color: COLORS.gray,
          }}
        >
          No sessions yet
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={events}
      keyExtractor={(item) => item.id!.toString()}
      renderItem={({ item }) => (
        <SessionCard event={item} />
      )}
      contentContainerStyle={{
        padding: 20,
      }}
    />
  );
}