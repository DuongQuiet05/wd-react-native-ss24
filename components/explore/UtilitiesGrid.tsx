import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Item = { key: string; label: string; icon: React.ReactNode };

const items: Item[] = [
  {
    key: "shop",
    label: "Shop",
    icon: <MaterialIcons name="storefront" size={22} color="#4B6BFB" />,
  },
  {
    key: "homecar",
    label: "Home & Car",
    icon: <Ionicons name="home" size={22} color="#F97316" />,
  },
  {
    key: "sticker",
    label: "Sticker",
    icon: (
      <MaterialCommunityIcons name="sticker-emoji" size={22} color="#A855F7" />
    ),
  },
  {
    key: "egov",
    label: "eGovernment",
    icon: (
      <MaterialCommunityIcons name="account-tie" size={22} color="#06B6D4" />
    ),
  },

  {
    key: "zalopay",
    label: "Ví ZaloPay",
    icon: <MaterialCommunityIcons name="wallet" size={22} color="#3B82F6" />,
  },
  {
    key: "topup",
    label: "Nạp tiền ĐT",
    icon: <MaterialCommunityIcons name="cellphone" size={22} color="#22C55E" />,
  },
  {
    key: "bill",
    label: "Trả Hóa Đơn",
    icon: <MaterialIcons name="request-quote" size={22} color="#EF4444" />,
  },
  {
    key: "fiza",
    label: "Fiza",
    icon: <Octicons name="rocket" size={22} color="#EC4899" />,
  },

  {
    key: "tichluy",
    label: "Tích lũy",
    icon: <FontAwesome5 name="piggy-bank" size={20} color="#10B981" />,
  },
  {
    key: "miniapps",
    label: "Mini Apps",
    icon: <MaterialCommunityIcons name="apps" size={22} color="#7C3AED" />,
  },
];

export default function UtilitiesGrid() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Tiện ích cho bạn</Text>

      <View style={styles.grid}>
        {items.map((it) => (
          <TouchableOpacity
            key={it.key}
            style={styles.cell}
            activeOpacity={0.8}
          >
            <View style={styles.iconWrap}>{it.icon}</View>
            <Text style={styles.label} numberOfLines={2}>
              {it.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const CELL = 4;

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 14,
    color: "#111827",
    marginBottom: 10,
    fontWeight: "600",
  },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  cell: {
    width: `${100 / CELL}%`,
    alignItems: "center",
    marginBottom: 14,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  label: { fontSize: 12, color: "#374151", textAlign: "center" },
});
