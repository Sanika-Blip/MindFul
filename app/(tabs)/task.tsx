import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  Platform,
  Animated,
  Dimensions,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { BASE_URL } from "../../config";

const { height } = Dimensions.get("window");
const SHEET_RADIUS = 28;

export default function NewTaskScreen() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [reminder, setReminder] = useState(false);
  const [subTasks, setSubTasks] = useState<string[]>([]);
  const [newSubTask, setNewSubTask] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const router = useRouter();


  const sheetTranslateY = useRef(new Animated.Value(height)).current;
  useEffect(() => {
    Animated.timing(sheetTranslateY, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const onChangeDate = (_: any, d?: Date) => {
    setShowDatePicker(false);
    if (d) setSelectedDate(d);
  };
  const onChangeTime = (_: any, t?: Date) => {
    setShowTimePicker(false);
    if (t) setSelectedTime(t);
  };
  const addSubTask = () => {
    if (newSubTask.trim()) {
      setSubTasks((prev) => [...prev, newSubTask.trim()]);
      setNewSubTask("");
    }
  };

  // const saveTask = async () => {
  //   try {
  //     const newTask = {
  //       date: selectedDate?.toDateString(),
  //       time: selectedTime?.toLocaleTimeString([], {
  //         hour: "2-digit",
  //         minute: "2-digit",
  //       }),
  //       reminder,
  //       subTasks,
  //       color: selectedColor,
  //     };
  //     const stored = await AsyncStorage.getItem("tasks");
  //     const tasks = stored ? JSON.parse(stored) : [];
  //     tasks.push(newTask);
  //     await AsyncStorage.setItem("tasks", JSON.stringify(tasks));

  //     setSelectedDate(null);
  //     setSelectedTime(null);
  //     setReminder(false);
  //     setSubTasks([]);
  //     setNewSubTask("");
  //     setSelectedColor(null);

  //     router.push("/home");
  //   } catch (e) {
  //     console.log("Error saving task:", e);
  //   }
  // };

 const saveTask = async () => {
  try {
    // Prepare task text (main title)
    const taskSummary = subTasks.length
      ? subTasks[0]
      : `Task on ${selectedDate?.toDateString()} at ${selectedTime?.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}`;

    // Send data to backend (no userId needed)
    const res = await fetch(
      `${BASE_URL}/app/addTodo?task=${encodeURIComponent(taskSummary)}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    const data = await res.json();

    if (res.ok) {
      console.log("✅ Task saved:", data);
      alert("Task added successfully!");

      // Optionally keep a local copy
      const newTask = {
        date: selectedDate?.toDateString(),
        time: selectedTime?.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        reminder,
        subTasks,
        color: selectedColor,
      };

      const stored = await AsyncStorage.getItem("tasks");
      const tasks = stored ? JSON.parse(stored) : [];
      tasks.push(newTask);
      await AsyncStorage.setItem("tasks", JSON.stringify(tasks));

      // Reset form and go back
      setSelectedDate(null);
      setSelectedTime(null);
      setReminder(false);
      setSubTasks([]);
      setNewSubTask("");
      setSelectedColor(null);

      router.push("/home");
    } else {
      alert(data.error || "Failed to add task.");
    }
  } catch (e) {
    console.log("❌ Error saving task:", e);
    alert("Something went wrong while saving your task.");
  }
};


  return (
    <View style={styles.container}>

      <View
        style={[
          styles.patch,
          { backgroundColor: "#FFD580", top: -60, left: -60, width: 200, height: 200 },
        ]}
      />
      <View
        style={[
          styles.patch,
          { backgroundColor: "#C1E1FF", top: 120, right: -40, width: 120, height: 120 },
        ]}
      />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/home")}   
      >
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>


      <Image
        source={require("../../assets/leaf3.png")}
        style={styles.leafTop}
        resizeMode="contain"
      />
      <Text style={styles.title}>Plan Your Day</Text>


      <Animated.View style={[styles.sheet, { transform: [{ translateY: sheetTranslateY }] }]}>
        <LinearGradient
          colors={selectedColor ? [selectedColor, "#F5FFFA"] : ["#CFFFE8", "#EFFFF6"]}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />

        <ScrollView contentContainerStyle={styles.sheetContent}>
          <Image
            source={require("../../assets/task.png")}
            style={styles.headerImage}
            resizeMode="contain"
          />
          <Text style={styles.subTitle}>New Task</Text>


          {Platform.OS === "web" ? (
            <View style={styles.inputBox}>
              <Text style={styles.inputText}>Set Date</Text>
              <input
                type="date"
                onChange={(e) => setSelectedDate(new Date(e.target.value))}
                style={{
                  border: "none",
                  backgroundColor: "transparent",
                  fontSize: 15,
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              />
            </View>
          ) : (
            <>
              <TouchableOpacity style={styles.inputBox} onPress={() => setShowDatePicker(true)}>
                <Text style={styles.inputText}>
                  {selectedDate ? `Date: ${selectedDate.toDateString()}` : "Set Date"}
                </Text>
                <Ionicons name="calendar-outline" size={20} color="#000" />
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={selectedDate || new Date()}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={onChangeDate}
                />
              )}
            </>
          )}


          {Platform.OS === "web" ? (
            <View style={styles.inputBox}>
              <Text style={styles.inputText}>Set Time</Text>
              <input
                type="time"
                onChange={(e) => {
                  const [h, m] = e.target.value.split(":");
                  const d = new Date();
                  d.setHours(Number(h));
                  d.setMinutes(Number(m));
                  setSelectedTime(d);
                }}
                style={{
                  border: "none",
                  backgroundColor: "transparent",
                  fontSize: 15,
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              />
            </View>
          ) : (
            <>
              <TouchableOpacity style={styles.inputBox} onPress={() => setShowTimePicker(true)}>
                <Text style={styles.inputText}>
                  {selectedTime
                    ? `Time: ${selectedTime.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}`
                    : "Set Time"}
                </Text>
                <Ionicons name="time-outline" size={20} color="#000" />
              </TouchableOpacity>
              {showTimePicker && (
                <DateTimePicker
                  value={selectedTime || new Date()}
                  mode="time"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={onChangeTime}
                />
              )}
            </>
          )}


          <TouchableOpacity style={styles.inputBox} onPress={() => setReminder((r) => !r)}>
            <Text style={styles.inputText}>Reminder</Text>
            <Ionicons
              name={reminder ? "radio-button-on-outline" : "radio-button-off-outline"}
              size={20}
              color="#000"
            />
          </TouchableOpacity>


          <View style={styles.inputBox}>
            <Text style={styles.inputText}>Sub Task</Text>
            <View style={styles.subTaskRow}>
              <TextInput
                style={styles.subTaskInput}
                placeholder="Add sub task"
                value={newSubTask}
                onChangeText={setNewSubTask}
              />
              <TouchableOpacity onPress={addSubTask}>
                <Ionicons name="add-circle-outline" size={22} color="#000" />
              </TouchableOpacity>
            </View>
          </View>


          {subTasks.map((t, i) => (
            <Text key={`${t}-${i}`} style={styles.subTaskText}>
              • {t}
            </Text>
          ))}


          <View style={styles.colorRow}>
            {["#FFB6C1", "#FFFACD", "#E0FFE0", "#D1F2FF", "#E6E6FA", "#FFC0CB"].map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setSelectedColor(c)}
                style={[
                  styles.colorCircle,
                  { backgroundColor: c },
                  selectedColor === c && styles.selectedCircle,
                ]}
              />
            ))}
          </View>


          <TouchableOpacity
            style={[styles.createButton, (!selectedDate || !selectedTime) && { opacity: 0.6 }]}
            disabled={!selectedDate || !selectedTime}
            onPress={saveTask}
          >
            <LinearGradient
              colors={["#FFD47A", "#FFB848"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.createGradient}
            >
              <Text style={styles.createText}>Create</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E7", alignItems: "center" },
  title: { fontSize: 27, fontWeight: "bold", color: "#000", marginTop: 80, marginBottom: 10 },
  leafTop: {
    position: "absolute",
    top: -30,
    left: 80,
    width: 200,
    height: 200,
    transform: [{ rotate: "-180deg" }],
    opacity: 0.5,
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: height * 0.76,
    borderTopLeftRadius: SHEET_RADIUS,
    borderTopRightRadius: SHEET_RADIUS,
    overflow: "hidden",
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  sheetContent: { alignItems: "center", paddingBottom: 40 },
  headerImage: { width: 86, height: 86, marginBottom: 6 },
  subTitle: { fontSize: 18, fontWeight: "700", color: "#A07FB4", marginBottom: 12 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f7dc79ff",
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 22,
    marginVertical: 8,
  },
  inputText: { fontSize: 15, fontWeight: "700", color: "#000" },
  subTaskRow: { flexDirection: "row", alignItems: "center", flex: 1, marginLeft: 10 },
  subTaskInput: { flex: 1, fontSize: 14, color: "#000", paddingVertical: 4 },
  subTaskText: { alignSelf: "flex-start", marginTop: 4, marginLeft: 16, fontSize: 14, color: "#333" },
  colorRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
    width: "100%",
  },
  colorCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: "#999" },
  selectedCircle: { borderWidth: 2, borderColor: "#000" },
  createButton: { width: "100%", borderRadius: 24, overflow: "hidden", marginTop: 10 },
  createGradient: { paddingVertical: 14, alignItems: "center", borderRadius: 24 },
  createText: { fontSize: 16, fontWeight: "700", color: "#000" },
  patch: { position: "absolute", borderRadius: 100, opacity: 0.25 },

    backButton: {
    position: "absolute",
    top: 50,   
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },
});
