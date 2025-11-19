import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Linking, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function MindScreen() {
  // State for memory game
  const [gameStarted, setGameStarted] = useState(false);
  const [sequence, setSequence] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [showSequence, setShowSequence] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Calm music function
  function openCalmMusic(url: string) {
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Alert.alert("Error", "Cannot open this URL");
        }
      })
      .catch((err) => {
        console.error("An error occurred", err);
        Alert.alert("Error", "Unable to open the link");
      });
  }

  // Start memory game
  const startMemoryGame = () => {
    const newSequence = Array.from({ length: 5 }, () => Math.floor(Math.random() * 9) + 1);
    setSequence(newSequence);
    setShowSequence(true);
    setUserInput([]);
    setCurrentIndex(0);
    setGameStarted(true);

    setTimeout(() => setShowSequence(false), 3000); // Show sequence for 3 seconds
  };

  // Handle user input in memory game
  const handlePress = (num: number) => {
    const newInput = [...userInput, num];
    setUserInput(newInput);

    if (sequence[currentIndex] !== num) {
      Alert.alert("Game Over", "Wrong number! Try again.", [{ text: "Restart", onPress: startMemoryGame }]);
    } else if (currentIndex === sequence.length - 1) {
      Alert.alert("Success!", "You remembered the sequence!", [{ text: "Play Again", onPress: startMemoryGame }]);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Render memory game if started
  if (gameStarted) {
    return (
      <View style={styles.container}>
        <Text style={styles.memoryHeader}>Memorize The Sequence</Text>

        <View style={styles.sequenceBox}>
          {showSequence ? (
            <Text style={styles.sequenceText}>{sequence.join(" ")}</Text>
          ) : (
            <Text style={styles.sequenceText}>Your turn!</Text>
          )}
        </View>

        <View style={styles.buttonsRow}>
          {Array.from({ length: 9 }, (_, i) => (
            <TouchableOpacity key={i} style={styles.numberBtn} onPress={() => handlePress(i + 1)}>
              <Text style={styles.numberText}>{i + 1}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.startBtn, { marginTop: 20, alignSelf: "center", paddingHorizontal: 30, paddingVertical: 15, borderRadius: 15 }]} onPress={() => setGameStarted(false)}>
          <Text style={[styles.startBtnText, { fontSize: 18 }]}>BACK</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Render main Mind screen
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mind</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="gray" />
        <TextInput placeholder="Search..." style={styles.searchInput} />
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#F69C16" }]}
          onPress={() => openCalmMusic("https://www.youtube.com/watch?v=2OEL4P1Rz04")}
        >
          <Text style={styles.cardText}>Coping with stress</Text>
          <Ionicons name="play-circle" size={40} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#F392E3" }]}
          onPress={() => openCalmMusic("https://www.youtube.com/watch?v=C9hMaqQFKXk")}
        >
          <Text style={styles.cardText}>Balance Within</Text>
          <Ionicons name="play-circle" size={40} color="white" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Quiz your mind</Text>

      <ScrollView>
        <View style={[styles.quizCard, { backgroundColor: "#B6EEB2" }]}>
          <Text style={styles.quizText}>Mind mastery Challenge</Text>
          <TouchableOpacity style={styles.startBtn} onPress={startMemoryGame}>
            <Text style={styles.startBtnText}>Start</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.quizCard, { backgroundColor: "#CCECF5" }]}>
          <Text style={styles.quizText}>Harmony within you</Text>
          <TouchableOpacity style={styles.startBtn}>
            <Text style={styles.startBtnText}>Start</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.quizCard, { backgroundColor: "#E78383" }]}>
          <Text style={styles.quizText}>Balance</Text>
          <TouchableOpacity style={styles.startBtn}>
            <Text style={styles.startBtnText}>Start</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E1", padding: 20 },
  header: { fontSize: 35, fontWeight: "bold", marginBottom: 20, marginTop: 50 },

  memoryHeader: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0d0d0cff",
    textAlign: "center",
    marginTop: 100, // moved down from top
    marginBottom: 20,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 20,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchInput: { flex: 1, padding: 8 },

  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  card: {
    flex: 1,
    height: 150,
    borderRadius: 20,
    padding: 15,
    marginHorizontal: 5,
    justifyContent: "space-between",
  },
  cardText: { color: "white", fontSize: 16, fontWeight: "bold" },

  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 10 },

  quizCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 10,
  },
  quizText: { fontSize: 18, fontWeight: "500" },
  startBtn: {
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 25,
    alignSelf: "flex-end",
    marginTop: 10,
  },
  startBtnText: {
    fontWeight: "bold",
    color: "#333",
  },

  // Memory game styles
  sequenceBox: {
    marginBottom: 50,
    padding: 20,
    backgroundColor: "#FFE6EE",
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
  },
  sequenceText: { fontSize: 25, fontWeight: "normal" },
  buttonsRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  numberBtn: {
    width: 60,
    height: 60,
    margin: 5,
    borderRadius: 30,
    backgroundColor: "#FFB6C1",
    justifyContent: "center",
    alignItems: "center",
  },
  numberText: { color: "white", fontSize: 20, fontWeight: "bold" },
});
