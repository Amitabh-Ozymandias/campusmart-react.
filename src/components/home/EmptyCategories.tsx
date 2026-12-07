
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function EmptyCategories() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={35}
        color="#A78BFA"
      />

      <Text style={styles.title}>
        No categories found
      </Text>

      <Text style={styles.subtitle}>
        Try searching for something else.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 35,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.lg,
    color: COLORS.textPrimary,
    marginTop: 10,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.xs + 2,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
});
