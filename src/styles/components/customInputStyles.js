import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borders, shadows } from '../../theme';

export const customInputStyles = StyleSheet.create({
  container: {
    flexDirection: "column",
    marginVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  defLabelStyle: {
    fontSize: typography.fontSize.lg,
    marginBottom: spacing.xs,
    fontWeight: "500",
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputStyle: {
    color: colors.darkText,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    fontSize: typography.fontSize.lg,
    lineHeight: typography.lineHeight.base,
    borderWidth: borders.width.base,
    borderColor: colors.gray[300],
    borderRadius: borders.radius.sm,
    backgroundColor: colors.white,
    flex: 1,
    shadowColor: colors.black,
    shadowOffset: shadows.offset.md,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  inputWithIcon: {
    paddingRight: spacing.xxxxl,
  },
  eyeButton: {
    position: 'absolute',
    right: spacing.lg,
    padding: spacing.sm,
  },
});
