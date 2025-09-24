import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Tokens
import { CONSTANTS } from '../../../utils/constants';
import { colors } from '../../design/theme/colors';
import { layout, spacing, shadows, opacity } from '../../design/theme/sizing';
import { componentStyles } from '../../design/styles/componentStyles';

// Screens
import UsersScreen from '../../screens/dashboard/usersScreen';
import ChartsContainer from '../charts/chartsContainer';
import LogsScreen from '../../screens/dashboard/logsScreen';

const Tab = createBottomTabNavigator();

function CustomTabBarButton({ children, onPress, accessibilityState }) {
    const focused = accessibilityState?.selected ?? false;

    return (
        <View
            style={componentStyles.tabBarButtonContainer}
        >
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={opacity.active_strong}
                style={componentStyles.tabBarButton}
            >
                {children}
            </TouchableOpacity>
        </View>
    );
}

function BottomNavi() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: componentStyles.tabBarStyle,
                tabBarActiveTintColor: colors.white,
                tabBarInactiveTintColor: colors.lightText,
                tabBarButton: (props) => <CustomTabBarButton {...props} />,
                tabBarIcon: ({ focused, color }) => {
                    let iconName = '';

                    if (route.name === CONSTANTS.USERS_TAB) {
                        iconName = focused ? CONSTANTS.ICON_PEOPLE : CONSTANTS.ICON_PEOPLE_OUTLINE;
                    } else if (route.name === CONSTANTS.CHARTS_TAB) {
                        iconName = focused ? CONSTANTS.ICON_BAR_CHART : CONSTANTS.ICON_BAR_CHART_OUTLINE;
                    } else if (route.name === CONSTANTS.LOGS_TAB) {
                        iconName = focused ? CONSTANTS.ICON_LIST : CONSTANTS.ICON_LIST_OUTLINE;
                    }

                    return (
                        <Ionicons
                            name={iconName}
                            size={layout.icon.lg}
                            color={color}
                        />
                    );
                },
            })}
        >
            <Tab.Screen name={CONSTANTS.USERS_TAB} component={UsersScreen} />
            <Tab.Screen name={CONSTANTS.CHARTS_TAB} component={ChartsContainer} />
            <Tab.Screen name={CONSTANTS.LOGS_TAB} component={LogsScreen} />
        </Tab.Navigator>
    );
}

export default BottomNavi;
