
import { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type ProductItem = (typeof PRODUCTS)[number];

const CATEGORY_FILTERS: Record<string, string[]> = {
  stationery: ["All", "Notebooks", "Pens", "Markers"],
  snacks: ["All", "Chips", "Biscuits", "Drinks"],
  "study-gear": ["All", "Headphones", "Bags", "Accessories"],
  bottles: ["All", "Water Bottles", "Flasks"],
  "room-essentials": ["All", "Lighting", "Decor", "Storage"],
  books: ["All", "Textbooks", "Novels", "Notebooks"],
};

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const category = CATEGORIES.find((item) => item.id === id);

  const filters = CATEGORY_FILTERS[id ?? ""] ?? ["All"];

  const categoryProducts = useMemo(() => {
    return PRODUCTS.filter((product) => product.categoryId === id);
  }, [id]);

  const filteredProducts = useMemo(() => {
    let result = categoryProducts;

    if (activeFilter !== "All") {
      const keyword = activeFilter.toLowerCase();

      result = result.filter((product) => {
        const productName = product.name.toLowerCase();

        if (activeFilter === "Markers") {
          return productName.includes("marker") ||
            productName.includes("highlighter");
        }

        if (activeFilter === "Notebooks") {
          return productName.includes("notebook");
        }

        if (activeFilter === "Pens") {
          return productName.includes("pen");
        }

        return productName.includes(keyword.replace(/s$/, ""));
      });
    }

    if (searchQuery.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return result;
  }, [categoryProducts, activeFilter, searchQuery]);

  if (!category) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Category not found</Text>
          <Text style={styles.emptyHint}>
            The category you requested does not exist.
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }: { item: ProductItem }) => (
    <View style={styles.productWrapper}>
      <ProductCard product={item} />
    </View>
  );

  const ListHeader = () => (
    <View>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color={COLORS.textPrimary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => {
            setSearchVisible(!searchVisible);
            setSearchQuery("");
          }}
          activeOpacity={0.7}
        >
          <Ionicons
            name={searchVisible ? "close" : "search-outline"}
            size={25}
            color={COLORS.textPrimary}
          />
        </TouchableOpacity>
      </View>

      {/* SEARCH */}
      {searchVisible && (
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={19}
            color={COLORS.textSecondary}
          />
          <TextInput
            style={styles.searchInput}
            placeholder={`Search ${category.name}...`}
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
        </View>
      )}

      {/* CATEGORY TITLE */}
      <View style={styles.categoryHeader}>
        <Text style={styles.title}>{category.name}</Text>

        <Text style={styles.count}>
          {categoryProducts.length} items
        </Text>
      </View>

      {/* FILTER CHIPS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterContainer}
      >
        {filters.map((filter) => {
          const selected = activeFilter === filter;

          return (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              activeOpacity={0.8}
              style={[
                styles.filterChip,
                selected && styles.activeFilterChip,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  selected && styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.content}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="file-tray-outline"
              size={40}
              color={COLORS.primary}
            />
            <Text style={styles.emptyTitle}>
              No products found
            </Text>
            <Text style={styles.emptyHint}>
              Try another filter or search term.
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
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
    paddingHorizontal: 9,
    paddingTop: 5,
    paddingBottom: 30,
  },

  // TOP BAR
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 5,
    marginBottom: 13,
  },

  headerIcon: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },

  // SEARCH
  searchContainer: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textPrimary,
  },

  // CATEGORY HEADER
  categoryHeader: {
    alignItems: "flex-start",
    paddingHorizontal: 5,
    marginBottom: 18,
  },

  title: {
    fontFamily: FONTS.black,
    fontSize: 24,
    color: COLORS.textPrimary,
    letterSpacing: -0.7,
  },

  count: {
    fontFamily: FONTS.medium,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  // FILTERS
  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 5,
    paddingBottom: 24,
  },

  filterChip: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 25,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeFilterChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  filterText: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    color: COLORS.textPrimary,
  },

  activeFilterText: {
    fontFamily: FONTS.bold,
    color: COLORS.textWhite,
  },

  // PRODUCT GRID
  columnWrapper: {
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 12,
  },

  productWrapper: {
    flex: 1,
    minWidth: 0,
  },

  // EMPTY STATE
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginTop: 55,
  },

  emptyTitle: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.textPrimary,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 8,
  },

  emptyHint: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },

  backButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 20,
    marginTop: 20,
  },

  backButtonText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.textWhite,
  },
});
