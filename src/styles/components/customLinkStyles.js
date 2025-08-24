import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';

export const customLinkStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: spacing.xs,
  },
  linkText: {
    color: colors.info,
    fontSize: typography.fontSize.base,
    textDecorationLine: "underline",
  },
  icon: {
    marginLeft: spacing.xs,
  },
});
