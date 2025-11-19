
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
  Switch,
  Alert,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";



export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [streak, setStreak] = useState(0);
  const [tasks, setTasks] = useState(0);
  const router = useRouter();



  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "You have been logged out!");
  };

  const theme = {
    background: isDark ? "#1a1a1a" : "#ffffff",
    cardBackground: isDark ? "#2d2d2d" : "#f8f9fa",
    text: isDark ? "#ffffff" : "#333333",
    textSecondary: isDark ? "#b0b0b0" : "#666666",
    border: isDark ? "#404040" : "#e1e5e9",
    accent: "#FFD580",
    accentDark: "#FFB84D",
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      showsVerticalScrollIndicator={false}
    >

      <View style={[styles.headerBg, { backgroundColor: theme.accent }]} />
      <View style={[styles.headerOverlay, { backgroundColor: theme.accentDark }]} />


      <View style={styles.profileSection}>
        <View style={styles.photoContainer}>
          <TouchableOpacity onPress={pickImage} style={styles.photoWrapper}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photo} />
            ) : (
              <View style={[styles.photoPlaceholder, { backgroundColor: theme.cardBackground }]}>
                <Ionicons name="person" size={40} color={theme.textSecondary} />
                <Text style={[styles.photoText, { color: theme.textSecondary }]}>
                  Add Photo
                </Text>
              </View>
            )}
            <View style={styles.cameraIconContainer}>
              <Ionicons name="camera" size={20} color="#fff" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.nameSection}>
          <TextInput
            style={[
              styles.nameInput,
              {
                color: theme.text,
                borderBottomColor: theme.border,
                backgroundColor: theme.cardBackground,
              },
            ]}
            placeholder="Enter your name"
            placeholderTextColor={theme.textSecondary}
            value={name}
            onChangeText={setName}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/home")}   
      >
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>




      <View style={styles.statsSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Your Progress
        </Text>
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: "#FFE5D0" }]}>
            <View style={styles.statIcon}>
              <Ionicons name="flame" size={28} color="#FF6B35" />
            </View>
            <Text style={[styles.statNumber, { color: theme.text }]}>{streak}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
              Day Streak
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: "#D4F5D0" }]}>
            <View style={styles.statIcon}>
              <Ionicons name="checkmark-circle" size={28} color="#4CAF50" />
            </View>
            <Text style={[styles.statNumber, { color: theme.text }]}>{tasks}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
              Tasks Done
            </Text>
          </View>
        </View>
      </View>


      <View style={styles.settingsSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Settings
        </Text>


        <TouchableOpacity
          style={[styles.option, { backgroundColor: "#f8f2deff" }]}
        onPress={() => router.push("/settings")}>
          <View style={styles.optionLeft}>
            <View style={styles.optionIcon}>
              <Ionicons name="settings-outline" size={22} color={theme.accent} />
            </View>
            <Text style={[styles.optionText, { color: theme.text }]}>
              App Settings
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>


        <View style={[styles.option, { backgroundColor: "#cffce5ff" }]}>
          <View style={styles.optionLeft}>
            <View style={styles.optionIcon}>
              <Ionicons
                name={isDark ? "moon" : "sunny"}
                size={22}
                color={theme.accent}
              />
            </View>
            <Text style={[styles.optionText, { color: theme.text }]}>
              {isDark ? "Dark Mode" : "Light Mode"}
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={setIsDark}
            trackColor={{ false: "#767577", true: theme.accent }}
            thumbColor={isDark ? "#fff" : "#f4f3f4"}
          />
        </View>


        <TouchableOpacity
          style={[styles.option, { backgroundColor: "#E0E8FF" }]}
        >
          <View style={styles.optionLeft}>
            <View style={styles.optionIcon}>
              <Ionicons name="notifications-outline" size={22} color={theme.accent} />
            </View>
            <Text style={[styles.optionText, { color: theme.text }]}>
              Notifications
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>


        <TouchableOpacity
          style={[styles.option, { backgroundColor: "#FDE2E4" }]}
        >
          <View style={styles.optionLeft}>
            <View style={styles.optionIcon}>
              <Ionicons name="help-circle-outline" size={22} color={theme.accent} />
            </View>
            <Text style={[styles.optionText, { color: theme.text }]}>
              Help & Support
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>


      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" style={styles.logoutIcon} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBg: {
    height: 200,
    width: "100%",
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
    position: "absolute",
    top: 0,
  },
  headerOverlay: {
    height: 160,
    width: "100%",
    borderBottomLeftRadius: 90,
    borderBottomRightRadius: 90,
    position: "absolute",
    top: 0,
    opacity: 0.8,
  },
  profileSection: {
    alignItems: "center",
    paddingTop: 120,
    paddingBottom: 30,
  },
  photoContainer: {
    marginBottom: 20,
  },
  photoWrapper: {
    position: "relative",
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
    borderStyle: "dashed",
  },
  photoText: {
    fontSize: 12,
    fontWeight: "500",
    marginTop: 4,
  },
  cameraIconContainer: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#4CAF50",
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  nameSection: {
    width: "80%",

  },
  nameInput: {
    fontSize: 18,
    fontWeight: "600",
    borderBottomWidth: 2,
    padding: 12,
    textAlign: "center",
    borderRadius: 50,

  },

  backButton: {
    position: "absolute",
    top: 50,   
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },

  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    paddingLeft: 5,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",

  },
  statCard: {
    flex: 1,
    marginHorizontal: 6,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  statIcon: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
  },
  settingsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    marginBottom: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  optionIcon: {
    marginRight: 15,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "600",
  },
  logoutSection: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logoutBtn: {
    backgroundColor: "#FF4757",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#FF4757",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});