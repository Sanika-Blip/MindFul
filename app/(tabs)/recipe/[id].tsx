// app/recipe/[id].tsx
import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";

const recipes = [
  {
    id: "1",
    title: "Avocado Toast",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/avocado.png"),
    ingredients: ["2 slices bread", "1 avocado", "Salt & Pepper", "Olive oil"],
    steps: [
      "Toast the bread slices.",
      "Mash the avocado and season with salt & pepper.",
      "Spread avocado on toast.",
      "Drizzle olive oil on top and serve."
    ],
  },
  {
    id: "2",
    title: "Smoothie Bowl",
    time: "8 min",
    calories: "150 cal",
    image: require("../../../assets/bowl1.png"),
    ingredients: ["1 banana", "1/2 cup berries", "1/2 cup yogurt", "Granola"],
    steps: [
      "Blend banana, berries, and yogurt until smooth.",
      "Pour into a bowl.",
      "Top with granola and extra berries.",
      "Serve immediately."
    ],
  },
  {
    id: "3",
    title: "Chickpea salad Bowl",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/chickpea.png"),
    ingredients: ["1 cup boiled chickpeas", "1/2 cucumber(chopped)", "1/2 tomato(chopped)", "1 tsp lemon juice", "Salt & Pepper"],
    steps: [
      "Mix chickpeas, cucumber, and tomato in a bowl.",
      "Add lemon juice, salt, and pepper to taste.",
    ],
  },
  {
    id: "4",
    title: "Veggie Wrap",
    time: "8 min",
    calories: "200 cal",
    image: require("../../../assets/veggiewrap.png"),
    ingredients: ["1 whole wheat tortilla/roti", "Hummus or peanut butter spread", "Chopped veggies(carrot, cucumber, capsicum, lettuce)"],
    steps: [
      "Spread hummus on tortilla.",
      "Fill with veggies, roll tightly.",
  
    ],
  },
  {
    id: "5",
    title: "Banana Oat Pancakes",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/pancake.png"),
    ingredients: ["1 banana", "1/2 cup oats", "1 egg"],
    steps: [
      "Blend & cook like pancakes.",
      "Serve with honey or maple syrup."
    ],
  },
  {
    id: "6",
    title: "Energy Bites",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/energybites.png"),
    ingredients: ["Oats", "peanut butter", "honey", "nuts(chopped)"],
    steps: [
      "Mix all ingredients in a bowl.",
      "Roll into small balls.",
      "Refrigerate for 30 mins.",
    ],
  },
  {
    id: "7",
    title: "Green Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/greensmoothie.png"),
    ingredients: ["Spinach", "Banana", "Apple", "Water/Milk"],
    steps: [
      "Blend all ingredients until smooth.",
      "Pour into a glass and enjoy.",
    ],
  },
  {
    id: "8",
    title: "Sweet Potato Chaat",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/sweetpotatochaat.png"),
    ingredients: ["oiled sweet potato cubes", "Lemon juice", "chili", "Coriander"],
    steps: [
      "Toss together.",
      "Serve immediately.",
    ],
  },
  {
    id: "9",
    title: "Sprouts Salad",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/sproutsalad.png"),
    ingredients: ["Moong sprouts", "Onion", "Tomato", "Lemon", "Salt & Pepper"],
    steps: [
      "Mix all ingredients in a bowl.",
      "Season with salt, pepper, and lemon juice.",
      "Serve fresh.",
    ],
  },
  {
    id: "10",
    title: "Tomato Soup",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/tomatosoup.png"),
    ingredients: ["Tomato puree", "Garlic", "Salt & Pepper", "Olive oil"],
    steps: [
      "Boil tomato puree with garlic.",
      "Blend until smooth.",
      "Chill and season with salt & pepper.",
    ],
  },
  {
    id: "11",
    title: "Masala Omelette",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/omlette.png"),
    ingredients: ["2 eggs", "onion", "tomato", "Chili", "Coriander", "Salt & Pepper"],
    steps: [
      "Beat eggs with chopped veggies and spices.",
      "Cook in a non-stick pan until set.",
      "Serve hot.",
    ],
  },
  {
    id: "12",
    title: "Protein Shake",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/proteinshake.png"),
    ingredients: ["Milk", "Banana", "Protein powder/ Peanut butter"],
    steps: [
      "Blend all ingredients until smooth.",
      "Pour into a glass and enjoy.",
    ],
  },
  {
    id: "13",
    title: "Egg & Veggie Salad",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/eggsalad.png"),
    ingredients: ["Boiled egg slices", "Cucumber", "tomato", "Lettuce", "Salt & Pepper", "Olive oil"],
    steps: [
      "Mix all ingredients in a bowl.",
      "Season with salt, pepper, and olive oil.",
      "Serve fresh.",
    ],
  },
  {
    id: "14",
    title: "Berry blast Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/berrysmoothie.png"),
    ingredients: ["1 cup mixed berries", "1/2 banana", "1 cup milk/almond milk", "1 tsp honey"],
    steps: [
      "Blend all ingredients until smooth.",
      "Pour into a glass and enjoy.",
    ],
  },
  {
    id: "15",
    title: "Banana Peanut Butter Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/bananapeanut.png"),
    ingredients: ["1 banana", "1 tbsp peanut butter", "1 cup milk/soy milk", "1 tsp honey"],
    steps: [
      "Blend all ingredients until smooth.",
      "Pour into a glass and enjoy.",
    ],
  },
  {
    id: "16",
    title: "Carrot Orange Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/carrotorange.png"),
    ingredients: ["1 carrot (boiled/softened)", "1 orange (peeled)", "½ cup yogurt", "1 tsp ginger (grated)"],
    steps: [
      "Blend all ingredients until smooth.",
      "Pour into a glass and enjoy.",
    ],
  },
  {
    id: "17",
    title: "Tropical Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/tropical.png"),
    ingredients: ["½ cup pineapple chunks", "½ cup mango chunks", "½ banana", "1 cup coconut milk"],
    steps: [
      "Blend all ingredients until smooth.",
      "Pour into a glass and enjoy.",
    ],
  },
  {
    id: "18",
    title: "Chocolate Protein Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/chocolateprotein.png"),
    ingredients: ["1 banana", "1 tbsp cocoa powder", "1 tbsp oats", "1 cup milk/soy milk"],
    steps: [
      "Blend all ingredients until smooth.",
      "Garnish with chocolate shavings if desired.",
      "Serve immediately.",
    ],
  },
  {
    id: "19",
    title: "Kiwi Spinach Smoothie",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/kiwi.png"),
    ingredients: ["2 kiwis (peeled)", "1 cup spinach", "½ banana", "1 cup water"],
    steps: [
      "Blend all ingredients until smooth.",
      "Garnish with kiwi slices if desired.",
      "pOur into a glass and enjoy.",
    ],
  },
  {
    id: "20",
    title: "Mango Avocado Salad",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/mangosalad.png"),
    ingredients: ["1 mango (diced)", "½ avocado (diced)", "½ cucumber (chopped)", "Mint leaves, lemon juice"],
    steps: [
      "Mix all ingredients in a bowl.",
      "Serve Chilled.",
    ],
  },
  {
    id: "21",
    title: "Cucumber Yogurt Salad",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/cucumberyogurt.png"),
    ingredients: ["1 cucumber (sliced)", "½ cup yogurt", "Salt & Pepper", "Roasted cumin powder"],
    steps: [
      "Mix all ingredients in a bowl.",
      "Season with salt, pepper, and cumin powder.",
      "Serve chilled.",
    ],
  },
  {
    id: "22",
    title: "Rainbow Veggie Salad",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/veggiesalad.png"),
    ingredients: ["Carrot, capsicum, cucumber, beetroot (all chopped)", "Lettuce", "Salt & Pepper", "Olive oil + vinegar dressing"],
    steps: [
      "Toss all ingredients in a bowl.",
      "Season with salt, pepper, and dressing.",
    ],
  },
  {
    id: "23",
    title: "Egg & Spinach Scramble",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/eggspinach.png"),
    ingredients: ["2 eggs", "1 cup spinach (chopped)", "Salt & Pepper", "Olive oil"],
    steps: [
      "Scramble eggs with spinach in a pan with olive oil.",
      "Season with salt & pepper.",
      "Cook until eggs are set.",
      "Serve hot."
    ],
  },
  {
    id: "24",
    title: "Paneer tikka salad",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/paneertikkasalad.png"),
    ingredients: ["100g paneer cubes (grilled)", "Cucumber, tomato, lettuce", "Salt & Pepper", "Lemon juice"],
    steps: [
      "Toss veggies and paneer in a bowl.",
      "Season with salt, pepper, and lemon juice.",
      "Serve fresh.",
    ],
  },
  {
    id: "25",
    title: "Lentil Soup",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/lentilsoup.png"),
    ingredients: ["1 cup red lentils", "Onion, tomato, garlic", "Salt & Pepper", "Spices + coriander"],
    steps: [
      "Boil lentils with veggies and spices.",
      "Blend until smooth.",
      "Garnish with coriander.",
    ],
  },
  {
    id: "26",
    title: "Chicken Stir-Fry",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/chickenstir.png"),
    ingredients: ["100g chicken breast (cut small)", "Capsicum, broccoli, beans", "Salt & Pepper", "Soy sauce & olive oil"],
    steps: [
      "Stir-fry chicken in olive oil with veggies until cooked.",
      " Season with salt, pepper, and soy sauce.",
      "Serve hot.",
    ],
  },
  {
    id: "27",
    title: "Chickpea & Quinoa Bowl",
    time: "10 min",
    calories: "200 cal",
    image: require("../../../assets/quiona.png"),
    ingredients: ["½ cup boiled chickpeas", "½ cup cooked quinoa", "Salt & Pepper", "Cucumber, tomato, olive oil, lemon"],
    steps: [
      "Mix all ingredients in a bowl.",
      " Season with salt, pepper, olive oil, and lemon juice.",
      "Serve fresh.",
    ],
  },
  
];

