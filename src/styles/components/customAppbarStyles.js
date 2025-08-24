import { StyleSheet } from 'react-native';
import { colors, spacing, layout, typography } from '../../theme';

export const customAppbarStyles = StyleSheet.create({
  appbar: {
    backgroundColor: colors.primary,
    width: layout.width.full,
    height: layout.height.header,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs_pct,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: spacing.sm,
  },
  title: {
    color: colors.lightText,
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    marginLeft: spacing.sm,
  },
});
