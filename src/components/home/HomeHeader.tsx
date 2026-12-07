import { useEffect, useState } from "react";
import {
  Alert,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";

import { COLORS, FONTS, FONT_SIZE } from "@/constants";
import { useCart } from "@/context/CartContext";

export default function HomeHeader() {
  const { items, totalCount, totalPrice, clearCart } = useCart();
  const [currentLocation, setCurrentLocation] = useState(
    "Detecting location...",
  );
  const [loading, setLoading] = useState(true);

  const getCurrentLocation = async () => {
    try {
      setLoading(true);

      // Request foreground location permission
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setCurrentLocation("Location unavailable");
        return;
      }

      // Get device coordinates
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      // Convert coordinates into a readable address
      const addresses = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (addresses.length > 0) {
        const address = addresses[0];

        const place =
          address.district ||
          address.city ||
          address.subregion ||
          address.region;

        setCurrentLocation(place || "Current location");
      } else {
        setCurrentLocation("Current location");
      }
    } catch (error) {
      console.log("Location error:", error);
      setCurrentLocation("Location unavailable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      await getCurrentLocation();
    };
    init();
  }, []);

  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.brandContainer}>
          <View style={styles.logo}>

            <Image
              source={require("@/assets/images/adaptive-icon.png")}
              style={{
                width: 80,
                height: 80,
                resizeMode: "contain",
              }}
            />
          </View>

          <View style={styles.brandInfo}>
            <Text style={styles.brandText}>
              Campus<Text style={styles.brandHighlight}>Mart</Text>
            </Text>

            <Text style={styles.tagline}>Fast 15-min dorm & campus delivery</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => {
            if (totalCount === 0) {
              Alert.alert("Your Cart", "Your campus basket is empty. Add items from any category!");
              return;
            }
            const summary = items
              .map((entry) => `• ${entry.product.name} × ${entry.quantity} (₹${entry.product.price * entry.quantity})`)
              .join("\n");
            Alert.alert(
              `Cart (${totalCount} items — ₹${totalPrice})`,
              summary,
              [
                { text: "Clear", style: "destructive", onPress: clearCart },
                { text: "Checkout", onPress: () => { clearCart(); Alert.alert("Order Placed!", "Your campus delivery will arrive in ~15 mins."); } },
                { text: "Keep Shopping", style: "cancel" },
              ]
            );
          }}
          activeOpacity={0.7}
        >
          <Ionicons
            name="bag-handle-outline"
            size={22}
            color={COLORS.textPrimary}
          />
          {totalCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{totalCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* CURRENT LOCATION */}
      <TouchableOpacity
        style={styles.locationBadge}
        onPress={getCurrentLocation}
        activeOpacity={0.7}
      >
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.primary} />
        ) : (
          <Ionicons name="location" size={16} color={COLORS.primary} />
        )}

        <Text style={styles.locationText} numberOfLines={1}>
          {currentLocation}
        </Text>

        <Ionicons name="chevron-down" size={13} color={COLORS.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  brandInfo: {
    flexDirection: "column",
    justifyContent: "center",
  },

  logo: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  brandText: {
    fontFamily: FONTS.black,
    fontSize: 23,
    color: COLORS.textPrimary,
    letterSpacing: -1,
    includeFontPadding: false,
  },

  brandHighlight: {
    color: COLORS.primary,
  },

  tagline: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  cartButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.accent,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },

  cartBadgeText: {
    fontFamily: FONTS.bold,
    fontSize: 10,
    color: COLORS.textPrimary,
  },

  locationBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },

  locationText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryDark,
    fontSize: FONT_SIZE.xs + 1,
    fontWeight: "700",
  },
});
