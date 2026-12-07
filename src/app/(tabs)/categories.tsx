import { useMemo, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import SearchBar from "@/components/home/SearchBar";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function CategoriesScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter((cat) => cat.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>All Categories</Text>
          <Text style={styles.subtitle}>
            Browse {CATEGORIES.length} campus departments
          </Text>
        </View>

        <SearchBar value={query} onChangeText={setQuery} />

        <View style={styles.list}>
          {filteredCategories.map((category) => {
            const count = PRODUCTS.filter(
              (p) => p.categoryId === category.id
            ).length;

            return (
              <TouchableOpacity
                key={category.id}
                style={styles.rowCard}
                activeOpacity={0.85}
                onPress={() =>
                  router.push({
                    pathname: "/category/[id]",
                    params: { id: category.id },
                  })
                }
              >
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: category.backgroundColor },
                  ]}
                >
                  <Image
                    source={category.image}
                    style={styles.iconImg}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.rowInfo}>
                  <Text style={styles.rowTitle}>{category.name}</Text>
                  <Text style={styles.rowCount}>
                    {count} item{count === 1 ? "" : "s"} available
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
  },
  title: {
    fontFamily: FONTS.black,
    fontSize: FONT_SIZE.heading,
    color: COLORS.textPrimary,
    letterSpacing: -0.6,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  list: {
    paddingHorizontal: 16,
    gap: 12,
  },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  iconImg: {
    width: 44,
    height: 44,
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.lg,
    color: COLORS.textPrimary,
  },
  rowCount: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
