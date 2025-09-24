import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Tokens
import { STRINGS } from '../../utils/strings';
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

                    if (route.name === STRINGS.USERS_TAB) {
                        iconName = focused ? STRINGS.ICON_PEOPLE : STRINGS.ICON_PEOPLE_OUTLINE;
                    } else if (route.name === STRINGS.CHARTS_TAB) {
                        iconName = focused ? STRINGS.ICON_BAR_CHART : STRINGS.ICON_BAR_CHART_OUTLINE;
                    } else if (route.name === STRINGS.LOGS_TAB) {
                        iconName = focused ? STRINGS.ICON_LIST : STRINGS.ICON_LIST_OUTLINE;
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
            <Tab.Screen name={STRINGS.USERS_TAB} component={UsersScreen} />
            <Tab.Screen name={STRINGS.CHARTS_TAB} component={ChartsContainer} />
            <Tab.Screen name={STRINGS.LOGS_TAB} component={LogsScreen} />
        </Tab.Navigator>
    );
}

export default BottomNavi;
