import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  active?: "friends" | "groups" | "oa";
  onChange?: (k: Props["active"]) => void;
};
export default function TopSwitchTabs({ active = "friends", onChange }: Props) {
  const items: { key: Props["active"]; label: string }[] = [
    { key: "friends", label: "BẠN BÈ" },
    { key: "groups", label: "NHÓM" },
    { key: "oa", label: "OA" },
  ];
  return (
    <View style={styles.wrap}>
      {items.map((it) => {
        const on = active === it.key;
        return (
          <TouchableOpacity
            key={it.key}
            style={[styles.tab, on && styles.tabOn]}
            onPress={() => onChange?.(it.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, on && styles.tabTextOn]}>
              {it.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flexDirection: "row", backgroundColor: "#E5E7EB" },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center" },
  tabOn: { backgroundColor: "#fff" },
  tabText: { fontSize: 12, color: "#6B7280", fontWeight: "600" },
  tabTextOn: { color: "#111827" },
});
