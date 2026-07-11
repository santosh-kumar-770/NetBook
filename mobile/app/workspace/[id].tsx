import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import {
  router,
  useLocalSearchParams,
  useFocusEffect,
} from "expo-router";

import { EventService } from "../../services/eventService";
import { PersonService } from "../../services/personService";

import { Event } from "../../types/event";
import { Person } from "../../types/person";

import { COLORS } from "../../constants/theme";
import ActionSheet from "../../components/ActionSheet";

export default function WorkspaceScreen() {
  const { id } = useLocalSearchParams();

  const [event, setEvent] = useState<Event | null>(null);
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [sheetVisible, setSheetVisible] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [id])
  );

  async function loadData() {
    try {
      setLoading(true);

      const eventData = await EventService.getEvent(Number(id));
      setEvent(eventData);

      const peopleData = await PersonService.getPeopleByEvent(
        Number(id)
      );

      setPeople(peopleData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (!event) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Workspace not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>

      <Text style={styles.subtitle}>
        {event.event_type} • {event.city}
      </Text>

      <View style={styles.grid}>
        <Card
          title="People"
          count={people.length}
          onPress={() =>
            router.push({
              pathname: "/person",
              params: {
                eventId: String(event.id),
              },
            })
          }
        />

        <Card
          title="Notes"
          count={0}
          onPress={() =>
            router.push({
              pathname: "/note",
              params: {
                eventId: String(event.id),
              },
            })
          }
        />

        <Card
          title="Ideas"
          count={0}
          onPress={() =>
            router.push({
              pathname: "/idea",
              params: {
                eventId: String(event.id),
              },
            })
          }
        />

        <Card
          title="Follow-ups"
          count={0}
          onPress={() =>
            router.push({
              pathname: "/followup",
              params: {
                eventId: String(event.id),
              },
            })
          }
        />
      </View>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setSheetVisible(true)}
      >
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>

      <ActionSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        eventId={String(event.id)}
      />
    </SafeAreaView>
  );
}

function Card({
  title,
  count,
  onPress,
}: {
  title: string;
  count: number;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.number}>{count}</Text>

      <Text style={styles.cardTitle}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 30,
    color: COLORS.gray,
    fontSize: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingVertical: 28,
    alignItems: "center",
    marginBottom: 18,
  },

  number: {
    fontSize: 34,
    fontWeight: "800",
    color: COLORS.primary,
  },

  cardTitle: {
    marginTop: 10,
    fontSize: 16,
    color: COLORS.gray,
  },

  fab: {
    position: "absolute",
    right: 24,
    bottom: 30,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  plus: {
    color: "white",
    fontSize: 36,
    fontWeight: "700",
  },
});