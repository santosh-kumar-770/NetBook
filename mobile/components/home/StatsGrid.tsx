import { View, StyleSheet } from "react-native";
import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <>
      <View style={styles.row}>
        <StatCard title="Events" value={0} />
        <StatCard title="People" value={0} />
      </View>

      <View style={styles.row}>
        <StatCard title="Notes" value={0} />
        <StatCard title="Follow-ups" value={0} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: 16,
  },
});