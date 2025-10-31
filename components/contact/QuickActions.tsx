import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function QuickActions() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.leftIcon}>
          <Ionicons name="person-add" size={18} color="#2563EB" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Lời mời kết bạn</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View style={styles.leftIcon}>
          <MaterialIcons name="contact-page" size={18} color="#10B981" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Danh bạ máy</Text>
          <Text style={styles.sub}>Các liên hệ dùng Zalo</Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF1F2",
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 12,
    padding: 12,
  },
  row: { flexDirection: "row", alignItems: "center" },
  leftIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  title: { fontSize: 14, color: "#111827", fontWeight: "600" },
  sub: { fontSize: 12, color: "#6B7280", marginTop: 2 },
  divider: { height: 8 },
});
