import {
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function NearbyFood() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Món ngon gần bạn trên Zalo Connect</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#9CA3AF" />
        <TextInput
          placeholder="Mặt hàng"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
        />
      </View>

      <View style={styles.pills}>
        <Pill
          icon={<Ionicons name="navigate" size={16} color="#334155" />}
          label="Gần bạn"
        />
        <Pill
          icon={
            <MaterialCommunityIcons name="food" size={16} color="#334155" />
          }
          label="Thực phẩm"
        />
        <Pill
          icon={<MaterialIcons name="fastfood" size={16} color="#334155" />}
          label="Đồ ăn vặt"
        />
        <Pill
          icon={
            <MaterialCommunityIcons
              name="silverware-fork-knife"
              size={16}
              color="#334155"
            />
          }
          label="Đặc sản"
        />
      </View>
    </View>
  );
}

function Pill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <TouchableOpacity style={styles.pill} activeOpacity={0.85}>
      <View style={styles.pillIcon}>{icon}</View>
      <Text style={styles.pillText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  title: { fontSize: 14, color: "#111827", fontWeight: "600", marginBottom: 8 },
  searchBox: {
    height: 38,
    borderRadius: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    flexDirection: "row",
    alignItems: "center",
  },
  input: { marginLeft: 6, flex: 1, fontSize: 14, color: "#111827" },
  pills: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  pill: {
    flex: 1,
    marginRight: 8,
    height: 64,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  pillIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  pillText: { fontSize: 12, color: "#334155", fontWeight: "600" },
});
