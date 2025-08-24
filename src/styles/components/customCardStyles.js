import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borders, shadows } from '../../theme';

export const customCardStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: spacing.lg_pct,
    borderRadius: borders.radius.md,
    borderWidth: borders.width.base,
    borderColor: colors.gray[300],
    shadowColor: colors.black,
    shadowOffset: shadows.offset.sm,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: "bold",
    color: colors.darkText,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.gray[500],
    marginTop: spacing.xxs,
  },
  icon: {
    marginLeft: spacing.md,
  },
});
