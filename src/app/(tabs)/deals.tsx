import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function DealsScreen() {
  const dealProducts = PRODUCTS.filter(
    (p) => Boolean(p.originalPrice || p.badge)
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={dealProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.banner}>
              <Text style={styles.bannerTag}>STUDENT SAVER</Text>
              <Text style={styles.bannerTitle}>
                Campus Deals &amp; Drops
              </Text>
              <Text style={styles.bannerSub}>
                Up to 25% off study gear, notebooks &amp; hydration
              </Text>
            </View>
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
    paddingTop: 12,
    paddingBottom: 16,
  },
  banner: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 20,
    padding: 18,
  },
  bannerTag: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.accent,
    color: COLORS.textPrimary,
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.xs,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 8,
  },
  bannerTitle: {
    fontFamily: FONTS.black,
    fontSize: 22,
    color: COLORS.textWhite,
    letterSpacing: -0.5,
  },
  bannerSub: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryLight,
    marginTop: 4,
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
