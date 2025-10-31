import { MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const rows = [
  { place: "Đà Lạt", code: "440765" },
  { place: "Tiền Giang", code: "864379" },
  { place: "Kiên Giang", code: "556519" },
];

export default function LotteryCard() {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View style={styles.dot} />
        <Text style={styles.headerText}>Dò vé số</Text>
        <Text style={styles.region}> · Miền Nam</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHead}>
          <MaterialCommunityIcons name="fire" size={18} color="#F97316" />
          <Text style={styles.cardHeadText}>Xem chi tiết kết quả hôm nay</Text>
        </View>

        <View style={styles.divider} />

        {rows.map((r) => (
          <View key={r.place} style={styles.row}>
            <Text style={styles.place}>{r.place}</Text>
            <Text style={styles.code}>{r.code}</Text>
          </View>
        ))}

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.btn, styles.btnLight]}
            activeOpacity={0.85}
          >
            <Octicons name="calendar" size={16} color="#b45309" />
            <Text style={[styles.btnText, { color: "#b45309" }]}>
              Dò kết quả xổ số hằng ngày
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnPrimary]}
            activeOpacity={0.9}
          >
            <Text style={[styles.btnText, { color: "#fff" }]}>Dò ngay</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  dot: {
    width: 6,
    height: 6,
    backgroundColor: "#ef4444",
    borderRadius: 3,
    marginRight: 6,
  },
  headerText: { fontSize: 14, fontWeight: "600", color: "#111827" },
  region: { color: "#6B7280", fontSize: 12 },

  card: {
    backgroundColor: "#FFF7ED",
    marginHorizontal: 12,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FED7AA",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  cardHead: { flexDirection: "row", alignItems: "center" },
  cardHeadText: { marginLeft: 6, color: "#9A3412", fontWeight: "600" },
  divider: { height: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  place: { color: "#374151", fontSize: 14 },
  code: { color: "#B91C1C", fontSize: 14, fontWeight: "700" },

  btnRow: { flexDirection: "row", gap: 10, marginTop: 10 },
  btn: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  btnLight: { backgroundColor: "#FFEDD5" },
  btnPrimary: { backgroundColor: "#F59E0B" },
  btnText: { fontSize: 12, fontWeight: "600" },
});
