import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function Home({ navigation }) {
  return (
    <View style={styles.page}>
      {/* Header */}
      <Text style={styles.header}>Hello User!</Text>

      {/* Search */}
      <TextInput placeholder="Type something..." style={styles.searchBox} />

      {/* Main content scrollable */}
      <ScrollView style={styles.mainContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Section A</Text>
          <Text style={styles.sectionText}>This area can be used for any app content.</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Open</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Section B</Text>
          <Text style={styles.sectionText}>Another section for general purpose.</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Open</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Section C</Text>
          <Text style={styles.sectionText}>You can replace this with anything needed.</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Open</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom menu */}
      <View style={styles.bottomMenu}>
        <TouchableOpacity>
          <Text style={[styles.menuItem, styles.activeMenu]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.menuItem}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.menuItem}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginVertical: 12 },
  searchBox: { borderWidth: 1, borderRadius: 6, padding: 8, marginHorizontal: 16, marginBottom: 10 },
  mainContent: { flex: 1, marginHorizontal: 16 },
  section: { backgroundColor: "#eee", padding: 12, borderRadius: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  sectionText: { fontSize: 14, color: "#555", marginBottom: 6 },
  button: { backgroundColor: "#007bff", padding: 8, borderRadius: 5, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
  bottomMenu: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 12, borderTopWidth: 1, borderColor: "#ccc" },
  menuItem: { fontSize: 15, fontWeight: "bold" },
  activeMenu: { color: "#007bff" }
});
