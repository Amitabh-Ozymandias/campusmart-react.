
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import HomeHeader from "@/components/home/HomeHeader";
import HomeHero from "@/components/home/HomeHero";
import SearchBar from "@/components/home/SearchBar";
import CategorySection from "@/components/home/CategorySection";
import PromoCarousel from "@/components/PromoCarousel";
import ProductCard from "@/components/ProductCard";

import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function Home() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();

  const matchingProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryId.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Responsive grid
  const columns = width >= 600 ? 4 : 3;
  const gap = 10;
  const padding = 16;

  const cardWidth =
    (width - padding * 2 - gap * (columns - 1)) / columns;

  // Navigation
  const handleCategoryPress = (id: string) => {
    router.push({
      pathname: "/category/[id]",
      params: { id },
    });
  };

  const handleSeeAll = () => {
    router.push("/categories");
  };

  return (
    <View style={styles.container}>
      {/* Background image */}
      <Image
        source={require("@/assets/backgrounds/home_bg.png")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        cachePolicy="memory-disk"
      />

      {/* White overlay to lighten background */}
      <View
        pointerEvents="none"
        style={styles.lightOverlay}
      />

      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADER */}
          <HomeHeader />

          {/* HERO */}
          <HomeHero />

          {/* SEARCH */}
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          {/* LIVE SEARCH RESULTS */}
          {searchQuery.trim().length > 0 ? (
            <View style={styles.searchResultsSection}>
              <Text style={styles.searchPreviewText}>
                {matchingProducts.length} result{matchingProducts.length === 1 ? "" : "s"} for &ldquo;{searchQuery.trim()}&rdquo;
              </Text>
              {matchingProducts.length === 0 ? (
                <Text style={styles.noResultsText}>
                  No campus items matched. Try &ldquo;notebook&rdquo;, &ldquo;bottle&rdquo;, or &ldquo;snacks&rdquo;.
                </Text>
              ) : (
                <View style={styles.searchGrid}>
                  {matchingProducts.map((product) => (
                    <View key={product.id} style={styles.searchCardWrap}>
                      <ProductCard product={product} />
                    </View>
                  ))}
                </View>
              )}
            </View>
          ) : (
            <>
              {/* PROMOTIONS */}
              <PromoCarousel />

              {/* CATEGORIES */}
              <CategorySection
                categories={CATEGORIES}
                cardWidth={cardWidth}
                onSeeAll={handleSeeAll}
                onCategoryPress={handleCategoryPress}
              />
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  lightOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(255, 255, 255,0.4)"
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 115,
  },

  searchResultsSection: {
    paddingHorizontal: 16,
    marginTop: 4,
  },

  searchPreviewText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryDark,
    marginBottom: 12,
  },

  noResultsText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    paddingVertical: 16,
  },

  searchGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  searchCardWrap: {
    width: "48%",
  },
});
