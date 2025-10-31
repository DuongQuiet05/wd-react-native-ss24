import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TabHeader() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.left}>
        <Ionicons name="search" size={20} color="#fff" />
        <Text style={styles.text}>Tìm kiếm</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.right}>
        <MaterialCommunityIcons name="qrcode" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    backgroundColor: "#1FAEEB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 6,
    fontWeight: "500",
  },
  right: {
    padding: 4,
  },
});
