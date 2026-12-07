
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { COLORS, FONTS, FONT_SIZE } from "@/constants";
import { CATEGORIES } from "@/data/categories";
import CategoryCard from "@/components/CategoryCard";
import EmptyCategories from "./EmptyCategories";

type CategorySectionProps = {
  categories: typeof CATEGORIES;
  cardWidth: number;
  onSeeAll: () => void;
  onCategoryPress: (id: string) => void;
};

export default function CategorySection({
  categories,
  cardWidth,
  onSeeAll,
  onCategoryPress,
}: CategorySectionProps) {
  return (
    <View style={styles.categorySection}>
      {/* SECTION HEADER */}
      <View style={styles.sectionHeader}>
        <View style={styles.sectionHeaderText}>
          <Text style={styles.sectionTitle}>
            Shop by Category
          </Text>
          <Text style={styles.sectionIntro}>
            Stationery, snacks, study gear and more
          </Text>
        </View>

        <TouchableOpacity
          onPress={onSeeAll}
          activeOpacity={0.7}
        >
          <Text style={styles.seeAll}>
            See All
          </Text>
        </TouchableOpacity>
      </View>

      {/* CATEGORY GRID */}
      {categories.length === 0 ? (
        <EmptyCategories />
      ) : (
        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              width={cardWidth}
              onPress={(selected) =>
                onCategoryPress(selected.id)
              }
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  categorySection: {
    paddingHorizontal: 12,
    marginTop: 2,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 2,
  },

  sectionHeaderText: {
    flex: 1,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 17,
    color: COLORS.textPrimary,
    fontWeight:900
  },
  sectionIntro: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  seeAll: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.md,
    color: COLORS.primaryDark,
    fontWeight:900
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
});