export default function RecipeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return <Text style={styles.notFound}>Recipe not found!</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/recipe")}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <Animatable.Text animation="fadeInDown" duration={800} style={styles.title}>
        {recipe.title}
      </Animatable.Text>

      <Animatable.Image
        animation="fadeIn"
        delay={300}
        duration={800}
        source={recipe.image}
        style={styles.image}
      />

      <Animatable.View animation="fadeInUp" delay={500} style={styles.metaContainer}>
        <Text style={styles.meta}>Time: {recipe.time}</Text>
        <Text style={styles.meta}>Calories: {recipe.calories}</Text>
      </Animatable.View>


      <Animatable.View animation="fadeInUp" delay={700} style={styles.card}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {recipe.ingredients.map((item, index) => (
          <Text key={index} style={styles.listItem}>• {item}</Text>
        ))}
      </Animatable.View>


      <Animatable.View animation="fadeInUp" delay={900} style={styles.card}>
        <Text style={styles.sectionTitle}>Steps</Text>
        {recipe.steps.map((step, index) => (
          <Text key={index} style={styles.listItem}>{index + 1}. {step}</Text>
        ))}
      </Animatable.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF7E6",
    padding: 16,
  },
  backButton: {
    position: "absolute",
    top: 30,
    left: 5,
    zIndex: 10,
    backgroundColor: "#ffb380",
    borderRadius: 50,
    padding: 8,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 60,
    color: "#222",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    marginVertical: 16,
  },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  meta: {
    fontSize: 16,
    color: "#555",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
    color: "#222",
  },
  listItem: {
    fontSize: 16,
    color: "#333",
    marginBottom: 6,
    lineHeight: 22,
  },
  notFound: {
    marginTop: 50,
    textAlign: "center",
    fontSize: 18,
    color: "red",
  },
});
