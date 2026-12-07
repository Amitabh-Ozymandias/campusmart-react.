
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import { COLORS, FONTS } from "@/constants";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

type ProductCardProps = {
  product: Product;
  onAdd?: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAdd,
}: ProductCardProps) {
  const { addItem, decrementItem, getItemCount } = useCart();
  const count = getItemCount(product.id);

  const handleAdd = () => {
    addItem(product);
    onAdd?.(product);
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        {product.badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        )}
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.details}>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.quantity}>
          {product.quantity}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>
            ₹{product.price}
          </Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>
              ₹{product.originalPrice}
            </Text>
          )}
        </View>

        {count === 0 ? (
          <Pressable
            style={styles.addButton}
            onPress={handleAdd}
          >
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        ) : (
          <View style={styles.stepper}>
            <Pressable
              style={styles.stepperBtn}
              onPress={() => decrementItem(product.id)}
            >
              <Text style={styles.stepperBtnText}>−</Text>
            </Pressable>
            <Text style={styles.stepperCount}>{count}</Text>
            <Pressable
              style={styles.stepperBtn}
              onPress={handleAdd}
            >
              <Text style={styles.stepperBtnText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  imageContainer: {
    height: 155,
    backgroundColor: COLORS.surfaceSecondary,
    justifyContent: "center",
    alignItems: "center",
    margin: 6,
    borderRadius: 14,
  },

  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    zIndex: 2,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },

  badgeText: {
    fontFamily: FONTS.bold,
    fontSize: 10,
    color: COLORS.textPrimary,
  },

  productImage: {
    width: "88%",
    height: "88%",
  },

  details: {
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom: 12,
  },

  productName: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.textPrimary,
  },

  quantity: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
    marginTop: 4,
  },

  price: {
    fontFamily: FONTS.black,
    fontSize: 17,
    color: COLORS.textPrimary,
  },

  originalPrice: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.textMuted,
    textDecorationLine: "line-through",
  },

  addButton: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
  },

  addButtonText: {
    fontFamily: FONTS.bold,
    fontSize: 13,
    color: COLORS.textWhite,
    letterSpacing: 0.4,
  },

  stepper: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 6,
    paddingVertical: 4,
  },

  stepperBtn: {
    width: 28,
    height: 26,
    borderRadius: 7,
    backgroundColor: COLORS.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },

  stepperBtnText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.textWhite,
    lineHeight: 18,
  },

  stepperCount: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.textWhite,
  },
});
