import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  value?: "all" | "recent";
  onChange?: (v: Props["value"]) => void;
};
export default function SegmentControl({ value = "all", onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <TouchableOpacity
        onPress={() => onChange?.("all")}
        style={[styles.btn, value === "all" && styles.on]}
        activeOpacity={0.8}
      >
        <Text style={[styles.txt, value === "all" && styles.txtOn]}>
          Tất cả
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => onChange?.("recent")}
        style={[styles.btn, value === "recent" && styles.on]}
        activeOpacity={0.8}
      >
        <Text style={[styles.txt, value === "recent" && styles.txtOn]}>
          Mới truy cập
        </Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    backgroundColor: "#fff",
  },
  btn: {
    flex: 1,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  on: { backgroundColor: "#E5E7EB" },
  txt: { fontSize: 13, color: "#4B5563", fontWeight: "600" },
  txtOn: { color: "#111827" },
});
