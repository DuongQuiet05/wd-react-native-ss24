import LotteryCard from "@/components/explore/LotteryCard";
import NearbyFood from "@/components/explore/NearbyFood";
import UtilitiesGrid from "@/components/explore/UtilitiesGrid";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <UtilitiesGrid />
        <View style={styles.separator} />
        <LotteryCard />
        <View style={styles.separator} />
        <NearbyFood />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F3F4F6" },
  content: { paddingTop: 8, paddingBottom: 20 },
  separator: { height: 10, backgroundColor: "#E5E7EB", marginVertical: 10 },
});
