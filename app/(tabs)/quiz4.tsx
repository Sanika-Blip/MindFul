import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { BASE_URL } from "../../config";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export default function Quiz1() {
    const router = useRouter();
    const [quizData, setQuizData] = useState<QuizQuestion[]>([]);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

  // const options = [
  //   "My phone 📱",
  //   "A glass of water 💧",
  //   "Snooze button 😴",
  //   "Stretch or move around 🧘",
  // ];

  useEffect(() => {
          const fetchQuiz = async () => {
            try {
              const res = await fetch(`${BASE_URL}/api/quiz`);
              const data = await res.json();
              setQuizData(data);
            } catch (err) {
              console.error("Error fetching quiz:", err);
            } finally {
              setLoading(false);
            }
          };
          fetchQuiz();
        }, []);
      
        if (loading) {
          return (
            <View style={styles.container}>
              <ActivityIndicator size="large" color="#f5b041" />
            </View>
          );
        }
      
        if (!quizData.length) {
          return (
            <View style={styles.container}>
              <Text>No quiz questions found.</Text>
            </View>
          );
        }
    
         const currentQuestion = quizData[3];
         const options = currentQuestion.options;
  

  return (
    
    <View style={styles.container}>
        <View style={styles.topBackground} />


      <View
        style={[
          styles.circle,
          { top: 50, left: 40, width: 60, height: 60, backgroundColor: "#fdd9b5" },
        ]}
      />
      <View
        style={[
          styles.circle,
          { top: 120, right: -40, width: 130, height: 130, backgroundColor: "#f8c471" },
        ]}
      />
      <View
        style={[
          styles.circle,
          { top: 300, left: 70, width: 160, height: 160, backgroundColor: "#f5b041" },
        ]}
      />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.questionCard}>
          {/* <View style={styles.numberCircle}>
            <Text style={styles.numberText}>1</Text>
          </View> */}
          <Text style={styles.question}>
            {currentQuestion.question}
          </Text>
        </View>


        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.option}
              onPress={() => setSelectedOption(index)}
            >

              <View style={styles.radioOuter}>
                {selectedOption === index && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>


       
        <TouchableOpacity style={styles.nextButton} onPress={() => router.push("/quiz5")}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff8e7",
    padding: 20,
  },
  circle: {
    position: "absolute",
    borderRadius: 100,
    opacity: 0.5,
  },
  questionCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginTop: 180,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  numberCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#d3d1d1ff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    marginBottom: 10,
    bottom: 50,
  },
  numberText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  question: {
    fontSize: 16,
    textAlign: "center",
    color: "#000",
    fontWeight: "500",
    bottom: 30,
  },
  optionsContainer: {
    marginTop: 30,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#e6e6e6",
  },
  optionText: {
    fontSize: 16,
    color: "#000",
    marginLeft: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#7B68EE",
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#7B68EE",
  },
  nextButton: {
    backgroundColor: "#ffb380",
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 30,
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
  topBackground: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  height: "45%", // adjust how much white area you want
  backgroundColor: "#F9F0CC",
  borderBottomLeftRadius: 40,
  borderBottomRightRadius: 40,
  elevation: 4, // shadow for Android
  shadowColor: "#000", // shadow for iOS
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 3 },
  shadowRadius: 5,
},

});
