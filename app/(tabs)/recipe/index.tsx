
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

type Category = { id: string; name: string; icon: string };
type Recipe = { id: string; title: string; time: string; calories: string; image: any; category: string };

const categories: Category[] = [
  { id: "0", name: "All", icon: "🍽️" }, 
  { id: "1", name: "Salads", icon: "🥗" },
  { id: "2", name: "Smoothie", icon: "🥤" },
  { id: "3", name: "Protein", icon: "🥛" },
];


const recipes: Recipe[] = [
  { id: "1", title: "Avocado Toast", time: "10 min", calories: "200 cal", image: require("../../../assets/avocado.png"), category: "Salads" },
  { id: "2", title: "Smoothie Bowl", time: "8 min", calories: "150 cal", image: require("../../../assets/bowl1.png"), category: "Smoothie" },
  { id: "3", title: "Chickpea salad Bowl", time: "8 min", calories: "150 cal", image: require("../../../assets/chickpea.png"), category: "Salads" },
  { id: "4", title: "Veggie Wrap", time: "8 min", calories: "150 cal", image: require("../../../assets/veggiewrap.png"), category: "Salads" },
  { id: "5", title: "Banana & Oats Pancake", time: "8 min", calories: "150 cal", image: require("../../../assets/pancake.png"), category: "Protein" },
  { id: "6", title: "Energy Bites", time: "8 min", calories: "150 cal", image: require("../../../assets/energybites.png"), category: "Protein" },
  { id: "7", title: "Green Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/greensmoothie.png"), category: "Smoothie" },
  { id: "8", title: "Sweet Potato Chaat", time: "8 min", calories: "150 cal", image: require("../../../assets/sweetpotatochaat.png"), category: "Salads" },
  { id: "9", title: "Sprouts Salad", time: "8 min", calories: "150 cal", image: require("../../../assets/sproutsalad.png"), category: "Salads" },
  { id: "10", title: "Tomato Soup", time: "8 min", calories: "150 cal", image: require("../../../assets/tomatosoup.png"), category: "Salads" },
  { id: "11", title: "Masala Omelette", time: "8 min", calories: "150 cal", image: require("../../../assets/omlette.png"), category: "Protein" },
  { id: "12", title: "Protein Shake", time: "8 min", calories: "150 cal", image: require("../../../assets/proteinshake.png"), category: "Protein" },
  { id: "13", title: "Egg & Veggie Salad", time: "8 min", calories: "150 cal", image: require("../../../assets/eggsalad.png"), category: "Salads" },
  { id: "14", title: "Berry Blast Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/berrysmoothie.png"), category: "Smoothie" },
  { id: "15", title: "Banana Peanut Butter Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/bananapeanut.png"), category: "Smoothie" },
  { id: "16", title: "Carrot Orange Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/carrotorange.png"), category: "Smoothie" },
  { id: "17", title: "Tropical Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/tropical.png"), category: "Smoothie" },
  { id: "18", title: "Chocolate Protein Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/chocolateprotein.png"), category: "Protein" },
  { id: "19", title: "Kiwi Spinach Smoothie", time: "8 min", calories: "150 cal", image: require("../../../assets/kiwi.png"), category: "Smoothie" },
  { id: "20", title: "Mango Avocado Salad", time: "8 min", calories: "150 cal", image: require("../../../assets/mangosalad.png"), category: "Salads" },
  { id: "21", title: "Cucumber Yogurt Salad", time: "8 min", calories: "150 cal", image: require("../../../assets/cucumberyogurt.png"), category: "Salads" },
  { id: "22", title: "Rainbow Veggie Salad", time: "8 min", calories: "150 cal", image: require("../../../assets/veggiesalad.png"), category: "Salads" },
  { id: "23", title: "Egg & Spinach Scramble", time: "8 min", calories: "150 cal", image: require("../../../assets/eggspinach.png"), category: "Protein" },
  { id: "24", title: "Paneer Tikka Salad", time: "8 min", calories: "150 cal", image: require("../../../assets/paneertikkasalad.png"), category: "Salads" },
  { id: "25", title: "Lentil Soup", time: "8 min", calories: "150 cal", image: require("../../../assets/lentilsoup.png"), category: "Protein" },
  { id: "26", title: "Chicken Stir-Fry", time: "8 min", calories: "150 cal", image: require("../../../assets/chickenstir.png"), category: "Protein" },
  { id: "27", title: "Chickpea & Quinoa Bowl", time: "8 min", calories: "150 cal", image: require("../../../assets/quiona.png"), category: "Protein" },
];

export default function HealthyRecipes() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const router = useRouter();


  const filteredRecipes = recipes.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" ? true : r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderCategory = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={[
        styles.category,
        selectedCategory === item.name && styles.categorySelected,
      ]}
      onPress={() => setSelectedCategory(item.name)}
    >
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item.name && styles.categoryTextSelected,
        ]}
      >
        {item.icon} {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: "/recipe/[id]",
          params: { id: item.id },
        })
      }
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <View style={styles.meta}>
        <Text style={styles.metaText}>{item.time}</Text>
        <Text style={styles.metaText}>{item.calories}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredRecipes}
        renderItem={renderRecipe}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Text style={styles.header}>Healthy Recipes</Text>
            <Text style={styles.subheader}>Wholesome meals for body & mind</Text>


            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color="#555" />
              <TextInput
                placeholder="Find a Recipe..."
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
              />
            </View>

            <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.push("/home")}   
                  >
                    <Ionicons name="arrow-back" size={26} color="#fff" />
                  </TouchableOpacity>


            <FlatList
              data={categories}
              renderItem={renderCategory}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginVertical: 12 }}
            />
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF7E6", paddingTop: 50, paddingHorizontal: 16 },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", color: "#222" },
  subheader: { fontSize: 14, textAlign: "center", color: "#555", marginBottom: 20 },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14 },
  category: { backgroundColor: "#fff", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginRight: 10, borderWidth: 1, borderColor: "#eee" },
  categorySelected: { backgroundColor: "#ffb380", borderColor: "#ff944d" },
  categoryText: { fontSize: 14, color: "#333" },
  categoryTextSelected: { color: "#fff", fontWeight: "bold" },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 10, marginBottom: 16, width: (width - 48) / 2, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  image: { width: "100%", height: 100, borderRadius: 12 },
  title: { marginTop: 8, fontWeight: "600", fontSize: 14, color: "#333" },
  meta: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
  metaText: { fontSize: 12, color: "#666" },
    backButton: {
    position: "absolute",
    top: 1,   
    left: 1,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },

});