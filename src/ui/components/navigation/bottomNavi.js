import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';

// Tokens
import { CONSTANTS, colors, layout, spacing, shadows, opacity, componentStyles } from '../../design';

// Screens
import UsersScreen from '../../features/dashboard/usersScreen';
import ChartsContainer from '../charts/chartsContainer';
import LogsScreen from '../../features/dashboard/logsScreen';
import UploadScreen from '../../features/dashboard/uploadScreen';
import CsvUploadScreen from '../../features/csvUpload/csvUploadScreen';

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
    const currentUser = useSelector(selectUser);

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
                    } else if (route.name === CONSTANTS.UPLOAD_TAB) {
                        iconName = focused ? CONSTANTS.ICON_CLOUD_UPLOAD : CONSTANTS.ICON_CLOUD_UPLOAD_OUTLINE;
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
            {currentUser?.role === CONSTANTS.ROLE_ADMIN && (
                <Tab.Screen name={CONSTANTS.UPLOAD_TAB} component={UploadScreen} />
            )}

        </Tab.Navigator>
    );
}

export default BottomNavi;
