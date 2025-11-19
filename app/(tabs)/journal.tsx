import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

export default function JournalScreen() {
  const router = useRouter();
  const [journals, setJournals] = useState<any[]>([]);
  const deleteJournal = async (id: string) => {
  const saved = await AsyncStorage.getItem("journals");
  if (saved) {
    let parsed = JSON.parse(saved);
    parsed = parsed.filter((j: any) => j.id !== id); 
    await AsyncStorage.setItem("journals", JSON.stringify(parsed));
    setJournals(parsed); 
  }
};



  useFocusEffect(
    useCallback(() => {
      const loadJournals = async () => {
        const saved = await AsyncStorage.getItem("journals");
        if (saved) setJournals(JSON.parse(saved));
        else setJournals([]);
      };
      loadJournals();
    }, [])
  );

  return (
    <View style={styles.container}>

      <View style={styles.topBar}>
        <TouchableOpacity>
          <Ionicons name="calendar-outline" size={26} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/write")}>
          <Ionicons name="add-outline" size={28} color="#000" />
        </TouchableOpacity>
      </View>


      <Text style={styles.date}>Wednesday , November 10</Text>
      <Text style={styles.greeting}>Good Morning Buddy !</Text>


      {journals.length === 0 ? (
        <>
          <Text style={styles.moto}>
            Your thoughts deserve{"\n"}a safe home.
          </Text>
          <Image
            source={require("../../assets/journal (2).png")}
            style={styles.illustration}
            resizeMode="contain"
          />
          <TouchableOpacity
            style={styles.journalBtn}
            onPress={() => router.push("/write")}
          >
            <Text style={styles.journalBtnText}>Start your first Journal</Text>
          </TouchableOpacity>
        </>
      ) : (
        <FlatList
  data={journals}
  keyExtractor={(item) => item.id}
  contentContainerStyle={{ paddingVertical: 20 }}
  renderItem={({ item }) => (
    <View style={[styles.journalCard, { backgroundColor: item.color }]}>
      <View style={styles.cardHeader}>
        <Text style={styles.journalTitle}>{item.title}</Text>


        <TouchableOpacity onPress={() => deleteJournal(item.id)}>
          <Ionicons name="trash-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <Text numberOfLines={2} style={styles.journalContent}>
        {item.content}
      </Text>
    </View>
  )}
/>

      )}

       <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.push("/home")}   
            >
              <Ionicons name="arrow-back" size={26} color="#fff" />
            </TouchableOpacity>


      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.push("/home")}>
          <Image
            source={require("../../assets/list1.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/journal")}>
          <Image
            source={require("../../assets/journal.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.centerCircle}>
          <Image
            source={require("../../assets/spin.png")}
            style={styles.centerIcon}
          />
        </TouchableOpacity >
        <TouchableOpacity onPress={() => router.push("/recipe")}>
          <Image
            source={require("../../assets/bowl.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Image
            source={require("../../assets/profile.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const NAV_HEIGHT = 70;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E7",
    paddingTop: 60,
  },
  topBar: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  moto: {
    fontSize: 20,
    color: "#000",
    textAlign: "center",
    marginTop: 120,
    top: -60,
  },
  illustration: {
    width: 180,
    height: 160,
    alignSelf: "center",
    marginVertical: 20,
    marginTop: 20,
    top: -60,
  },
  date: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 100,
    marginLeft: 20,
    top: -30,
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    marginTop: 5,
    marginLeft: 20,
    top: -30,
  },
  journalBtn: {
    backgroundColor: "#FFB984",
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 26,
    alignSelf: "center",
    marginTop: 30,
    top: -70,
  },
  journalBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  journalCard: {
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 14,
    minHeight: 100,
  },
  journalTitle: { fontWeight: "700", fontSize: 16, marginBottom: 4 },
  journalContent: { color: "#333" },


  navbar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: NAV_HEIGHT,
    backgroundColor: "#fce19eff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
  },
  navIcon: {
    width: 34,
    height: 38,
    resizeMode: "contain",
  },
  centerCircle: {
    backgroundColor: "#FFF4E1",
    borderRadius: 40,
    padding: 12,
    marginBottom: 25,
    elevation: 3,
    top: -20,
  },
  centerIcon: {
    width: 48,
    height: 48,
    resizeMode: "contain",
  },

  cardHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 6,
},

  backButton: {
    position: "absolute",
    top: 90,   
    left: 10,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 16,
    padding: 2,
  },

});
