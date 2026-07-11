import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";

import Header from "../../components/common/Header";
import FloatingButton from "../../components/home/FloatingButton";
import ActionSheet from "../../components/sheet/ActionSheet";
import SessionList from "../../components/home/SessionList";

import { Event } from "../../types/event";
import { EventService } from "../../services/eventService";
import { COLORS } from "../../constants/theme";

export default function HomeScreen() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);

  async function loadEvents() {
    try {
      const data = await EventService.getEvents();
      setEvents(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Header />

      <SessionList
        events={events}
        loading={loading}
      />

      <FloatingButton
        onPress={() => setSheetOpen(true)}
      />

      <ActionSheet
        visible={sheetOpen}
        onClose={() => {
          setSheetOpen(false);
          loadEvents();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});