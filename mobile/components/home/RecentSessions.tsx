import { View, Text, StyleSheet } from "react-native";
import SessionCard from "./SessionCard";
import { COLORS } from "../../constants/theme";

export default function RecentSessions() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Recent Sessions
      </Text>

      <SessionCard
        title="DataHack Summit 2026"
        location="Bangalore"
        date="Today"
      />

      <SessionCard
        title="Google DevFest"
        location="Hyderabad"
        date="Yesterday"
      />

      <SessionCard
        title="Startup Meetup"
        location="Bangalore"
        date="Last Week"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 10,
  },

  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: 18,
  },
});