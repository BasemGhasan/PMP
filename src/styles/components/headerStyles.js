import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borders } from '../../theme/index.js';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gray[50],
    padding: spacing.xxl,
    alignItems: 'center',
    borderBottomWidth: borders.width.base,
    borderBottomColor: colors.gray[100],
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.gray[700],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.gray[500],
    marginTop: spacing.xs,
  },
});
