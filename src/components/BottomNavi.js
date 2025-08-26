import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Tokens
import { STRINGS } from '../text/strings';
import { colors } from '../theme/colors';
import { layout, spacing, shadows } from '../theme/sizing';

// Screens
import UsersScreen from '../screens/Dashboard/UsersScreen';
import ChartsScreen from '../screens/Dashboard/ChartsScreen';
import LogsScreen from '../screens/Dashboard/LogsScreen';

const Tab = createBottomTabNavigator();

function CustomTabBarButton({ children, onPress, accessibilityState }) {
    const focused = accessibilityState?.selected ?? false;

    return (
        <View
            style={{
                flex: 1,
                marginHorizontal: spacing.xs,
            }}
        >
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.8}
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: spacing.xs,
                }}
            >
                {children}
            </TouchableOpacity>
        </View>
    );
}

function BottomNavi() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: colors.secondary,
                        borderTopWidth: 0,
                        shadowColor: colors.black,
                        shadowOpacity: shadows.opacity.medium,
                        shadowRadius: shadows.radius.sm,
                        elevation: 5,
                    },
                    tabBarActiveTintColor: colors.white,
                    tabBarInactiveTintColor: colors.lightText,
                    tabBarButton: (props) => <CustomTabBarButton {...props} />,
                    tabBarIcon: ({ focused, color }) => {
                        let iconName = '';

                        if (route.name === STRINGS.USERS_TAB) {
                            iconName = focused ? 'people' : 'people-outline';
                        } else if (route.name === STRINGS.CHARTS_TAB) {
                            iconName = focused ? 'bar-chart' : 'bar-chart-outline';
                        } else if (route.name === STRINGS.LOGS_TAB) {
                            iconName = focused ? 'list' : 'list-outline';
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
                <Tab.Screen name={STRINGS.CHARTS_TAB} component={ChartsScreen} />
                <Tab.Screen name={STRINGS.LOGS_TAB} component={LogsScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}

export default BottomNavi;
