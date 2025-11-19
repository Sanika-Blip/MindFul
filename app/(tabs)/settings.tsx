// SettingsScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
  Alert,
  Modal,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const [isDark, setIsDark] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const router = useRouter();

  const theme = {
    background: isDark ? "#1a1a1a" : "#ffffff",
    cardBackground: isDark ? "#2d2d2d" : "#f8f9fa",
    text: isDark ? "#ffffff" : "#333333",
    textSecondary: isDark ? "#b0b0b0" : "#666666",
    border: isDark ? "#404040" : "#e1e5e9",
    accent: "#FFD580",
    accentDark: "#FFB84D",
    danger: "#FF4757",
    success: "#4CAF50",
    warning: "#FFA726",
  };

  const languages = [
    "English", "Spanish", "French", "German", "Chinese", "Japanese", "Portuguese", "Russian"
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setShowLanguageModal(false);
    Alert.alert("Language Changed", `Language set to ${language}`);
  };

  const handleFeedbackSubmit = () => {
    if (feedbackText.trim()) {
      Alert.alert("Thank You!", "Your feedback has been submitted successfully.");
      setFeedbackText("");
      setShowFeedbackModal(false);
    } else {
      Alert.alert("Error", "Please enter your feedback before submitting.");
    }
  };

  const handleClearData = () => {
    Alert.alert(
      "Clear Data",
      "Are you sure you want to clear all app data? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive", onPress: () => Alert.alert("Data Cleared", "All app data has been cleared.") }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => Alert.alert("Account Deleted", "Your account has been deleted.") }
      ]
    );
  };

  const SettingsItem = ({
    icon,
    title,
    subtitle,
    onPress,
    hasSwitch = false,
    switchValue = false,
    onSwitchChange,
    rightText,
    iconColor = theme.accent,
    showChevron = true
  }: any) => (
    <TouchableOpacity
      style={[styles.settingItem, { backgroundColor: theme.cardBackground }]}
      onPress={onPress}
      disabled={hasSwitch}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor + "20" }]}>
          <Ionicons name={icon} size={22} color={iconColor} />
        </View>
        <View style={styles.settingTextContainer}>
          <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, { color: theme.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightText && (
          <Text style={[styles.rightText, { color: theme.textSecondary }]}>{rightText}</Text>
        )}
        {hasSwitch ? (
          <Switch
            value={switchValue}
            onValueChange={onSwitchChange}
            trackColor={{ false: theme.border, true: theme.accent }}
            thumbColor={switchValue ? "#fff" : "#f4f3f4"}
          />
        ) : showChevron ? (
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        ) : null}
      </View>
    </TouchableOpacity>
  );

  const SectionHeader = ({ title }: { title: string }) => (
    <Text style={[styles.sectionHeader, { color: theme.text }]}>{title}</Text>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
 
      <View style={[styles.header, { backgroundColor: theme.accent }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.push("/profile")}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>

        <SectionHeader title="Appearance" />
        <View style={styles.section}>
          <SettingsItem
            icon="moon"
            title="Dark Mode"
            subtitle="Toggle between light and dark theme"
            hasSwitch
            switchValue={isDark}
            onSwitchChange={setIsDark}
            iconColor={theme.warning}
          />
          <SettingsItem
            icon="language"
            title="Language"
            subtitle="Choose your preferred language"
            rightText={selectedLanguage}
            onPress={() => setShowLanguageModal(true)}
            iconColor={theme.success}
          />
        </View>


        <SectionHeader title="Notifications" />
        <View style={styles.section}>
          <SettingsItem
            icon="notifications"
            title="Push Notifications"
            subtitle="Receive notifications about your tasks"
            hasSwitch
            switchValue={notificationsEnabled}
            onSwitchChange={setNotificationsEnabled}
            iconColor="#FF6B35"
          />
          <SettingsItem
            icon="alarm"
            title="Daily Reminders"
            subtitle="Get reminded about your daily goals"
            hasSwitch
            switchValue={dailyReminder}
            onSwitchChange={setDailyReminder}
            iconColor="#9C27B0"
          />
          <SettingsItem
            icon="bar-chart"
            title="Weekly Reports"
            subtitle="Receive weekly progress summaries"
            hasSwitch
            switchValue={weeklyReport}
            onSwitchChange={setWeeklyReport}
            iconColor="#2196F3"
          />
        </View>


        <SectionHeader title="Sound & Haptics" />
        <View style={styles.section}>
          <SettingsItem
            icon="volume-high"
            title="Sound Effects"
            subtitle="Play sounds for interactions"
            hasSwitch
            switchValue={soundEnabled}
            onSwitchChange={setSoundEnabled}
            iconColor="#FF9800"
          />
          <SettingsItem
            icon="phone-portrait"
            title="Vibration"
            subtitle="Haptic feedback for actions"
            hasSwitch
            switchValue={vibrationEnabled}
            onSwitchChange={setVibrationEnabled}
            iconColor="#607D8B"
          />
        </View>


        <SectionHeader title="Privacy & Security" />
        <View style={styles.section}>
          <SettingsItem
            icon="finger-print"
            title="Biometric Authentication"
            subtitle="Use fingerprint or face ID to unlock"
            hasSwitch
            switchValue={biometricAuth}
            onSwitchChange={setBiometricAuth}
            iconColor="#4CAF50"
          />
          <SettingsItem
            icon="cloud-upload"
            title="Auto Backup"
            subtitle="Automatically backup your data"
            hasSwitch
            switchValue={autoBackup}
            onSwitchChange={setAutoBackup}
            iconColor="#03A9F4"
          />
          <SettingsItem
            icon="shield-checkmark"
            title="Privacy Policy"
            subtitle="Read our privacy policy"
            onPress={() => Alert.alert("Privacy Policy", "Opening privacy policy...")}
            iconColor="#8BC34A"
          />
        </View>


        <SectionHeader title="Support" />
        <View style={styles.section}>
          <SettingsItem
            icon="chatbubble-ellipses"
            title="Send Feedback"
            subtitle="Help us improve the app"
            onPress={() => setShowFeedbackModal(true)}
            iconColor="#FF5722"
          />
          <SettingsItem
            icon="help-circle"
            title="Help & FAQ"
            subtitle="Find answers to common questions"
            onPress={() => Alert.alert("Help", "Opening help center...")}
            iconColor="#9C27B0"
          />
          <SettingsItem
            icon="mail"
            title="Contact Support"
            subtitle="Get in touch with our team"
            onPress={() => Alert.alert("Contact", "Opening contact form...")}
            iconColor="#2196F3"
          />
          <SettingsItem
            icon="star"
            title="Rate the App"
            subtitle="Rate us on the App Store"
            onPress={() => Alert.alert("Rate App", "Opening app store...")}
            iconColor="#FFD700"
          />
        </View>


        <SectionHeader title="Data Management" />
        <View style={styles.section}>
          <SettingsItem
            icon="download"
            title="Export Data"
            subtitle="Download your data"
            onPress={() => Alert.alert("Export", "Preparing data export...")}
            iconColor="#4CAF50"
          />
          <SettingsItem
            icon="trash"
            title="Clear App Data"
            subtitle="Remove all local data"
            onPress={handleClearData}
            iconColor={theme.warning}
          />
        </View>


        <SectionHeader title="Account" />
        <View style={styles.section}>
          <SettingsItem
            icon="person-remove"
            title="Delete Account"
            subtitle="Permanently delete your account"
            onPress={handleDeleteAccount}
            iconColor={theme.danger}
            showChevron={false}
          />
        </View>


        <View style={styles.appInfo}>
          <Text style={[styles.appInfoText, { color: theme.textSecondary }]}>
            Version 1.0.0
          </Text>
          <Text style={[styles.appInfoText, { color: theme.textSecondary }]}>
            © 2025 Your App Name
          </Text>
        </View>
      </View>


      <Modal
        visible={showLanguageModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.cardBackground }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Select Language</Text>
              <TouchableOpacity onPress={() => setShowLanguageModal(false)}>
                <Ionicons name="close" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {languages.map((language) => (
                <TouchableOpacity
                  key={language}
                  style={[
                    styles.languageOption,
                    { borderBottomColor: theme.border },
                    selectedLanguage === language && { backgroundColor: theme.accent + "20" }
                  ]}
                  onPress={() => handleLanguageSelect(language)}
                >
                  <Text style={[styles.languageText, { color: theme.text }]}>
                    {language}
                  </Text>
                  {selectedLanguage === language && (
                    <Ionicons name="checkmark" size={20} color={theme.accent} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>


      <Modal
        visible={showFeedbackModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFeedbackModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.cardBackground }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Send Feedback</Text>
              <TouchableOpacity onPress={() => setShowFeedbackModal(false)}>
                <Ionicons name="close" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>
            <TextInput
              style={[
                styles.feedbackInput,
                {
                  backgroundColor: theme.background,
                  color: theme.text,
                  borderColor: theme.border,
                }
              ]}
              placeholder="Tell us what you think..."
              placeholderTextColor={theme.textSecondary}
              multiline
              numberOfLines={6}
              value={feedbackText}
              onChangeText={setFeedbackText}
            />
            <TouchableOpacity
              style={[styles.submitButton, { backgroundColor: theme.accent }]}
              onPress={handleFeedbackSubmit}
            >
              <Text style={styles.submitButtonText}>Submit Feedback</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#333",
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 25,
    marginBottom: 15,
    marginLeft: 5,
  },
  section: {
    marginBottom: 10,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    fontWeight: "400",
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  rightText: {
    fontSize: 14,
    marginRight: 8,
  },
  appInfo: {
    alignItems: "center",
    paddingVertical: 30,
  },
  appInfoText: {
    fontSize: 12,
    marginBottom: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  languageOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  languageText: {
    fontSize: 16,
    fontWeight: "500",
  },
  feedbackInput: {
    margin: 20,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    textAlignVertical: "top",
    fontSize: 16,
  },
  submitButton: {
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "700",
  },
});
