import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    image: require("@/assets/selfcare3.png"),
    title: "Take a Moment for Yourself",
    subtitle: "Pause, breathe, find your calm.",
  },
  {
    id: "2",
    image: require("@/assets/selfcare.png"),
    title: "Release Stress, Embrace Peace",
    subtitle: "Let go of worries, welcome peace.",
  },
  {
    id: "3",
    image: require("@/assets/selfcare2.png"),
    title: "Focus, Grow, Thrive",
    subtitle: "Nurture focus, balance, and clarity.",
  },
];

export default function MeditationScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Carousel + Dots + Text */}
      <View style={styles.contentWrapper}>
        {/* Carousel */}
        <View style={styles.carouselContainer}>
          <FlatList
            data={slides}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.imageWrapper}>
                <Image source={item.image} style={styles.image} />
              </View>
            )}
            keyExtractor={(item) => item.id}
            ref={flatListRef}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / width);
              setCurrentIndex(index);
            }}
          />
        </View>

        {/* Dots */}
        <View style={styles.dotsContainer}>
          {slides.map((_, i) => (
            <View
              key={i.toString()}
              style={[styles.dot, currentIndex === i && styles.activeDot]}
            />
          ))}
        </View>

        {/* Text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{slides[currentIndex].title}</Text>
          <Text style={styles.subtitle}>{slides[currentIndex].subtitle}</Text>
        </View>
      </View>

      {/* Button → navigate to home.tsx */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/selfhome")}
      >
        <Text style={styles.buttonText}>Let’s get started →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E1",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 40,
  },
  contentWrapper: {
    alignItems: "center",
  },
  carouselContainer: {
    width,
    height: height * 0.45,
    justifyContent: "center",
    alignItems: "center",
  },
  imageWrapper: {
    width,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  image: {
    width: width * 0.7,
    height: height * 0.35,
    resizeMode: "contain",
  },
  dotsContainer: {
    flexDirection: "row",
    marginTop: 8, // space below image
    marginBottom: 2, // distance to title
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ddd",
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: "#FF9B73",
    width: 20,
    borderRadius: 10,
  },
  textContainer: {
    alignItems: "center",
    marginTop: 35, // snug to dots
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    lineHeight: 26,
  },
  button: {
    backgroundColor: "#FF9B73",
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 35,
    marginTop: 35,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 20,
  },
});
