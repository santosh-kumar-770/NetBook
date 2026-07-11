import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { COLORS } from "../../constants/theme";
import { EventService } from "../../services/eventService";

import InputField from "../../components/common/InputField";
import PrimaryButton from "../../components/common/PrimaryButton";
import SelectField from "../../components/common/SelectField";

export default function CreateSessionScreen() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim() || !category) {
      Alert.alert(
        "Missing Details",
        "Please enter a session name and category."
      );
      return;
    }

    try {
      setLoading(true);

      const now = new Date();

      const categoryMap: Record<string, string> = {
        "🏆 Hackathon": "hackathon",
        "🏢 Expo": "expo",
        "🚀 Meetup": "meetup",
        "🎤 Conference": "conference",
        "🎓 College Event": "college",
        "📍 Other": "other",
      };

      await EventService.createEvent({
        title,
        event_type: categoryMap[category] || "other",
        city,
        description,
        event_date: now.toISOString().split("T")[0],
        event_time: now.toTimeString().split(" ")[0],
      });

      Alert.alert(
        "Success 🎉",
        "Session created successfully!"
      );

      router.back();
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Unable to create session."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Start Session
        </Text>

        <Text style={styles.subtitle}>
          Capture every meaningful connection.
        </Text>

        <InputField
          label="Session Name"
          placeholder="DataHack Summit 2026"
          value={title}
          onChangeText={setTitle}
        />

        <SelectField
          label="Category"
          value={category}
          options={[
            "🏆 Hackathon",
            "🏢 Expo",
            "🚀 Meetup",
            "🎤 Conference",
            "🎓 College Event",
            "📍 Other",
          ]}
          onSelect={setCategory}
        />

        <InputField
          label="City"
          placeholder="Bangalore"
          value={city}
          onChangeText={setCity}
        />

        <InputField
          label="Description"
          placeholder="Write a short description..."
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <PrimaryButton
          title={loading ? "Creating..." : "Create Session"}
          onPress={handleCreate}
          disabled={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 30,
  },
});