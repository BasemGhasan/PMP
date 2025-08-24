import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography, borders, shadows } from '../../theme';

export const customButtonStyles = StyleSheet.create({
  button: {
    padding: spacing.xl,
    borderRadius: borders.radius.md,
    alignItems: 'center',
    marginVertical: spacing.xs,
    minWidth: layout.minWidth.button,
    shadowColor: colors.black,
    shadowOffset: shadows.offset.md,
    shadowOpacity: shadows.opacity.light,
    shadowRadius: shadows.radius.sm,
  },
  buttonText: {
    fontSize: typography.fontSize.base,
    fontWeight: 'bold',
  },
});
