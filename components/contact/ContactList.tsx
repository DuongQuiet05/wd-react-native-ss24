import React from "react";
import { SectionList, StyleSheet, Text, View } from "react-native";
import ContactRow, { Contact } from "./ContactRow";

export type Section = { title: string; data: Contact[] };

const SECTIONS: Section[] = [
  {
    title: "A",
    data: [
      { id: "1", name: "Ái Vân", avatar: "https://i.pravatar.cc/100?img=11" },
    ],
  },
  {
    title: "B",
    data: [
      { id: "2", name: "Ba Nam", avatar: "https://i.pravatar.cc/100?img=12" },
      { id: "3", name: "Bảo Ngọc", avatar: "https://i.pravatar.cc/100?img=13" },
      { id: "4", name: "Bee", avatar: "https://i.pravatar.cc/100?img=14" },
      { id: "5", name: "Boss", avatar: "https://i.pravatar.cc/100?img=15" },
    ],
  },
  {
    title: "C",
    data: [
      { id: "6", name: "Cường", avatar: "https://i.pravatar.cc/100?img=16" },
    ],
  },
  {
    title: "D",
    data: [
      { id: "7", name: "Duy", avatar: "https://i.pravatar.cc/100?img=17" },
    ],
  },
];

export default function ContactList({
  header,
}: {
  header?: React.ReactElement;
}) {
  return (
    <SectionList
      sections={SECTIONS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ContactRow item={item} />}
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.sectionHdr}>
          <Text style={styles.sectionTxt}>{title}</Text>
        </View>
      )}
      stickySectionHeadersEnabled
      SectionSeparatorComponent={() => <View style={{ height: 0 }} />}
      ItemSeparatorComponent={() => <View style={styles.sep} />}
      ListHeaderComponent={header}
      contentContainerStyle={{ paddingBottom: 16 }}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  sectionHdr: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  sectionTxt: { color: "#6B7280", fontWeight: "700", fontSize: 12 },
  sep: { height: 0.5, backgroundColor: "#E5E7EB", marginLeft: 66 },
});
