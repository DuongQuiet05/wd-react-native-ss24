import ContactList from "@/components/contact/ContactList";
import QuickActions from "@/components/contact/QuickActions";
import SegmentControl from "@/components/contact/SegmentControl";
import TopSwitchTabs from "@/components/contact/TopSwitchTabs";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ContactList
        header={
          <View>
            <TopSwitchTabs />
            <QuickActions />
            <SegmentControl />
          </View>
        }
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
});
