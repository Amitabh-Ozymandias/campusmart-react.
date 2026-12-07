
import { View, Text, StyleSheet } from "react-native";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function HomeHero() {
  return (
    <View style={styles.hero}>
      <View style={styles.pill}>
        <Text style={styles.pillText}>EXPRESS CAMPUS DELIVERY • 15 MIN</Text>
      </View>
      <Text style={styles.heroTitle}>
        Campus essentials,{"\n"}delivered to your dorm
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 14,
  },
  pill: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  pillText: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.xs,
    color: "#92400E",
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontFamily: FONTS.extraBold,
    fontSize: 24,
    lineHeight: 30,
    color: COLORS.textPrimary,
    letterSpacing: -0.7,
    fontWeight: "900",
  },
});
