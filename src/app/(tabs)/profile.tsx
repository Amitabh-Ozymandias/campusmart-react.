import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { COLORS, FONTS, FONT_SIZE } from "@/constants";
import { useCart } from "@/context/CartContext";

const DROP_POINTS = [
  "Hostel Block A",
  "Hostel Block B",
  "Central Library",
  "Engineering Quad",
];

export default function ProfileScreen() {
  const { totalCount, totalPrice, clearCart } = useCart();
  const [selectedDrop, setSelectedDrop] = useState(DROP_POINTS[0]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="school" size={28} color={COLORS.textWhite} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Campus Student</Text>
            <Text style={styles.email}>Verified Campus ID • Express Member</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Basket</Text>
          <View style={styles.basketCard}>
            <View>
              <Text style={styles.basketCount}>
                {totalCount} item{totalCount === 1 ? "" : "s"} in basket
              </Text>
              <Text style={styles.basketTotal}>Total: ₹{totalPrice}</Text>
            </View>
            {totalCount > 0 && (
              <TouchableOpacity
                style={styles.checkoutBtn}
                onPress={() => {
                  clearCart();
                  Alert.alert(
                    "Order Confirmed",
                    `Delivering to ${selectedDrop} in ~15 minutes.`
                  );
                }}
              >
                <Text style={styles.checkoutText}>Checkout</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferred Campus Drop-Off</Text>
          <View style={styles.dropList}>
            {DROP_POINTS.map((point) => {
              const active = selectedDrop === point;
              return (
                <TouchableOpacity
                  key={point}
                  style={[styles.dropRow, active && styles.dropRowActive]}
                  onPress={() => setSelectedDrop(point)}
                >
                  <Ionicons
                    name={active ? "radio-button-on" : "radio-button-off"}
                    size={20}
                    color={active ? COLORS.primary : COLORS.textMuted}
                  />
                  <Text
                    style={[
                      styles.dropText,
                      active && styles.dropTextActive,
                    ]}
                  >
                    {point}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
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
    padding: 16,
    paddingBottom: 110,
    gap: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.xl,
    color: COLORS.textPrimary,
  },
  email: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.lg,
    color: COLORS.textPrimary,
  },
  basketCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.primaryLight,
    borderRadius: 18,
    padding: 16,
  },
  basketCount: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.md,
    color: COLORS.primaryDark,
  },
  basketTotal: {
    fontFamily: FONTS.black,
    fontSize: FONT_SIZE.xl,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  checkoutBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  checkoutText: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textWhite,
  },
  dropList: {
    gap: 8,
  },
  dropRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dropRowActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  dropText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
  },
  dropTextActive: {
    fontFamily: FONTS.bold,
    color: COLORS.primaryDark,
  },
});
