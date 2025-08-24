import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borders, shadows, layout } from '../../theme';

export const customDropdownStyles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  label: {
    fontSize: typography.fontSize.lg,
    marginBottom: spacing.xs,
    fontWeight: "500",
    color: colors.darkText,
  },
  dropdown: {
    borderWidth: borders.width.base,
    borderColor: colors.gray[300],
    borderRadius: borders.radius.sm,
    backgroundColor: colors.white,
    padding: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: shadows.offset.md,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  selectedText: {
    fontSize: typography.fontSize.base,
    color: colors.darkText,
  },
  placeholderText: {
    color: colors.gray[400],
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: colors.white,
    borderRadius: borders.radius.md,
    margin: spacing.xxl,
    maxHeight: layout.height.image,
    minWidth: layout.minWidth.dropdown,
  },
  option: {
    padding: spacing.xl,
    borderBottomWidth: borders.width.base,
    borderBottomColor: colors.gray[100],
  },
  optionText: {
    fontSize: typography.fontSize.base,
    color: colors.darkText,
  },
});
