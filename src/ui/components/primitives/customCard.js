import React from "react";
import { TouchableOpacity, Text, View, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { 
    layout, 
    commonStyles, 
    componentStyles,
    opacity,
    CONSTANTS
} from '../../design';

// This is a reusable card component
const CustomCard = ({
  title,
  subtitle,
  onPress,
  style,
  titleStyle,
  subtitleStyle,
  icon,
  iconSize = layout.icon.sm,
  iconColor,
  iconStyle,
  user,
}) => {
    const getRoleTeamText = () => {
        if (!user) return null;

        const { role, team } = user;
        if (role === CONSTANTS.ROLE_ADMIN) {
            return CONSTANTS.ADMIN_ROLE_LABEL;
        }
        if (role && team) {
            return `(${role} - ${team})`;
        }
        return null;
    };
  return (
  <TouchableOpacity
    style={[commonStyles.card, style]}
    onPress={onPress}
    activeOpacity={opacity.active}
  >
    <View style={commonStyles.flexRowSpaceBetween}>
      {/* Left side (title + subtitle) */}
        <View style={[componentStyles.textContainer, commonStyles.flex1]}>
            <View style={commonStyles.flexRow}>
                <Text style={[componentStyles.cardTitle, titleStyle]}>{title}</Text>
                {user && <Text style={componentStyles.cardRole}>{getRoleTeamText()}</Text>}
            </View>
            {subtitle && (
            <Text style={[componentStyles.cardDescription, subtitleStyle]}>{subtitle}</Text>
            )}
        </View>

      {/* Right side (icon) */}
      {icon && (
        <Animated.View style={iconStyle}>
          <Ionicons
            name={icon}
            size={layout.icon.sm}
            color={iconColor || titleStyle?.color || componentStyles.cardTitle.color}
            style={componentStyles.cardIcon}
          />
        </Animated.View>
      )}
    </View>
  </TouchableOpacity>

  );
};

export default CustomCard;
