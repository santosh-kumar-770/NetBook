import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

import { PersonService } from "../../services/personService";
import { Person } from "../../types/person";
import { COLORS } from "../../constants/theme";

export default function PersonDetailScreen() {
  const { id } = useLocalSearchParams();

  const [person, setPerson] = useState<Person | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPerson();
  }, []);

  async function loadPerson() {
    try {
      const people = await PersonService.getPeople();

      const selected = people.find(
        (p) => p.id === Number(id)
      );

      setPerson(selected || null);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    Alert.alert(
      "Delete Person",
      "Are you sure you want to delete this person?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await PersonService.deletePerson(
                Number(id)
              );

              Alert.alert(
                "Success",
                "Person deleted successfully."
              );

              router.back();
            } catch (error) {
              console.log(error);

              Alert.alert(
                "Error",
                "Unable to delete person."
              );
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (!person) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Person not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.name}>
          {person.name}
        </Text>

        <Text style={styles.role}>
          {person.role}
        </Text>

        <Text style={styles.rating}>
          ⭐ {person.rating}/5
        </Text>

        <Info
          title="Company"
          value={person.company}
        />

        <Info
          title="Topics Discussed"
          value={person.topics_discussed}
        />

        <Info
          title="Projects"
          value={person.projects}
        />

        <Info
          title="How They Help Me"
          value={person.how_they_help_me}
        />

        <Info
          title="How I Can Help"
          value={person.how_i_can_help}
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              router.push({
                pathname: "/person/create",
                params: {
                  eventId: String(person.event),
                  personId: String(person.id),
                },
              })
            }
          >
            <Text style={styles.editText}>
              Edit
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <Text style={styles.deleteText}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  if (!value) return null;

  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoTitle}>
        {title}
      </Text>

      <Text style={styles.infoValue}>
        {value}
      </Text>
    </View>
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

  name: {
    fontSize: 34,
    fontWeight: "800",
    color: COLORS.black,
  },

  role: {
    fontSize: 18,
    color: COLORS.gray,
    marginTop: 6,
  },

  rating: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F59E0B",
    marginTop: 10,
    marginBottom: 28,
  },

  infoCard: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  infoTitle: {
    color: "#6B7280",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },

  infoValue: {
    color: COLORS.black,
    fontSize: 16,
    lineHeight: 24,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 30,
  },

  editButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginRight: 10,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#EF4444",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginLeft: 10,
  },

  editText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },

  deleteText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});