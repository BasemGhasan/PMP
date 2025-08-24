import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';

// EditProfile screen specific styles (non-reusable patterns)
export const editProfileScreenStyles = StyleSheet.create({
  // Profile specific styles
  pfpContianer: {
    alignItems: 'center',
    marginTop: spacing.sm_pct
  },
  
  // Change button specific styles
  changeBtn: {
    color: colors.darkText
  },
  changeBtnContainer: {
    alignSelf: 'center',
    paddingTop: spacing.none,
    marginBottom: spacing.sm_pct
  },
  
  // Password section specific styles
  passwordTitle: {
    color: colors.lightText
  },
  
  // Logout section specific styles
  logoutTxt: {
    color: colors.gray[600],
    fontWeight: 'bold',
    fontSize: typography.fontSize.lg
  }
});
