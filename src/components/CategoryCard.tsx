
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { COLORS, FONTS, FONT_SIZE } from "@/constants";
import { CATEGORIES } from "@/data/categories";

type Category = (typeof CATEGORIES)[number];

type CategoryCardProps = {
  category: Category;
  width: number;
  onPress: (category: Category) => void;
};

export default function CategoryCard({
  category,
  width,
  onPress,
}: CategoryCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress(category)}
      style={[
        styles.card,
        {
          width,
          backgroundColor: category.backgroundColor,
        },
      ]}
    >
      {/* CATEGORY IMAGE */}
      <View style={styles.imageContainer}>
        <Image
          source={category.image}
          style={styles.categoryImage}
          resizeMode="contain"
        />
      </View>

      {/* CATEGORY NAME */}
      <Text
        style={styles.categoryName}
        numberOfLines={2}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 112,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingVertical: 8,
    overflow: "hidden",
  },

  imageContainer: {
    width: "100%",
    height: 70,
    justifyContent: "center",
    alignItems: "center",
  },

  categoryImage: {
    width: "85%",
    height: "100%",
  },

  categoryName: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textPrimary,
    textAlign: "center",
    lineHeight: 16,
    marginTop: 3,
  },
});
