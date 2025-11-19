import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import uuid from "react-native-uuid";
import { Ionicons } from "@expo/vector-icons";
import { BASE_URL } from "../../config";

export default function WriteJournal() {
  const router = useRouter();
  const [entryText, setEntryText] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [emoji, setEmoji] = useState("😊");


  const pickAttachment = async () => {
    try {
      let result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "video/*", "application/pdf"],
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setAttachments((prev) => [...prev, ...result.assets]);
      }
    } catch (err) {
      console.log("Error picking file:", err);
    }
  };


  // const saveJournal = async () => {
  //   if (!entryText.trim()) {
  //     Alert.alert("Empty Journal", "Please write something before saving.");
  //     return;
  //   }

  //   try {
  //     const newEntry = {
  //       id: uuid.v4(),
  //       title: entryText.split(" ").slice(0, 3).join(" ") || "Untitled",
  //       content: entryText,
  //       color: selectedColor || "#FFF3C4",
  //       emoji,
  //       attachments,
  //       createdAt: new Date().toISOString(),
  //     };

  //     const saved = await AsyncStorage.getItem("journals");
  //     const parsed = saved ? JSON.parse(saved) : [];

  //     const updated = [newEntry, ...parsed];
  //     await AsyncStorage.setItem("journals", JSON.stringify(updated));

  //     router.push("/journal"); 
  //   } catch (err) {
  //     console.log("Error saving journal:", err);
  //   }
  // };

  // Save journal to backend
  const saveJournal = async () => {
    if (!entryText.trim()) {
      Alert.alert("Empty Journal", "Please write something before saving.");
      return;
    }

    try {
      const newEntry = {
        title: entryText.split(" ").slice(0, 3).join(" ") || "Untitled",
        content: entryText,
        mood: emoji, // mood = emoji
        date: new Date().toISOString(),
      };

      const res = await fetch(`${BASE_URL}/app/addJournal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry),
      });

      const data = await res.json();

      if (res.ok) {
        Alert.alert("Success", "Journal added successfully!");
        setEntryText("");
        setSelectedColor(null);
        setAttachments([]);
        setEmoji("😊");
        router.push("/journal"); // Go back to journal list page
      } else {
        Alert.alert("Error", data.error || "Failed to add journal.");
      }
    } catch (err) {
      console.log("Error saving journal:", err);
      Alert.alert("Error", "Could not connect to the server.");
    }
  };
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image
          source={require("../../assets/write.png")}
          style={styles.headerIcon}
        />
        <Text style={styles.title}>What happened today?</Text>
      </View>

       <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/journal")}  
      >
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>


      <TextInput
        style={[
          styles.textArea,
          selectedColor && { backgroundColor: selectedColor },
        ]}
        placeholder="Start writing here..."
        placeholderTextColor="#aaa"
        multiline
        value={entryText}
        onChangeText={setEntryText}
      />


      <View style={styles.colorRow}>
        {["#FFB6C1", "#FFFACD", "#E0FFE0", "#D1F2FF", "#E6E6FA", "#FFC0CB"].map(
          (c) => (
            <TouchableOpacity
              key={c}
              onPress={() => setSelectedColor(c)}
              style={[
                styles.colorCircle,
                { backgroundColor: c },
                selectedColor === c && styles.selectedCircle,
              ]}
            />
          )
        )}
      </View>


      <View style={styles.bottomRow}>
        <TouchableOpacity
          onPress={() => setEmoji(emoji === "😊" ? "🥰" : "😊")}
        >
          <Text style={styles.emoji}>{emoji}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={pickAttachment}>
          <Text style={styles.attachText}>📎 Attach</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton} onPress={saveJournal}>
          <LinearGradient
            colors={["#FFB984", "#FF9F68"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.saveGradient}
          >
            <Text style={styles.saveText}>Save ✨</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>


      <View style={styles.attachmentsPreview}>
        {attachments.map((a, i) => (
          <Text key={i} style={styles.attachmentItem}>
            📎 {a.name}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E7",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    top: 30,
  },
  headerIcon: { width: 98, height: 108, marginRight: 8 },
  title: { fontSize: 19, fontWeight: "bold", color: "#000" },

  textArea: {
    flex: 1,
    minHeight: 200,
    borderRadius: 16,
    backgroundColor: "#FFF3C4",
    padding: 14,
    fontSize: 15,
    color: "#000",
    textAlignVertical: "top",
  },

  /* colors */
  colorRow: {
    flexDirection: "row",
    marginTop: 16,
    marginBottom: 20,
    gap: 37,
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selectedCircle: { borderWidth: 3, borderColor: "#000" },


  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  emoji: { fontSize: 32 },
  attachText: { fontSize: 16, color: "#444", marginLeft: 10 },

  saveButton: { flex: 1, marginLeft: 20 },
  saveGradient: {
    borderRadius: 22,
    paddingVertical: 12,
    alignItems: "center",
  },
  saveText: { fontSize: 16, fontWeight: "700", color: "#000" },


  attachmentsPreview: { marginTop: 10 },
  attachmentItem: { fontSize: 14, color: "#333", marginBottom: 4 },

    backButton: {
    position: "absolute",
    top: 40,   
    left: 10,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 16,
    padding: 2,
  },

});
