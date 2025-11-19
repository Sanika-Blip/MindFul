import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableHighlight,
} from "react-native";
import { useRouter } from "expo-router";

const practices = [
  { id: "1", title: "Mind", subtitle: "Let's train it!", image: require("@/assets/mind.png") },
  { id: "2", title: "Sleep", subtitle: "Restful Sleep", image: require("@/assets/sleep.png") },
  { id: "3", title: "Relax", subtitle: "Reframe Stress", image: require("@/assets/relax.png") },
  { id: "4", title: "Focus", subtitle: "Focus on work", image: require("@/assets/aim.png") },
  { id: "5", title: "Gratitude", subtitle: "Practice Gratitude", image: require("@/assets/grateful.png") },
  { id: "6", title: "Food", subtitle: "Eat Mindfully", image: require("@/assets/food.png") },
  { id: "7", title: "Hydrate", subtitle: "Drink more Water", image: require("@/assets/drink.png") },
  { id: "8", title: "Body", subtitle: "Move it, Feel it!", image: require("@/assets/move.png") },
];

export default function HomeScreen() {
  const router = useRouter();

const handlePress = (item: typeof practices[0]) => {
  switch (item.id) {
    case "1":
      router.push("/(tabs)/mind");
      break;
    case "2":
      router.push("/(tabs)/sleep");
      break;
    case "3":
      router.push("/(tabs)/relax");
      break;
    case "4":
      router.push("/(tabs)/focus");
      break;
    case "5":
      router.push("/(tabs)/gratitude");
      break;
    case "6":
      router.push("/(tabs)/food");
      break;
    case "7":
      router.push("/(tabs)/hydrate");
      break;
    case "8":
      router.push("/(tabs)/body");
      break;
    default:
      console.log("No page assigned for this card:", item.title);
  }
};



  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hey !</Text>
        <TouchableHighlight>
          <Text style={styles.menu}>⋮</Text>
        </TouchableHighlight>
      </View>

      <Text style={styles.question}>What’s your mood today?</Text>

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest Practices</Text>
      </View>

      {/* Practices Grid */}
      <FlatList
        data={practices}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableHighlight
            style={styles.cardTouchable}
            onPress={() => handlePress(item)}
            underlayColor="#FFD180" // color when card is pressed
          >
            <View style={styles.card}>
              <Image source={item.image} style={styles.cardImage} />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
          </TouchableHighlight>
        )}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E1", padding: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },
  greeting: { fontSize: 28, fontWeight: "bold", color: "black" },
  menu: { fontSize: 28, color: "black" },
  question: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 20,
    color: "#444",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: "600", color: "#333" },
  grid: { paddingBottom: 20 },
  cardTouchable: {
    flex: 1,
    margin: 8,
    borderRadius: 12, // make underlay follow the card's rounded corners
  },
  card: {
    backgroundColor: "#fff",
    minHeight: 200,
    borderRadius: 12,
    alignItems: "center",
    padding: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginTop: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
    marginTop: 0,
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    textAlign: "center",
    alignSelf: "flex-start",
    flexShrink: 1,
    flexWrap: "wrap",
    width: "100%",
  },
});
