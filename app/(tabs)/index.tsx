import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const messages = [
  {
    id: "1",
    name: "Media Box",
    message: "Zing MP3: [APP] Hãy để KAKA khai...",
    time: "",
    unread: true,
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968841.png",
    pinned: true,
  },
  {
    id: "2",
    name: "Thời Tiết",
    message: "Chất lượng không khí Sài Gòn ổn...",
    time: "5 giờ",
    unread: true,
    image: "https://cdn-icons-png.flaticon.com/512/414/414825.png",
  },
  {
    id: "3",
    name: "Cộng đồng Game Online",
    message: "Thư Giãn Sảng Khoái Cùng Crazy...",
    time: "T4",
    unread: true,
    image: "https://cdn-icons-png.flaticon.com/512/3208/3208750.png",
  },
  {
    id: "4",
    name: "ZaloPay",
    message: "Bạn có voucher Hóa đơn! Giảm 50K...",
    time: "T2",
    unread: true,
    image: "https://upload.wikimedia.org/wikipedia/vi/3/3d/ZaloPay_Logo.png",
  },
  {
    id: "5",
    name: "Zalo Sticker",
    message: "ỦA ĐANG CHƠI DZUI TỰ NHIÊN KHỊA?...",
    time: "T2",
    unread: true,
    image: "https://cdn-icons-png.flaticon.com/512/727/727399.png",
  },
];

export default function MessageScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageItem item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

function MessageItem({ item }: any) {
  return (
    <TouchableOpacity style={styles.row} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.avatar} />

      <View style={styles.middle}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{item.name}</Text>
          {item.time ? <Text style={styles.time}>{item.time}</Text> : null}
        </View>

        <Text style={styles.message} numberOfLines={1}>
          {item.message}
        </Text>
      </View>

      {item.unread && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>N</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E5E7EB",
  },
  middle: { flex: 1, marginLeft: 10 },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { fontSize: 15, fontWeight: "600", color: "#111827" },
  time: { fontSize: 12, color: "#9CA3AF" },
  message: { fontSize: 13, color: "#4B5563", marginTop: 2 },
  badge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  separator: {
    height: 0.5,
    backgroundColor: "#E5E7EB",
    marginLeft: 70,
  },
});
