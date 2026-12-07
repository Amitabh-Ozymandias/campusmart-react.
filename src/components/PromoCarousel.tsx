
import { useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { useRouter } from "expo-router";

import { COLORS, FONTS, FONT_SIZE } from "@/constants";

const BANNERS = [
  {
    id: "1",
    categoryId: "study-gear",
    title: "Campus\nEssentials",
    discount: "Up to 40% off",
    image: require("@/assets/banner/card_1.png"),
  },
  {
    id: "2",
    categoryId: "snacks",
    title: "Late Night\nSnacks",
    discount: "Up to 25% off",
    image: require("@/assets/banner/card_2.png"),
  },
  {
    id: "3",
    categoryId: "stationery",
    title: "Semester\nSupplies",
    discount: "Up to 30% off",
    image: require("@/assets/banner/card_3.png"),
  },
];

const GAP = 12;
const HORIZONTAL_PADDING = 16;
const ASPECT_RATIO = 2.8;

export default function PromoCarousel() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);

  const cardWidth = width - HORIZONTAL_PADDING * 2;
  const cardHeight = cardWidth / ASPECT_RATIO;

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;

    const index = Math.round(offsetX / (cardWidth + GAP));

    setActiveIndex(
      Math.min(Math.max(index, 0), BANNERS.length - 1)
    );
  };

  return (
    <View style={styles.container}>
      {/* BANNER CAROUSEL */}
      <FlatList
        data={BANNERS}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + GAP}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => (
          <View style={{ width: GAP }} />
        )}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/category/[id]",
                params: { id: item.categoryId },
              })
            }
            style={[
              styles.card,
              {
                width: cardWidth,
                height: cardHeight,
              },
            ]}
          >
            {/* BACKGROUND IMAGE */}
            <Image
              source={item.image}
              style={styles.bannerImage}
              resizeMode="cover"
            />

            {/* TEXT OVERLAY */}
            <View style={styles.overlay}>
              <Text style={styles.title}>
                {item.title}
              </Text>

              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                  {item.discount}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* PAGINATION */}
      <View style={styles.pagination}>
        {BANNERS.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 0,
    marginBottom: 8,
  },

  listContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
  },

  // BANNER CARD
  card: {
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: COLORS.promoPurple,
  },

  bannerImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    transform: [{ scale: 1.05 }],
  },

  // TEXT OVERLAY
  overlay: {
    position: "absolute",
    left: "4%",
    top: "13%",
    zIndex: 2,
  },

title: {
  fontFamily: FONTS.black,
  fontSize: FONT_SIZE.xxl,
  lineHeight: 26,
  fontWeight: "900",
  color: COLORS.textWhite,
  letterSpacing: -0.6,
},

  discountBadge: {
    backgroundColor: COLORS.promoYellow,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 10,
  },

  discountText: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.xs,
    color: COLORS.promoText,
  },

  // PAGINATION
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 10,
    backgroundColor: COLORS.border,
  },

  activeDot: {
    width: 18,
    backgroundColor: COLORS.primaryDark,
  },
});
