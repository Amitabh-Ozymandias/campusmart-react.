import { useMemo, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categoryId === selectedCategory);
  }, [selectedCategory]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={visibleProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>Explore CampusMart</Text>
              <Text style={styles.subtitle}>
                All {PRODUCTS.length} essentials ready for express pickup
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              <TouchableOpacity
                style={[
                  styles.chip,
                  selectedCategory === "all" && styles.activeChip,
                ]}
                onPress={() => setSelectedCategory("all")}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedCategory === "all" && styles.activeChipText,
                  ]}
                >
                  All
                </Text>
              </TouchableOpacity>

              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[styles.chip, active && styles.activeChip]}
                    onPress={() => setSelectedCategory(cat.id)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        active && styles.activeChipText,
                      ]}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.productWrap}>
            <ProductCard product={item} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 12,
    paddingBottom: 110,
  },
  header: {
    paddingHorizontal: 4,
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
  chips: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 4,
    paddingBottom: 16,
  },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textPrimary,
  },
  activeChipText: {
    fontFamily: FONTS.bold,
    color: COLORS.textWhite,
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  productWrap: {
    flex: 1,
    minWidth: 0,
  },
});
