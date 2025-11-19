import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { ImageBackground } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [tasks, setTasks] = React.useState<any[]>([]);


  useFocusEffect(
    React.useCallback(() => {
      const loadTasks = async () => {
        const stored = await AsyncStorage.getItem("tasks");
        setTasks(stored ? JSON.parse(stored) : []);
      };
      loadTasks();
    }, [])
  );


  const toggleSubTask = async (taskIndex: number, subTaskIndex: number) => {
    const updatedTasks = [...tasks];
    if (!updatedTasks[taskIndex].subTasksStatus) {
      updatedTasks[taskIndex].subTasksStatus = Array(
        updatedTasks[taskIndex].subTasks.length
      ).fill(false);
    }

    if (updatedTasks[taskIndex].subTasksStatus[subTaskIndex]) return; 
    updatedTasks[taskIndex].subTasksStatus[subTaskIndex] = true;
    setTasks(updatedTasks);
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };


  const deleteTask = (taskIndex: number) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const updatedTasks = [...tasks];
            updatedTasks.splice(taskIndex, 1); 
            setTasks(updatedTasks);
            await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks)); 
          },
        },
      ]
    );
  };




  return (
    <View style={styles.container}>

      <Image
        source={require("../../assets/leaf1.png")}
        style={styles.leafTop}
        resizeMode="contain"
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

        <Text style={styles.greeting}>Good Afternoon</Text>
        <Text style={styles.name}>Sanika</Text>


       <TouchableOpacity style={styles.streakButton}> 
        <Text style={styles.streakText}>🔥 Streak</Text>
         </TouchableOpacity>



       <ImageBackground
  source={require("../../assets/glowbg.png")}
  style={styles.glowCard}
  imageStyle={{ borderRadius: 20 }}
>
  <View style={{ flex: 1, justifyContent: "space-between" }}>
    <Text style={styles.glowText}>Glow mode on!</Text>
    <TouchableOpacity style={styles.letsGoButton}>
      <Text style={styles.letsGoText}>Let’s Go</Text>
    </TouchableOpacity>
  </View>
  <Image
    source={require("../../assets/brain.png")}
    style={styles.glowImage}
    resizeMode="contain"
  />
</ImageBackground>




        <View style={styles.checklistCard}>

          <View style={styles.weekRow}>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, index) => (
              <View key={index} style={styles.dayCircle}>
                <Text style={styles.dayNumber}>{index + 1}</Text>
                <Text style={styles.dayText}>{day}</Text>
              </View>
            ))}
          </View>


          {tasks.length === 0 ? (
            <Image
              source={require("../../assets/checklist.png")}
              style={styles.checklistImage}
              resizeMode="contain"
            />
          ) : (
            <ScrollView style={{ width: "100%" }}>
              {tasks.map((task, i) => (
                <View key={i} style={styles.taskItem}>
                  <View style={styles.taskHeader}>
                    <Text style={styles.taskTitle}>
                      {task.date} • {task.time}
                    </Text>
                    <TouchableOpacity
                      onPress={async () => {
                        const updatedTasks = tasks.filter((_, index) => index !== i);
                        setTasks(updatedTasks);
                        await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));
                      }}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Text style={styles.deleteText}>🗑️</Text>
                    </TouchableOpacity>
                  </View>

                  {task.subTasks?.map((st: string, j: number) => {
                    const completed = task.subTasksStatus?.[j] || false;
                    return (
                      <TouchableOpacity
                        key={j}
                        style={styles.subTaskRow}
                        onPress={() => toggleSubTask(i, j)}
                      >
                        <View
                          style={[
                            styles.checkbox,
                            completed && styles.checkboxChecked,
                          ]}
                        />
                        <Text
                          style={[
                            styles.subTask,
                            completed && styles.subTaskCompleted,
                          ]}
                        >
                          {st}
                        </Text>
                      </TouchableOpacity>
                    );
                  }) || <Text style={styles.noSubTask}>No subtasks</Text>}
                </View>
              ))}

            </ScrollView>
          )}
        </View>
      </ScrollView>


      <Image
        source={require("../../assets/leaf2.png")}
        style={styles.leafBottom}
        resizeMode="contain"
      />


      <TouchableOpacity style={styles.addButton} onPress={() => router.push("/task")} >
        <Text style={styles.addText}>+</Text>
      </TouchableOpacity>


      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/home")}>
          <Image
            source={require("../../assets/list1.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/journal")}>
          <Image
            source={require("../../assets/journal.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navCenter}>
          <Image
            source={require("../../assets/spin.png")}
            style={styles.navCenterIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/recipe")}>
          <Image
            source={require("../../assets/bowl.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/profile")}>
          <Image
            source={require("../../assets/profile.png")}
            style={styles.navIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff8e7", paddingHorizontal: 20, paddingTop: 50 },
  leafTop: { position: "absolute", top: 0, left: 80, width: 120, height: 120, transform: [{ rotate: "-180deg" }], opacity: 0.5 },
  leafBottom: { position: "absolute", bottom: 50, right: 250, width: 120, height: 120, opacity: 0.6 },
  greeting: { fontSize: 22, fontWeight: "600", color: "#000" },
  name: { fontSize: 24, fontWeight: "bold", color: "#000", marginBottom: 10 },
  streakButton: { position: "absolute", top: 10, right: 10, backgroundColor: "#FFDEB4", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  streakText: { fontSize: 14, fontWeight: "600", color: "#FF4500" },
  glowCard: { borderRadius: 20, padding: 20, marginVertical: 20, height: 140, shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, overflow: "hidden", backgroundColor: "#fff" },
  glowText: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  letsGoButton: { backgroundColor: "#ffb380", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 18,  alignSelf: "flex-end", },
  letsGoText: { fontSize: 14, fontWeight: "600", color: "#000" },
  glowImage: { width: 80, height: 80, position: "absolute", top: 55, left: 15 },
  weekRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  dayCircle: { alignItems: "center", justifyContent: "center", backgroundColor: "#F9F9F9", borderRadius: 8, paddingVertical: 6, paddingHorizontal: 8, width: 40, marginHorizontal: 2 },
  dayNumber: { fontSize: 12, fontWeight: "600", color: "#000" },
  dayText: { fontSize: 10, color: "#555" },
  checklistCard: { backgroundColor: "#fff", borderRadius: 20, padding: 25, marginTop: 10, alignItems: "center", shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, height: 360 },
  checklistImage: { width: 200, height: 200 },
  taskItem: { backgroundColor: "#FFF4E1", padding: 12, borderRadius: 12, marginBottom: 10, width: "100%" },
  taskHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  taskTitle: { fontWeight: "700", fontSize: 14, color: "#000" },
  deleteText: { fontSize: 16, color: "#FF4500" },
  subTaskRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  checkbox: { width: 18, height: 18, borderWidth: 1.5, borderColor: "#555", borderRadius: 4, marginRight: 10 },
  checkboxChecked: { backgroundColor: "#ffb380", borderColor: "#ff8c42" },
  subTask: { fontSize: 12, color: "#444" },
  subTaskCompleted: { textDecorationLine: "line-through", color: "#888" },
  noSubTask: { fontSize: 12, color: "#aaa", marginLeft: 10, fontStyle: "italic" },
  addButton: { position: "absolute", bottom: 80, right: 20, backgroundColor: "#FFD580", borderRadius: 30, width: 55, height: 55, alignItems: "center", justifyContent: "center", elevation: 4 },
  addText: { fontSize: 28, color: "#000", fontWeight: "600" },
  bottomNav: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#fce19eff", paddingVertical: 12, paddingHorizontal: 30, borderTopLeftRadius: 25, borderTopRightRadius: 25, position: "absolute", bottom: 0, left: 0, right: 0, elevation: 8 },
  navItem: { alignItems: "center", justifyContent: "center" },
  navCenter: { backgroundColor: "#FFF4E1", borderRadius: 30, padding: 10, marginTop: -25, elevation: 6, top: -10 },
  navIcon: { width: 28, height: 38, resizeMode: "contain" },
  navCenterIcon: { width: 40, height: 40, resizeMode: "contain" },
});
